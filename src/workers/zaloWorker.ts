import { Worker } from 'bullmq';
import { db } from '../lib/db';
import redis from '../lib/redis';
import { ZALO_QUEUE_NAME } from '../lib/queue';
import { extractIntentAndPreferences, generateAIResponse } from '../services/aiService';
import { recommendProperties } from '../services/propertyService';

// Function to fake sending Zalo message for now
const mockZaloSend = async (zaloId: string, text: string) => {
  console.log(`[MOCK ZALO API] Sending to ${zaloId}: ${text}`);
};

export const worker = new Worker(
  ZALO_QUEUE_NAME,
  async (job) => {
    const { conversationId, messageId, customerId } = job.data;
    
    // Fetch last 5 messages from conversation
    const recentMessages = await db.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: 'desc' },
      take: 5
    });
    // Reverse to chronological order
    recentMessages.reverse();

    const customer = await db.customer.findUnique({
      where: { id: customerId }
    });

    if (!customer || !customer.zaloId) {
      throw new Error(`Customer or Zalo ID not found for id ${customerId}`);
    }

    const currentPreferences = customer.preferences || {};
    
    // 1. Extract intents
    const intentData = await extractIntentAndPreferences(recentMessages, currentPreferences);
    
    // Fallback: Needs human intervention
    if (intentData.needsHuman) {
      await db.conversation.update({
        where: { id: conversationId },
        data: { status: 'HUMAN_TAKEOVER' }
      });
      // Send fallback message
      const fallbackText = "Dạ, vấn đề này em sẽ chuyển máy cho tư vấn viên hỗ trợ anh/chị trực tiếp. Xin vui lòng đợi trong giây lát ạ!";
      await mockZaloSend(customer.zaloId, fallbackText);
      
      await db.message.create({
        data: {
          conversationId,
          direction: 'OUTBOUND',
          type: 'SYSTEM',
          content: fallbackText,
        }
      });
      return { status: 'fallback' };
    }

    // Update preferences in DB
    const updatedPreferences = { ...currentPreferences as object, ...intentData };
    delete (updatedPreferences as any).needsHuman;

    await db.customer.update({
      where: { id: customerId },
      data: { preferences: updatedPreferences }
    });

    // 2. Recommend properties
    const recommendations = await recommendProperties(updatedPreferences);

    // 3. Generate natural response
    const replyText = await generateAIResponse(recentMessages, recommendations);

    // 4. Send back via Zalo Mock
    await mockZaloSend(customer.zaloId, replyText);

    // 5. Save generated message to DB
    await db.message.create({
      data: {
        conversationId,
        direction: 'OUTBOUND',
        type: 'TEXT',
        content: replyText,
      }
    });

    return { status: 'success', recommendations: recommendations.length };
  },
  { connection: redis }
);

worker.on('completed', (job) => {
  console.log(`[Queue] Job ${job.id} completed!`);
});

worker.on('failed', (job, err) => {
  console.error(`[Queue] Job ${job?.id} failed:`, err);
});

console.log(`Zalo Background Worker Started listening on queue: ${ZALO_QUEUE_NAME}`);

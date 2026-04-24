import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { zaloQueue } from '@/lib/queue';

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    
    // Zalo webhook structure check
    // Assuming Zalo OA event: https://developers.zalo.me/docs/api/official-account-api/webhook/nhan-su-kien-tu-nguoi-quan-tam
    const eventName = payload.event_name;
    
    if (eventName === 'user_send_text' || eventName === 'user_send_image') {
      const senderId = payload.sender?.id;
      const messageText = payload.message?.text || '';
      const zaloMessageId = payload.message?.msg_id;
      
      if (!senderId) {
        return NextResponse.json({ error: 'No sender id' }, { status: 400 });
      }

      // Find or create customer
      let customer = await db.customer.findUnique({
        where: { zaloId: senderId }
      });

      if (!customer) {
        customer = await db.customer.create({
          data: {
            zaloId: senderId,
            name: `Khách hàng (Zalo: ${senderId.slice(-4)})`,
            status: 'NEW'
          }
        });
        
        await db.auditLog.create({
          data: {
            entity: 'Customer',
            entityId: customer.id,
            action: 'CREATED_VIA_WEBHOOK',
          }
        });
      }

      // Find or create active conversation
      let conversation = await db.conversation.findFirst({
        where: { customerId: customer.id, status: 'OPEN' },
        orderBy: { updatedAt: 'desc' }
      });

      if (!conversation) {
        conversation = await db.conversation.create({
          data: {
            customerId: customer.id,
            status: 'OPEN',
            channel: 'Zalo'
          }
        });
      } else {
        // Update lastMessageAt
        conversation = await db.conversation.update({
          where: { id: conversation.id },
          data: { lastMessageAt: new Date() }
        });
      }

      // Save message
      const messageType = eventName === 'user_send_image' ? 'IMAGE' : 'TEXT';
      
      const message = await db.message.create({
        data: {
          conversationId: conversation.id,
          direction: 'INBOUND',
          type: messageType,
          content: messageText,
          zaloMessageId: zaloMessageId,
          rawPayload: payload,
        }
      });

      // Pass job to Redis queue for background AI processing
      await zaloQueue.add('process-zalo-message', {
        conversationId: conversation.id,
        messageId: message.id,
        customerId: customer.id,
      });
      
    }

    // Always return 200 OK immediately for webhook
    return NextResponse.json({ success: true }, { status: 200 });

  } catch (error) {
    console.error('Webhook Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET(req: Request) {
  // For Zalo URL validation
  return NextResponse.json({ success: true }, { status: 200 });
}

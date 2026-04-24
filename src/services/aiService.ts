import { generateText, generateObject } from 'ai';
import { createOpenAI } from '@ai-sdk/openai';
import { z } from 'zod';

const mockOpenAI = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'mock-key-for-now',
});

// Zod schema for intent extraction
const IntentSchema = z.object({
  type: z.enum(['apartment', 'house', 'land']).optional().describe('Loại hình bất động sản khách quan tâm'),
  maxPrice: z.number().optional().describe('Ngân sách tối đa của khách (VND)'),
  location: z.string().optional().describe('Khu vực khách muốn mua/thuê'),
  needsHuman: z.boolean().default(false).describe('Đặt bằng true nếu khách chửi rủa, khó chịu, hoặc hỏi những câu phức tạp không liên quan đến Bất động sản'),
});

export const extractIntentAndPreferences = async (recentMessages: any[], currentPreferences: any) => {
  const messagesContext = recentMessages.map(m => `${m.direction === 'INBOUND' ? 'Khách' : 'Bot'}: ${m.content}`).join('\n');
  
  const { object } = await generateObject({
    model: mockOpenAI('gpt-4o'),
    schema: IntentSchema,
    system: `Bạn là trợ lý CRM phân tích ý định khách hàng mua Bất động sản.
Dựa trên lịch sử chat ngắn sau:
${messagesContext}

Và preferences (Sở thích/yêu cầu) hiện tại của khách: ${JSON.stringify(currentPreferences)}

Hãy trích xuất yêu cầu khách hàng. Nếu khách đề cập thông tin giá, loại, khu vực mới, hãy cập nhật. Nếu khách đòi gặp người thật, hỏi câu quá lan man, trả về needsHuman: true.`,
    prompt: "Trích xuất intent",
  });

  return object;
};

export const generateAIResponse = async (recentMessages: any[], recommendations: any[]) => {
  const messagesContext = recentMessages.map(m => {
    return {
      role: m.direction === 'INBOUND' ? 'user' : 'assistant',
      content: m.content
    } as const;
  });

  const propertyDetails = recommendations.length > 0 
    ? recommendations.map(r => `- ${r.title} | Giá: ${r.price.toString()} | Khu vực: ${r.address}`).join('\n') 
    : 'Không tìm thấy BĐS nào phù hợp lúc này.';

  const { text } = await generateText({
    model: mockOpenAI('gpt-4o'),
    system: `Bạn là Trợ lý Môi giới Bất động sản thông minh. Giải đáp ngắn gọn, lịch sự, chuyên nghiệp.
Danh sách các BĐS phù hợp do hệ thống gợi ý để bạn chào khách:
${propertyDetails}

Nhiệm vụ: Phản hồi tin nhắn người dùng. Gợi ý các căn trên (nếu có). Trả lời NGẮN GỌN (Dưới 3-4 câu).`,
    messages: messagesContext,
  });

  return text;
};

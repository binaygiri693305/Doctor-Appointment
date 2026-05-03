import ApiError from '../../../errors/apiError';
import httpStatus from 'http-status';
import OpenAI from 'openai';

const openaiKey = process.env.OPENAI_API_KEY;
const openai = openaiKey ? new OpenAI({ apiKey: openaiKey }) : null;

interface AIChatPayload {
    message: string;
}

const chat = async (payload: AIChatPayload): Promise<{ response: string }> => {
    const { message } = payload;

    if (!message || typeof message !== 'string' || !message.trim()) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Message is required for AI chat.');
    }

    const prompt = `You are a friendly AI healthcare assistant for DoctorOnCall. The user is asking for health guidance. Reply clearly, include a short action plan, and make sure you say that this is not medical advice and that visiting a doctor is recommended when necessary. Keep the answer concise, supportive, and professional.`;

    if (!openai) {
        const fallbackResponse = `Thank you for sharing your concern. I recommend tracking your symptoms carefully and booking a doctor appointment if they persist. This information is only general guidance and not medical advice.`;
        return { response: fallbackResponse };
    }

    try {
        const completion = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [
                {
                    role: 'system',
                    content: prompt,
                },
                {
                    role: 'user',
                    content: message,
                },
            ],
            temperature: 0.7,
            max_tokens: 450,
        });

        const text = completion?.choices?.[0]?.message?.content?.trim();
        if (!text) {
            throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Unable to generate AI response.');
        }

        return { response: text };
    } catch (error) {
        console.error('[AI Service]', error);
        throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'AI service failed to generate a response.');
    }
};

export const AIService = {
    chat,
};

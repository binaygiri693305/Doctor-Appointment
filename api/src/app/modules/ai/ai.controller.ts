import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchAsync';
import sendResponse from '../../../shared/sendResponse';
import { AIService } from './ai.service';

const chat = catchAsync(async (req: Request, res: Response) => {
    const result = await AIService.chat(req.body);
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: 'AI chat response generated',
        data: result,
    });
});

export const AIController = {
    chat,
};

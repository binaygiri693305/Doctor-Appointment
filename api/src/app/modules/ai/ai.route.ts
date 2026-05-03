import express from 'express';
import { AIController } from './ai.controller';

const router = express.Router();

router.post('/chat', AIController.chat);

export const AIRouter = router;

import express from 'express'
import { createChat, deleteChat, getChats } from '../controllers/chatController.js';
import { protect } from '../middlewares/auth.js';

const ChatRouter = express.Router();

ChatRouter.get('/create',protect,createChat);
ChatRouter.get('/get',protect,getChats);
ChatRouter.post('/delete',protect,deleteChat);

export default ChatRouter;
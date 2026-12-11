import express from "express";
import { createChat, deleteChat, listChats, sendMessage, updateChat } from "../controllers/chatController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.get("/", listChats);
router.post("/", createChat);
router.post("/message", sendMessage);
router.put("/:id", updateChat);
router.delete("/:id", deleteChat);

export default router;

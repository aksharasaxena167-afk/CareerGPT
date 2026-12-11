import Chat from "../models/Chat.js";
import { careerSystemPrompt, generateText, logGeminiFallback } from "../services/geminiService.js";

export async function listChats(req, res, next) {
  try {
    res.json(await Chat.find({ userId: req.user._id }).sort({ updatedAt: -1 }));
  } catch (error) {
    next(error);
  }
}

export async function createChat(req, res, next) {
  try {
    res.status(201).json(await Chat.create({ userId: req.user._id, title: "New career chat", messages: [] }));
  } catch (error) {
    next(error);
  }
}

export async function sendMessage(req, res, next) {
  try {
    const { chatId, content } = req.body;
    let chat = chatId ? await Chat.findOne({ _id: chatId, userId: req.user._id }) : null;
    if (!chat) chat = await Chat.create({ userId: req.user._id, title: content.slice(0, 48), messages: [] });
    chat.messages.push({ role: "user", content });
    let answer;
    try {
      answer = await generateText(careerSystemPrompt(content));
    } catch (error) {
      logGeminiFallback("chat", error);
      answer = fallbackAnswer(content);
    }
    chat.messages.push({ role: "assistant", content: answer });
    await chat.save();
    res.json(chat);
  } catch (error) {
    next(error);
  }
}

export async function updateChat(req, res, next) {
  try {
    const chat = await Chat.findOneAndUpdate({ _id: req.params.id, userId: req.user._id }, { title: req.body.title }, { new: true });
    res.json(chat);
  } catch (error) {
    next(error);
  }
}

export async function deleteChat(req, res, next) {
  try {
    await Chat.deleteOne({ _id: req.params.id, userId: req.user._id });
    res.json({ message: "Chat deleted" });
  } catch (error) {
    next(error);
  }
}

function fallbackAnswer(content) {
  return `Here is a practical CareerGPT response:\n\n1. Clarify the target outcome behind: "${content}".\n2. Identify the skills, projects, and proof points needed for that outcome.\n3. Build one portfolio artifact that demonstrates those skills.\n4. Update your resume with measurable impact and relevant keywords.\n5. Practice interview stories using situation, action, result.\n\nShare your current level and target role for a more personalized plan.`;
}

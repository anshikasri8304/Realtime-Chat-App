const Message = require("../models/Message");
const memoryStore = require("../models/memoryStore");
const { isUsingMemoryStore } = require("../config/db");

const getMessages = async (req, res) => {
  try {
    if (isUsingMemoryStore()) return res.status(200).json(memoryStore.getAll());
    const messages = await Message.find().sort({ createdAt: 1 }).limit(500);
    res.status(200).json(messages);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch chat history." });
  }
};

const createMessage = async (req, res) => {
  try {
    const { username, text } = req.body;
    if (!username?.trim() || !text?.trim()) {
      return res.status(400).json({ error: "username and text are required." });
    }

    let saved;
    if (isUsingMemoryStore()) {
      saved = memoryStore.add({ username: username.trim(), text: text.trim() });
    } else {
      saved = await new Message({ username: username.trim(), text: text.trim() }).save();
    }

    req.app.get("io")?.emit("receiveMessage", saved);
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: "Failed to send message." });
  }
};

module.exports = { getMessages, createMessage };
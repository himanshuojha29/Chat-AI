const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
const cookie = require("cookie");
const mongoose = require("mongoose");
const aiService = require("../services/ai.services");
const messageModel = require("../models/message.model");

function initSocket(httpServer) {
    const io = new Server(httpServer);

    // Middleware for auth
    io.use((socket, next) => {
        const cookies = socket.handshake.headers.cookie;
        const { token } = cookies ? cookie.parse(cookies) : {};

        if (!token) {
            return next(new Error("Authentication error"));
        }

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            socket.user = decoded;
            next();
        } catch (error) {
            return next(new Error("Invalid Token"));
        }
    });

    io.on("connection", (socket) => {
        console.log("A user connected:", socket.user?.id);

        socket.on("ai-message", async (data) => {
            try {
                const { chat, message } = data;

                // ✅ Validate chat ID
                if (!mongoose.Types.ObjectId.isValid(chat)) {
                    console.error("Invalid chat ID received:", chat);
                    return;
                }

                // Save user message
                await messageModel.create({
                    user: socket.user.id,
                    chat,
                    role: socket.user.role,
                    text: message,
                });

                // Get history
                const history = await messageModel.find({ chat });

                const newHistory = history.map((msg) => ({
                    role: msg.role,
                    parts: [{ text: msg.text }],
                }));

                // Generate AI response (streaming)
                const response = await aiService.generateStream(
                    newHistory,
                    (textChunk) => {
                        socket.emit("ai-response", textChunk);
                    }
                );

                // Save AI response
                await messageModel.create({
                    user: socket.user.id,
                    chat,
                    role: "model",
                    text: response,
                });
            } catch (err) {
                console.error("Socket error in ai-message:", err);
            }
        });

        socket.on("disconnect", () => {
            console.log("A user disconnected:", socket.user?.id);
        });
    });
}

module.exports = initSocket;

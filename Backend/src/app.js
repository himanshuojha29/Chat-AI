const express = require("express");
const authRouts  = require("./routes/auth.routes")
const cookieParser  = require('cookie-parser')
const chatRouts = require("./routes/chat.routes")
const cors = require("cors");

const app = express();

// Allow requests from your frontend
app.use(cors({
  origin: "http://localhost:5173", // frontend URL
  credentials: true, // if sending cookies or auth headers
}));

app.use(express.json());
app.use(cookieParser())



app.use("/api/auth",authRouts)
app.use("/api/chats",chatRouts)

module.exports = app
import { useLocation, useParams } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { Mic, Send, Clipboard } from "lucide-react";
import "./DynamicChat.css";
import socket from "../../webSocket/socket";

const DynamicChat = () => {
  const { id } = useParams();
  const location = useLocation();
  const { message } = location.state || { message: "Welcome!" };

  const [messages, setMessages] = useState([]);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const textRef = useRef(null);
  const containerRef = useRef(null);

  // Initialize first message (if passed via location.state)
  useEffect(() => {
    if (message) {
      setMessages([
        { role: "user", content: message },
        { role: "assistant", content: "" },
      ]);

      socket.emit("ai-message", { chat: id, message });
    }
  }, [message, id]);

  // Listen for streaming response
  useEffect(() => {
    socket.on("ai-response", (textchunk) => {
      setMessages((prev) =>
        prev.map((msg, idx) =>
          idx === prev.length - 1 && msg.role === "assistant"
            ? { ...msg, content: msg.content + textchunk }
            : msg
        )
      );
    });

    return () => {
      socket.off("ai-response");
    };
  }, [id]);


  // Auto-scroll on new messages
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  // Handle Enter key
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  // Submit user message
  const handleSubmit = () => {
    const elem = textRef.current;
    if (!elem || !elem.value.trim()) return;

    const content = elem.value.trim();
    const userMessage = { role: "user", content };

    setMessages((prev) => [
      ...prev,
      userMessage,
      { role: "assistant", content: "" }, // reserve assistant msg
    ]);

    socket.emit("ai-message", {
      chat: id,
      message: content,
    });

    elem.value = "";
  };

  // Copy button
  const handleCopy = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1500);
    } catch (err) {
      console.error("Failed to copy text:", err);
    }
  };

  return (
    <div className="chatgpt-page">
      <nav className="nav-bar">
        <span className="chat-title">{message}</span>
      </nav>

      <div className="chat-container">
        <div ref={containerRef} className="chatgpt-messages">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`chatgpt-message ${msg.role === "user" ? "user" : "assistant"
                }`}
            >
              <div className="chatgpt-bubble">{msg.content}</div>

              {msg.role === "assistant" && (
                <div className="copy-btn-container">
                  <button
                    className="copy-btn"
                    onClick={() => handleCopy(msg.content, idx)}
                  >
                    <Clipboard size={14} />
                  </button>
                  {copiedIndex === idx && (
                    <span className="copied-text">Copied!</span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="input-container w-full bg-[#121212]">
        <div className="chatgpt-input">
          <textarea
            ref={textRef}
            placeholder="Message ChatGPT"
            rows={3}
            onKeyDown={handleKeyDown}
          />
          <div className="actions">
            <div className="enter">
              <Mic size={18} />
            </div>
            <div className="enter" onClick={handleSubmit}>
              <Send size={18} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DynamicChat;
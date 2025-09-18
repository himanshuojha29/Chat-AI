import { Mic, Send, BrainCircuit } from "lucide-react"
import "./Home.css"
import { useRef } from "react"
import { useLocation, useNavigate } from "react-router";
import { createChat } from "../../api/chatApi"
import { useDispatch } from "react-redux";
import { updateChat } from "../../feature/chatSlice/ChatReducer";

const Home = () => {
  const location = useLocation();
  const { newChat } = location.state || { message: "Welcome!" };

  const textRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    const elem = textRef.current
    if (!elem.value) return;
    const message = elem.value.trim();
    if (message) {
      console.log("Submitted:", message);

      const result = await createChat(message)

      dispatch(updateChat({
        prevChatId: newChat._id,
        chat: result.chat
      }));

      navigate(`/chat/${result.chat._id}`, {
        state: { message },
      })
      elem.value = "";
    }
  };

  return (
    <div className="home-page">
      <nav>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5em",
          fontSize: "2em"
        }}>
          <BrainCircuit size={75} />
          <span>ChatGPT.o</span>
        </div>
      </nav>
      <div className="welcome">
        <p style={{ fontSize: "1.5em" }}>What’s on your plate right now?</p>
        <div className="search-box">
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
    </div >
  )
}

export default Home;
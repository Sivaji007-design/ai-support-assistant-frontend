import { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./Chat.css";

export default function Chat({ sessionId }) {

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  // auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

const sendMessage = async () => {

  if (!message.trim()) return;

  const currentMessage = message;

  setMessage("");
  setLoading(true); // ⭐ show loading first

  try {

    const res = await axios.post(
  `${process.env.REACT_APP_API_URL}/api/chat`,
  { sessionId, message: currentMessage }
);

    // ⭐ show messages AFTER response
    setMessages(prev => [
      ...prev,
      {
        role: "user",
        content: currentMessage,
        time: new Date().toLocaleTimeString()
      },
      {
        role: "assistant",
        content: res.data.reply,
        time: new Date().toLocaleTimeString()
      }
    ]);

  } catch (err) {
    console.log(err);
  }

  setLoading(false);
};

  return (
    <div className="chat-wrapper">

      {/* HEADER */}
      <div className="chat-header">
        🤖 AI Support Assistant
      </div>

      {/* MESSAGE LIST */}
      <div className="chat-body">

        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.role}`}>
            <p>{m.content}</p>
            <span>{m.time}</span>
          </div>
        ))}

        {/* ⭐ LOADING STATE */}
        {loading && (
  <div className="typing">
    Loading...
  </div>
        )}

        <div ref={bottomRef}></div>
      </div>

      {/* INPUT + SEND BUTTON */}
      <div className="chat-input">
        <input
          value={message}
          onChange={(e)=>setMessage(e.target.value)}
          placeholder="Ask something..."
        />
        <button onClick={sendMessage} disabled={loading}>
          {loading ? "Loading..." : "Send"}
        </button>
      </div>

    </div>
  );
}
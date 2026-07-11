import { useEffect, useRef } from "react";

const formatTime = (d) => new Date(d).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

function MessageList({ messages, currentUser }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!Array.isArray(messages)) {
    return <div className="message-list">Loading messages...</div>;
  }

  return (
    <div className="message-list">
      {messages.map((msg) => (
        <div key={msg._id} className={`message-row ${msg.username === currentUser ? "own" : ""}`}>
          <div className="message-bubble">
            {msg.username !== currentUser && <div className="message-username">{msg.username}</div>}
            <div className="message-text">{msg.text}</div>
            <div className="message-time">{formatTime(msg.createdAt)}</div>
          </div>
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
}
export default MessageList;
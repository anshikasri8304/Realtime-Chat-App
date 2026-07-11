import { useState, useRef } from "react";

function MessageInput({ onSend, onTyping, onStopTyping }) {
  const [text, setText] = useState("");
  const timeout = useRef(null);

  const handleChange = (e) => {
    setText(e.target.value);
    onTyping();
    clearTimeout(timeout.current);
    timeout.current = setTimeout(onStopTyping, 1200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(text.trim());
    setText("");
    onStopTyping();
  };

  return (
    <form className="message-input-bar" onSubmit={handleSubmit}>
      <input value={text} onChange={handleChange} placeholder="Type a message..." />
      <button type="submit">Send</button>
    </form>
  );
}
export default MessageInput;
import { useEffect, useState, useCallback } from "react";
import { socket } from "./services/socket";
import { fetchMessages, sendMessage } from "./services/api";
import Login from "./components/Login";
import MessageList from "./components/MessageList";
import MessageInput from "./components/MessageInput";
import "./index.css";

function App() {
  const [username, setUsername] = useState(null);
  const [messages, setMessages] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typingUser, setTypingUser] = useState(null);

  useEffect(() => {
    if (!username) return;

    fetchMessages().then(({ data }) => setMessages(data));
    socket.connect();
    socket.emit("userOnline", username);

    socket.on("receiveMessage", (msg) => setMessages((prev) => [...prev, msg]));
    socket.on("onlineUsers", setOnlineUsers);
    socket.on("userTyping", (name) => name !== username && setTypingUser(name));
    socket.on("userStoppedTyping", () => setTypingUser(null));

    return () => socket.disconnect();
  }, [username]);

  const handleSend = useCallback((text) => sendMessage(username, text), [username]);

  if (!username) return <Login onLogin={setUsername} />;

  return (
    <div className="chat-app">
      <header className="chat-header">
        <h2>💬 Chat Room</h2>
        <div className="online-users">
          {onlineUsers.length} online: {onlineUsers.join(", ")}
        </div>
      </header>
      <MessageList messages={messages} currentUser={username} />
      <div className="typing-indicator">
        {typingUser ? `${typingUser} is typing...` : "\u00A0"}
      </div>
      <MessageInput
        onSend={handleSend}
        onTyping={() => socket.emit("typing", username)}
        onStopTyping={() => socket.emit("stopTyping", username)}
      />
    </div>
  );
}
export default App;
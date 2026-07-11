import { useState } from "react";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) return setError("Enter a username.");
    onLogin(username.trim());
  };

  return (
    <div className="login-screen">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>💬 Chat App</h1>
        <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="username" />
        {error && <p className="error-text">{error}</p>}
        <button type="submit">Join Chat</button>
      </form>
    </div>
  );
}
export default Login;
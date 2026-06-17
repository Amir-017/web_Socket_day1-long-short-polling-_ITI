import { useEffect, useState } from "react";

function ShortPolling() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    await fetch("http://localhost:3000/messagesShort", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: message,
      }),
    });

    setMessage("");
  };

  useEffect(() => {
    const interval = setInterval(async () => {
      const res = await fetch(
        "http://localhost:3000/messagesShort"
      );

      const data = await res.json();

      setMessages(data);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <h1>Short Polling</h1>
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={sendMessage}>
        Send
      </button>

      <hr />

      {messages.map((msg) => (
        <div key={msg.id}>
          {msg.text}
        </div>
      ))}
    </>
  );
}

export default ShortPolling;
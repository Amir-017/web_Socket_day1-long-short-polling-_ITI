import { useEffect, useState } from "react";

function LongPolling() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  const sendMessage = async () => {
    await fetch("http://localhost:3000/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    setText("");
  };

  const listen = async () => {
    try {
      const res = await fetch("http://localhost:3000/messages");
      const data = await res.json();

      if (data.message) {
        setMessages((prev) => [...prev, data.message]);
      }
    } catch (err) {
      console.log(err);
    }

   
    listen();
  };

  useEffect(() => {
    listen();
  }, []);

  return (
    <div>
        <h1>Long Polling</h1>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={sendMessage}>Send</button>

      {messages.map((m) => (
        <p key={m.id}>{m.text}</p>
      ))}
    </div>
  );
}

export default LongPolling;
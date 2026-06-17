const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();
const app = express();

app.use(cors({
    origin: "http://localhost:5173",
}));
app.use(express.json());
 ///////////////////////////////////
 
 // short polling

 ///////////////////////////////////
let messagesShort = [];

// app.post("/messagesShort", (req, res) => {
//   const { text } = req.body;

//   const message = {
//     id: Date.now(),
//     text,
//   };

//   messagesShort.push(message);

//   res.json({
//     success: true,
//   });
// });

// app.get("/messagesShort", (req, res) => {
//   res.json(messagesShort);
// });
 
 //////////////////////////////////

  // long polling

  //////////////////////////////////
 let messages = [];
let clients = [];


app.post("/messages", (req, res) => {
  const message = {
    id: crypto.randomUUID(),
    text: req.body.text,
  };

  messages.push(message);

  // notify all waiting clients
  clients.forEach((client) => client(message));
  clients = [];

  res.json({ success: true });
});

// Long polling
app.get("/messages", (req, res) => {
  const timeout = setTimeout(() => {
    clients = clients.filter((c) => c !== send);
    res.json({ message: null });
  }, 30000);

  const send = (message) => {
    clearTimeout(timeout);
    res.json({ message });
  };

  clients.push(send);
});

app.listen(process.env.PORT, () => {
  console.log(`Server Running on port ${process.env.PORT}`);
});
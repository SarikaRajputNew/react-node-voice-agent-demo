const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/voice", (req, res) => {
  const { message } = req.body;

  let reply = "I didn't understand that.";

  if (message.toLowerCase().includes("hello")) {
    reply = "Hello! How can I help you today?";
  }

  if (message.toLowerCase().includes("time")) {
    reply = "The current time is " + new Date().toLocaleTimeString();
  }

  res.json({ reply });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
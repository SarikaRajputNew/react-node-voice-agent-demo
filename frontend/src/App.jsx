import { useState } from "react";
import axios from "axios";

function App() {
  const [text, setText] = useState("");
  const [reply, setReply] = useState("");

  const startListening = () => {
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-US";

    recognition.onresult = async (event) => {
      const transcript = event.results[0][0].transcript;
      setText(transcript);

      const res = await axios.post("http://localhost:5000/voice", {
        message: transcript
      });

      setReply(res.data.reply);
    };

    recognition.start();
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Voice Agent Demo</h1>

      <button onClick={startListening}>
        🎤 Speak
      </button>

      <h3>You said:</h3>
      <p>{text}</p>

      <h3>Agent Reply:</h3>
      <p>{reply}</p>
    </div>
  );
}

export default App;
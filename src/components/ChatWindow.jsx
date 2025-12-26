import { useState } from "react";
import ChatInput from "./ChatInput";
import { sendMessageToAI } from "../api/openai";
import Message from "./Message";

const ChatWindow = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (text) => {
    const userMessage = { text, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    const aiResponse = await sendMessageToAI(text);
    setMessages((prev) => [...prev, { text: aiResponse, sender: "ai" }]);
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto" }}>
      <div style={{ border: "1px solid #ccc", padding: "20px", minHeight: "400px" }}>
        {messages.map((msg, idx) => (
          <Message key={idx} text={msg.text} sender={msg.sender} />
        ))}
        {loading && <p>AI is typing...</p>}
      </div>
      <ChatInput onSend={handleSend} />
    </div>
  );
};

export default ChatWindow;

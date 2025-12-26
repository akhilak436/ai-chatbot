const Message = ({ text, sender }) => {
  const isUser = sender === "user";
  return (
    <div style={{ textAlign: isUser ? "right" : "left", margin: "10px" }}>
      <div
        style={{
          display: "inline-block",
          padding: "8px 12px",
          borderRadius: "12px",
          background: isUser ? "#1976d2" : "#e0e0e0",
          color: isUser ? "#fff" : "#000",
        }}
      >
        {text}
      </div>
    </div>
  );
};

export default Message;

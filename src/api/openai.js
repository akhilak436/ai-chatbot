import axios from "axios";

export const sendMessageToAI = async (message) => {
  try {
    const response = await axios.post("/api/chat", { message });
    return response.data.reply;
  } catch (err) {
    console.error("sendMessageToAI error:", err?.response?.data || err.message || err);
    return "Oops! Something went wrong.";
  }
};

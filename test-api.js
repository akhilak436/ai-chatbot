import axios from "axios";
import process from "process";
import dotenv from "dotenv";
dotenv.config();

async function testOpenAI() {
  try {
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: "Hello from Node" }],
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
      }
    );
    console.log(response.data.choices[0].message.content);
  } catch (err) {
    console.error(err.response?.data || err.message);
  }
}

testOpenAI();

import Groq from "groq-sdk";
import config from "./envConfig.js";

const apiKey = config.GROQ_API_KEY;
const client = new Groq({
  apiKey: apiKey,
});
const ask_llm = async (user_prompt, sys_prompt) => {
  try {
    const response = client.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content: sys_prompt,
        },
        {
          role: "user",
          content: user_prompt,
        },
      ],
      temperature: 0.6,
      stream: false,
      stop: null,
      top_p: 1,
    });

    return await response;
  } catch (error) {
    console.log("Error while asking llm", error);
    console.log("Error message: ", error.message);
  }
};

export default ask_llm;

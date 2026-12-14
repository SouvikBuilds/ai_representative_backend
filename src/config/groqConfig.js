import Groq from "groq-sdk";
import config from "./envConfig.js";

const client = new Groq({
  apiKey: config.GROQ_API_KEY,
});

/**
 * @param {string} user_prompt  the visitor's latest message
 * @param {string} sys_prompt   system prompt
 * @param {{role: "user"|"assistant", content: string}[]} history  earlier turns (already validated)
 */
const ask_llm = async (user_prompt, sys_prompt, history = []) => {
  try {
    return await client.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        { role: "system", content: sys_prompt },
        ...history,
        { role: "user", content: user_prompt },
      ],
      
      temperature: 0.2,
      stream: false,
      stop: null,
      top_p: 1,
    });
  } catch (error) {
    console.log("Error while asking llm:", error.message);

    throw error;
  }
};

export default ask_llm;

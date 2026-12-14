import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";

import system_prompt from "../config/systemPrompt.js";
import ask_llm from "../config/groqConfig.js";

const MAX_MESSAGE_LENGTH = 500;
const MAX_HISTORY_TURNS = 6; 
const MAX_HISTORY_CONTENT = 1500; 

const sanitizeHistory = (history) => {
  if (!Array.isArray(history)) return [];
  return history
    .filter(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim(),
    )
    .slice(-MAX_HISTORY_TURNS)
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_HISTORY_CONTENT) }));
};

const sendMessage = async (req, res) => {
  const { message, history } = req.body ?? {};

  if (typeof message !== "string" || !message.trim()) {
    throw new ApiError(400, "Message required");
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    throw new ApiError(400, `Message length should not exceed ${MAX_MESSAGE_LENGTH} characters`);
  }

  let response;
  try {
    response = await ask_llm(message.trim(), system_prompt, sanitizeHistory(history));
  } catch (error) {
    throw new ApiError(502, "The AI service is unavailable right now. Please try again.");
  }

  if (!response?.choices?.[0]?.message?.content) {
    throw new ApiError(502, "The AI returned an empty answer. Please try again.");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, { response }, "Message sent successfully"));
};

export default sendMessage;

import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";

import system_prompt from "../config/systemPrompt.js";
import ask_llm from "../config/groqConfig.js";

const sendMessage = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message.trim() || typeof message !== "string") {
      throw new ApiError(400, "Message required");
    }

    if(message.length > 500){
      throw new ApiError(400, "Message length should not exceed 500 characters");
    }
    const user_prompt = message;
    const response = await ask_llm(user_prompt, system_prompt);

    return res
      .status(200)
      .json(new ApiResponse(200, { response }, "Message sent successfully"));
  } catch (error) {
    console.log("Error while sending message.");
    throw new ApiError(error.statusCode || 500, "Error while sending message");
  }
};

export default sendMessage;

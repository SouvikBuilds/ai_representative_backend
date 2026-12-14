import dotenv from "dotenv";

dotenv.config({ quiet: true });

const config = {
  PORT: process.env.PORT,
  GROQ_API_KEY: process.env.GROQ_API_KEY,
  ORIGIN: process.env.ORIGIN,
  VERCEL_API_KEY: process.env.VERCEL_API_KEY,
};

export default config;

import dotenv from "dotenv";
dotenv.config();
const { PORT, DATABASE_URL, CLIENT_URL } = process.env;
if (!PORT) throw new Error("PORT is not defined");
if (!DATABASE_URL) throw new Error("DATABASE_URL is not defined");
if (!CLIENT_URL) throw new Error("CLIENT_URL is not defined");

export const config = {
  PORT,
  DATABASE_URL,
  CLIENT_URL,
};

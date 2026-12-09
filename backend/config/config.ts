import dotenv from "dotenv";
dotenv.config();
const { PORT, DATABASE_URL, CLIENT_URL, JWT_SECRET, NODE_ENV } = process.env;
if (!PORT) throw new Error("PORT is not defined");
if (!DATABASE_URL) throw new Error("DATABASE_URL is not defined");
if (!CLIENT_URL) throw new Error("CLIENT_URL is not defined");
if (!JWT_SECRET) throw new Error("JWT_SECRET IS NOT  defined");
if (!NODE_ENV) throw new Error("NODE_ENV is not defined");

export const config = {
  PORT,
  DATABASE_URL,
  CLIENT_URL,
  JWT_SECRET,
  NODE_ENV,
};

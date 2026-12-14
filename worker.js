
import { httpServerHandler } from "cloudflare:node";
import app from "./server.js";
import connectDB from "./config/database.js";

const server = app.listen(3000);

let databaseReady;

async function ensureDatabase() {
  if (!databaseReady) {
    databaseReady = connectDB().catch((error) => {
      databaseReady = null;
      throw error;
    });
  }

  return databaseReady;
}

const handler = httpServerHandler({ port: 3000 });

export default {
  async fetch(request, env, ctx) {
    try {
      await ensureDatabase();
      return await handler(request);
    } catch (error) {
      console.error("Worker request failed:", error);
      return new Response("Application temporarily unavailable", {
        status: 503
      });
    }
  }
};

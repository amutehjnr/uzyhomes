
import { httpServerHandler } from "cloudflare:node";
import app from "./server.js";
import connectDB from "./config/database.js";

app.listen(3000);

const handler = httpServerHandler({ port: 3000 });

export default {
  async fetch(request, env, ctx) {
    try {
      await connectDB();
      console.log("MongoDB configuration check:", {
         cloudflareBindingPresent: Boolean(env.MONGODB_URI),
         processEnvPresent: Boolean(process.env.MONGODB_URI)
       });
      return await handler.fetch(request, env, ctx);
    } catch (error) {
      console.error("Worker request failed:", error);

      return new Response("Application temporarily unavailable", {
        status: 503
      });
    }
  }
};

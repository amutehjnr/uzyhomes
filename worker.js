
import { httpServerHandler } from "cloudflare:node";
import app from "./server.js";
import connectDB from "./config/database.js";

const start = async () => {
  await connectDB();
  app.listen(3000);
};

const startup = start();

export default {
  async fetch(request) {
    await startup;
    return httpServerHandler({ port: 3000 })(request);
  }
};

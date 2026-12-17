import { Analysis } from "./models.js";
import dotenv from "dotenv";
import { projectRoot } from "./paths.js";
import path from "node:path";
dotenv.config({
  path: path.join(projectRoot, ".env"),
});
import mongoose from "mongoose";
import { app } from "./app.js";
import { interruptUnfinished } from "./tasks.js";
mongoose.set("bufferCommands", false);
async function connect() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/tinker",
      { serverSelectionTimeoutMS: 3000 },
    );
    await interruptUnfinished();
    await Analysis.updateMany(
      { state: { $in: ["queued", "running"] } },
      {
        $set: {
          state: "interrupted",
          error: "Backend restarted. Start an explicit new analysis.",
        },
      },
    );
    console.log("MongoDB connected");
  } catch {
    console.error(
      "MongoDB unavailable. Start MongoDB; reconnecting in 10 seconds.",
    );
    setTimeout(() => void connect(), 10000);
  }
}
void connect();
app.listen(Number(process.env.PORT) || 3001, "127.0.0.1", () =>
  console.log("Tinker API: http://127.0.0.1:3001"),
);

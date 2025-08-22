import * as mongoose from "mongoose";
import { MONGO_URI } from "./config/libConfig.js";
import { launchServer } from "./server.ts";

mongoose
    .connect(MONGO_URI)
    .then(() => {
        console.log("✅ MongoDB successfully connected");
        launchServer();
    })
    .catch((err) => {
        console.error("❌ MongoDB connection failed:", err.message);
        process.exit(1);
    });

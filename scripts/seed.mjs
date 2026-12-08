import fs from "node:fs";
import path from "node:path";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnvLocal();

const mongoUri =
  process.env.MONGODB_URI ||
  process.env.DATABASE_URL ||
  "mongodb://localhost:27017/kharidara";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String },
    role: { type: String, enum: ["USER", "ADMIN"], default: "USER" },
    provider: {
      type: String,
      enum: ["credentials"],
      default: "credentials",
    },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", userSchema);

async function initAdmin() {
  await mongoose.connect(mongoUri);

  // Remove any previously seeded demo customer accounts (preserve real users & orders)
  await User.deleteMany({
    email: {
      $in: [
        "aarav.patel@gmail.com",
        "user@kharidara.com",
        "admin@kharidara.com",
      ],
    },
  });

  const adminPassword = await bcrypt.hash("Admin@123", 10);

  await User.findOneAndUpdate(
    { email: "admin.kharidara@gmail.com" },
    {
      name: "Kharidara Admin",
      email: "admin.kharidara@gmail.com",
      password: adminPassword,
      role: "ADMIN",
      provider: "credentials",
    },
    { upsert: true, returnDocument: "after" }
  );

  console.log("Admin account ensured successfully.");
  await mongoose.disconnect();
}

initAdmin().catch((err) => {
  console.error("Database init failed:", err);
  process.exit(1);
});

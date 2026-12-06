import mongoose from "mongoose";
import bcrypt from "bcryptjs";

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
      enum: ["credentials", "google"],
      default: "credentials",
    },
  },
  { timestamps: true }
);

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: [
      {
        productId: String,
        name: String,
        price: Number,
        quantity: Number,
      },
    ],
    shippingAddress: {
      fullName: String,
      email: String,
      phone: String,
      addressLine: String,
      city: String,
      postalCode: String,
    },
    totalAmount: Number,
    status: {
      type: String,
      enum: ["pending", "paid", "shipped", "delivered"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", userSchema);
const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);

async function resetAndInitAdmin() {
  await mongoose.connect(mongoUri);

  // Remove any previously seeded demo customer accounts and demo orders
  await Order.deleteMany({});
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

  console.log("Cleared demo users/orders and ensured Admin account exists.");
  await mongoose.disconnect();
}

resetAndInitAdmin().catch((err) => {
  console.error("Database init failed:", err);
  process.exit(1);
});

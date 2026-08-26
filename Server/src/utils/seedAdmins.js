import bcrypt from "bcrypt";
import User from "../models/User.js";

export async function seedAdmins() {
  if (!process.env.SEED_ADMIN_EMAIL || !process.env.SEED_ADMIN_PASSWORD) {
    return;
  }

  const exists = await User.findOne({
    email: process.env.SEED_ADMIN_EMAIL.toLowerCase(),
  });

  if (exists) return;

  const passwordHash = await bcrypt.hash(
    process.env.SEED_ADMIN_PASSWORD,
    10
  );

  await User.create({
    name: "Administrator",
    email: process.env.SEED_ADMIN_EMAIL.toLowerCase(),
    passwordHash,
    role: "admin",
    isActive: true,
    is_banned: false,
  });

  console.log(`✅ Seeded admin: ${process.env.SEED_ADMIN_EMAIL}`);
}
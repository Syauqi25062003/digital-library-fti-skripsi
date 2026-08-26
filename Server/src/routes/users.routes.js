import { Router } from "express";
import User from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";
import { requireRole } from "../middleware/requireRole.js";
import bcrypt from "bcrypt";

const router = Router();

router.use(requireAuth, requireRole("admin"));

router.get("/", async (req, res) => {
  const { prodi, status } = req.query;

  const filter = { role: "mahasiswa" };
  if (prodi) filter.prodi = prodi;

if (status === "Aktif") {
  filter.isActive = true;
  filter.is_banned = false;
}

if (status === "Pending") {
  filter.isActive = false;
}

if (status === "Banned") {
  filter.is_banned = true;
}

  const users = await User.find(filter).sort({ createdAt: -1 });
  res.json({ users: users.map(u => u.toJSON()) });
});

router.patch("/:id/activate", async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, { isActive: true }, { new: true });
  if (!user) return res.status(404).json({ message: "User tidak ditemukan" });
  res.json({ user: user.toJSON() });
});

router.patch("/:id/ban", async (req, res) => {
  const { is_banned } = req.body;
  const user = await User.findByIdAndUpdate(req.params.id, { is_banned: !!is_banned }, { new: true });
  if (!user) return res.status(404).json({ message: "User tidak ditemukan" });
  res.json({ user: user.toJSON() });
});

router.delete("/:id", async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ message: "User tidak ditemukan" });
  res.json({ message: "User dihapus" });
});

router.patch("/change-password", requireAuth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        message: "Password saat ini dan password baru wajib diisi.",
      });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User tidak ditemukan.",
      });
    }

    const valid = await bcrypt.compare(
      currentPassword,
      user.passwordHash
    );

    if (!valid) {
      return res.status(400).json({
        message: "Password saat ini salah.",
      });
    }

    user.passwordHash = await bcrypt.hash(newPassword, 10);

    await user.save();

    res.json({
      message: "Password berhasil diperbarui.",
    });
  } catch (err) {
    res.status(500).json({
      message: "Terjadi kesalahan server.",
    });
  }
});
export default router;

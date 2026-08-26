import { Router } from "express";
import fs from "fs";
import path, { dirname } from "path";
import { fileURLToPath } from 'url'; 
import multer from "multer";
import Document, { STATUS } from "../models/Document.js";
import { requireAuth, optionalAuth } from "../middleware/auth.js";
import { requireRole } from "../middleware/requireRole.js";
import { sendMail } from "../utils/mailer.js";
import { applyWatermark } from "../utils/watermark.js";

// Definisikan __dirname untuk ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = Router();

const UPLOAD_DIR = path.resolve(process.env.UPLOAD_DIR || "uploads");
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, UPLOAD_DIR),
  filename: (_, file, cb) => {
    const safe = `${Date.now()}-${Math.round(Math.random() * 1e9)}.pdf`;
    cb(null, safe);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 200 * 1024 * 1024 },
  fileFilter: (_, file, cb) => {
    const ok = file.mimetype === "application/pdf";
    if (!ok) return cb(new Error("Hanya file PDF yang diperbolehkan"));
    cb(null, true);
  },
});

function clampInt(v, def, min, max) {
  const n = Number(v);
  if (!Number.isFinite(n)) return def;
  return Math.min(Math.max(Math.trunc(n), min), max);
}

function parseStringArray(value) {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value.map(String).map((s) => s.trim()).filter(Boolean);
  }
  const raw = String(value);
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.map(String).map((s) => s.trim()).filter(Boolean);
    }
  } catch {
    // ignore
  }
  return raw.split(",").map((s) => s.trim()).filter(Boolean);
}

function parseKeywords(keywords) {
  return parseStringArray(keywords);
}

function isAdminUser(user) {
  return !!user && user.role === "admin";
}

function safeResolveUpload(filePath) {
  const abs = path.resolve(filePath);
  const rel = path.relative(UPLOAD_DIR, abs);
  if (rel.startsWith("..") || path.isAbsolute(rel)) return null;
  return abs;
}

async function listDocuments({ filter, q, page, limit }) {
  const skip = (page - 1) * limit;

  if (q) {
    const regex = new RegExp(q.trim(), "i");

    filter.$or = [
      { judul: regex },
      { penulis: regex },
      { keywords: regex },
    ];
  }

  const [docs, total] = await Promise.all([
    Document.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Document.countDocuments(filter),
  ]);

  return {
    docs,
    total,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}

/* ===================== LIST PUBLIK / CAMPUR ===================== */
router.get("/", optionalAuth, async (req, res) => {
  try {
    const { q, search, prodi, tahun, tipe, status } = req.query;
    const user = req.user;
    const isAdmin = isAdminUser(user);
    const page = clampInt(req.query.page, 1, 1, 10_000);
    const limit = clampInt(req.query.limit, 12, 1, 50);

    const filter = {};
    filter.status = isAdmin && status ? status : STATUS.DITERIMA;

    if (prodi) filter.prodi = prodi;
    if (tipe) filter.tipe = tipe;
    if (tahun) filter.tahun = Number(tahun);

    const keyword = (q || search || "").toString().trim();
    const { docs, total, totalPages } = await listDocuments({
      filter,
      q: keyword ? keyword : "",
      page,
      limit,
    });

    res.json({
      documents: docs.map((d) => d.toJSON()),
      page,
      limit,
      total,
      totalPages,
    });
  } catch (err) {
    res.status(500).json({ message: "Gagal memuat daftar dokumen." });
  }
});

/* ===================== MY DOCS (mahasiswa) ===================== */
router.get("/_me/list", requireAuth, async (req, res) => {
  try {
    const page = clampInt(req.query.page, 1, 1, 10_000);
    const limit = clampInt(req.query.limit, 12, 1, 50);
    const keyword = (req.query.q || req.query.search || "").toString().trim();
    const filter = { owner: req.user._id };

    const { docs, total, totalPages } = await listDocuments({
      filter,
      q: keyword ? keyword : "",
      page,
      limit,
    });

    res.json({
      documents: docs.map((d) => d.toJSON()),
      page,
      limit,
      total,
      totalPages,
    });
  } catch (err) {
    res.status(500).json({ message: "Gagal memuat dokumen saya." });
  }
});

/* ===================== ADMIN LIST ===================== */
router.get(
  "/_admin/list",
  requireAuth,
  requireRole("admin"),
  async (req, res) => {
    try {
      const { status, prodi } = req.query;
      const page = clampInt(req.query.page, 1, 1, 10_000);
      const limit = clampInt(req.query.limit, 12, 1, 50);
      const keyword = (req.query.q || req.query.search || "").toString().trim();
      
      const filter = {};
      if (status) filter.status = status;
      if (prodi) filter.prodi = prodi;

      const { docs, total, totalPages } = await listDocuments({
        filter,
        q: keyword ? keyword : "",
        page,
        limit,
      });

      res.json({
        documents: docs.map((d) => d.toJSON()),
        page,
        limit,
        total,
        totalPages,
      });
    } catch (err) {
      res.status(500).json({ message: "Gagal memuat list admin." });
    }
  }
);

  router.post("/", requireAuth, upload.single("file"), async (req, res) => {
  try {
    
    const { judul, penulis, nim, prodi, tipe, tahun, abstrak, keywords } = req.body;
    
    if (!judul || !penulis || !nim || !prodi || !tipe || !tahun) {
      return res.status(400).json({ message: "Semua field wajib diisi, termasuk NIM!" });
    }
    if (!req.file) return res.status(400).json({ message: "File PDF wajib diunggah." });
    const tempPath = req.file.path;
    const finalFileName = `wm-${req.file.filename}`;
    const finalPath = path.join(UPLOAD_DIR, finalFileName);
    const watermarkImagePath = path.join(__dirname, "../assets/watermark logo.png");

    try {
      if (fs.existsSync(watermarkImagePath)) {
        await applyWatermark(tempPath, finalPath, watermarkImagePath);
        fs.unlinkSync(tempPath);
        req.file.path = finalPath;
      }
    } catch (err) {
      console.error("Watermark gagal, menggunakan file asli:", err);
    }

    const isAdmin = isAdminUser(req.user);
    const status = isAdmin ? STATUS.DITERIMA : STATUS.PENDING;

    const kw = parseKeywords(keywords);
    const parsedPembimbing = JSON.parse(req.body.pembimbing || "[]");

    const doc = await Document.create({
      judul,
      penulis,
      nim, 
      prodi,
      tipe,
      tahun: Number(tahun),
      pembimbing: parsedPembimbing,
      abstrak: abstrak || "",
      keywords: kw,
      status: status,
      filePath: req.file.path,
      fileOriginalName: req.file.originalname,
      fileMime: req.file.mimetype,
      fileSize: fs.statSync(req.file.path).size,
      owner: req.user._id,
      fakultas: "FTI",
    });

    res.json({ document: doc.toJSON(), message: "Dokumen berhasil disimpan!" });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ message: "Gagal upload dokumen." });
  }
});

/* ===================== DETAIL ===================== */
router.get("/:id", optionalAuth, async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id).populate("owner");
    if (!doc) return res.status(404).json({ message: "Dokumen tidak ditemukan" });

    const user = req.user;
    const isOwner = !!user && doc.owner?._id?.toString() === user._id.toString();
    const isAdmin = isAdminUser(user);

    if (doc.status !== STATUS.DITERIMA && !isOwner && !isAdmin) {
      return res.status(403).json({ message: "Tidak punya akses" });
    }

    res.json({ document: doc.toJSON() });
  } catch (err) {
    res.status(400).json({ message: "ID dokumen tidak valid" });
  }
});

/* ===================== FILE (PDF) ===================== */
router.get("/:id/file", requireAuth, async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Dokumen tidak ditemukan" });

    const user = req.user;
    if (doc.status !== STATUS.DITERIMA) {
      if (!user) return res.status(401).json({ message: "Unauthorized" });
      const isOwner = doc.owner?.toString() === user._id.toString();
      const isAdmin = isAdminUser(user);
      if (!isOwner && !isAdmin) return res.status(403).json({ message: "Tidak punya akses" });
    }

    const abs = safeResolveUpload(doc.filePath);
    if (!abs) return res.status(400).json({ message: "Path file tidak valid" });
    if (!fs.existsSync(abs)) return res.status(404).json({ message: "File hilang di server" });

    res.setHeader("Content-Type", "application/pdf");
    return res.sendFile(abs);
  } catch (err) {
    res.status(500).json({ message: "Gagal mengambil file." });
  }
});

/* ===================== ADMIN ACTIONS ===================== */
router.get(
  "/_admin/test-mail",
  requireAuth,
  requireRole("admin"),
  async (req, res, next) => {
    try {
      const to = process.env.MAIL_USER;
      const info = await sendMail({
        to,
        subject: "Test SMTP - Digital Library",
        text: "Kalau ini masuk, SMTP kamu hidup.",
      });
      return res.json({ ok: true, to, messageId: info?.messageId });
    } catch (e) {
      return next(e);
    }
  }
);

router.patch(
  "/:id/status",
  requireAuth,
  requireRole("admin"),
  async (req, res) => {
    try {
      const { status, alasanPenolakan } = req.body;
      if (![STATUS.DITERIMA, STATUS.DITOLAK].includes(status)) {
        return res.status(400).json({ message: "Status tidak valid" });
      }
      if (status === STATUS.DITOLAK && !String(alasanPenolakan || "").trim()) {
        return res.status(400).json({ message: "Alasan penolakan wajib" });
      }

      const doc = await Document.findById(req.params.id).populate("owner");
      if (!doc) return res.status(404).json({ message: "Dokumen tidak ditemukan" });

      doc.status = status;
      doc.alasanPenolakan = status === STATUS.DITOLAK ? String(alasanPenolakan).trim() : "";
      await doc.save();

      const ownerEmail = doc.owner?.email;
      const ownerName = doc.owner?.name || "Mahasiswa";

      if (ownerEmail) {
        const subject =
          status === STATUS.DITERIMA
            ? "Dokumen Anda Diterima"
            : "Dokumen Anda Ditolak";

        const reasonBlock =
          status === STATUS.DITOLAK
            ? `\n\nAlasan penolakan:\n${doc.alasanPenolakan}\n`
            : "";

        const text = `Halo ${ownerName},

      Dokumen "${doc.judul}" telah ${status} oleh Admin Digital Library Fakultas Teknologi Informasi Universitas Sebelas April.${reasonBlock}

      Terima kasih telah menggunakan Sistem Digital Library.`;

        try {
          await sendMail({ to: ownerEmail, subject, text });
        } catch (e) {
          console.error("[MAIL] send failed:", e.message);
        }
      }
      return res.json({ document: doc.toJSON(), message: "Status dokumen diperbarui." });
    } catch (err) {
      return res.status(500).json({ message: "Gagal mengubah status dokumen." });
    }
  }
);

router.patch(
  "/:id",
  requireAuth,
  requireRole("admin"),
  async (req, res) => {
    try {
      const allowed = ["judul", "penulis", "nim", "prodi", "tipe", "tahun", "pembimbing", "abstrak", "keywords"];
      const update = {};
      for (const key of allowed) {
        if (req.body[key] !== undefined) update[key] = req.body[key];
      }

      if (update.tahun !== undefined) update.tahun = Number(update.tahun);
      if (update.keywords !== undefined) update.keywords = parseStringArray(update.keywords);
      if (update.pembimbing !== undefined) update.pembimbing = parseStringArray(update.pembimbing);
      if (update.abstrak !== undefined) update.abstrak = String(update.abstrak);

      const doc = await Document.findByIdAndUpdate(
        req.params.id,
        { $set: update },
        { new: true, runValidators: true }
      );

      if (!doc) return res.status(404).json({ message: "Dokumen tidak ditemukan" });
      return res.json({ document: doc.toJSON(), message: "Dokumen berhasil diperbarui." });
    } catch (err) {
      return res.status(500).json({ message: "Gagal memperbarui dokumen." });
    }
  }
);

router.delete(
  "/:id",
  requireAuth,
  requireRole("admin"),
  async (req, res) => {
    try {
      const doc = await Document.findByIdAndDelete(req.params.id);
      if (!doc) return res.status(404).json({ message: "Dokumen tidak ditemukan" });

      try {
        const abs = safeResolveUpload(doc.filePath);
        if (abs && fs.existsSync(abs)) fs.unlinkSync(abs);
      } catch { /* ignore */ }

      return res.json({ message: "Dokumen dihapus" });
    } catch (err) {
      return res.status(500).json({ message: "Gagal menghapus dokumen." });
    }
  }
);

export default router;
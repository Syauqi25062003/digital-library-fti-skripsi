import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";

import Similarity from "../models/Similarity.js";
import Document, { STATUS } from "../models/Document.js";
import { checkSimilarity } from "../services/similarity.service.js";

const router = Router();

/**
 * POST /api/similarity/check
 */
router.post("/check", requireAuth, async (req, res) => {
  try {

    const title = req.body.title?.trim();

    if (!title) {
      return res.status(400).json({
        message: "Judul skripsi wajib diisi."
      });
    }

    // hitung similarity
    const topMatches = await checkSimilarity(title);

    const totalDocuments = await Document.countDocuments({
    status: STATUS.DITERIMA,
    });

    // simpan history
    const history = await Similarity.create({
      userId: req.user._id,
      inputTitle: title,
      topMatches
    });

    return res.json({
      message: "Pengecekan similarity berhasil.",
      similarity: {
        _id: history._id,
        inputTitle: history.inputTitle,
        topMatches: history.topMatches,
        totalDocuments,
        checkedAt: history.checkedAt
      }
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      message: "Terjadi kesalahan saat menghitung similarity."
    });

  }
});


/**
 * GET /api/similarity/history
 */
router.get("/history", requireAuth, async (req, res) => {
  try {

    const histories = await Similarity.find({
      userId: req.user._id
    }).sort({ createdAt: -1 });

    return res.json({
      histories
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      message: "Gagal mengambil riwayat similarity."
    });

  }
});

router.delete("/history/:id", requireAuth, async (req, res) => {
  try {

    const deleted = await Similarity.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({
        message: "Riwayat tidak ditemukan.",
      });
    }

    return res.json({
      message: "Riwayat berhasil dihapus.",
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      message: "Gagal menghapus riwayat.",
    });

  }
});
export default router;
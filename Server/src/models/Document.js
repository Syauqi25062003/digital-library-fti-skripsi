import mongoose from "mongoose";

const { Schema } = mongoose;

// Konstanta status agar sinkron dengan Frontend
export const STATUS = {
  PENDING: "Menunggu Verifikasi",
  DITERIMA: "Diterima",
  DITOLAK: "Ditolak",
};

const documentSchema = new Schema(
  {
    tipe: { 
      type: String, 
      enum: ["Skripsi", "Laporan KP"], 
      required: true 
    },
    judul: { type: String, required: true, trim: true },
    penulis: { type: String, required: true, trim: true },
    nim: { type: String, required: true, trim: true },
    prodi: { type: String, enum: ["IF", "SI"], required: true },
    fakultas: { type: String, default: "FTI" },
    tahun: { type: Number, required: true },

    // Pembimbing disimpan dalam bentuk Array of Strings
    pembimbing: { type: [String], default: [] },

    keywords: { type: [String], default: [] },

    // Abstrak disimpan sebagai String panjang
    abstrak: { type: String, default: "" },

    status: {
      type: String,
      enum: Object.values(STATUS),
      default: STATUS.PENDING,
    },
    alasanPenolakan: { type: String, default: "" },

    versi: { type: Number, default: 1 },

    // Informasi File
    filePath: { type: String, required: true },
    fileOriginalName: { type: String, default: "" },
    fileMime: { type: String, default: "application/pdf" },
    fileSize: { type: Number, default: 0 },

    // Relasi ke User (Pemilik Dokumen)
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      virtuals: true,
      transform: (_doc, ret) => {
        const id = ret._id?.toString?.() || ret.id;
        ret.id = id;
        delete ret._id;

        // Menambahkan properti otomatis untuk URL file PDF
        if (id) ret.pdfUrl = `/api/documents/${id}/file`;

        // Normalisasi data pembimbing jika formatnya masih string lama
        if (ret.pembimbing && typeof ret.pembimbing === "string") {
          ret.pembimbing = ret.pembimbing
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
        }

        return ret;
      },
    },
    toObject: {
      virtuals: true,
      transform: (_doc, ret) => {
        const id = ret._id?.toString?.() || ret.id;
        ret.id = id;
        delete ret._id;

        if (id) ret.pdfUrl = `/api/documents/${id}/file`;

        if (ret.pembimbing && typeof ret.pembimbing === "string") {
          ret.pembimbing = ret.pembimbing
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
        }

        return ret;
      },
    },
  }
);

// Membuat index teks agar fitur pencarian (Search) berfungsi di field berikut
documentSchema.index({
  judul: "text",
  penulis: "text",
  keywords: "text",
});

export default mongoose.model("Document", documentSchema);
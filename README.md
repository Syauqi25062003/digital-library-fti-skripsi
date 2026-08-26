# Digital Library FTI UNSAP

## Rancang Bangun Sistem Digital Library Berbasis Web Menggunakan Metode Prototyping

Repository ini berisi source code final Sistem Digital Library berbasis web yang dikembangkan sebagai bagian dari penelitian skripsi pada Fakultas Teknologi Informasi Universitas Sebelas April (FTI UNSAP).

Sistem ini dikembangkan untuk membantu proses pengelolaan, penyimpanan, pencarian, pengajuan, serta pengarsipan dokumen laporan/skripsi secara digital di lingkungan Fakultas Teknologi Informasi Universitas Sebelas April.

Repository ini dibuat khusus untuk menyimpan source code versi final yang digunakan dalam pelaksanaan penelitian dan sidang skripsi.

---

## Informasi Penelitian

**Judul Skripsi:**

> Rancang Bangun Sistem Digital Library Berbasis Web Menggunakan Metode Prototyping

**Objek Penelitian:**

> Fakultas Teknologi Informasi Universitas Sebelas April (FTI UNSAP)

**Jenis Aplikasi:**

> Web Application

**Metode Pengembangan:**

> Prototyping

---

## Teknologi yang Digunakan

### Frontend

Frontend dikembangkan menggunakan:

- React
- Vite
- JavaScript
- Tailwind CSS
- Axios
- React Router
- React PDF
- PDF.js
- Framer Motion
- Recharts
- Lucide React
- React Icons

### Backend

Backend dikembangkan menggunakan:

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Multer
- Nodemailer
- PDF Parse


## Struktur Repository

Struktur utama repository adalah sebagai berikut:

```text
digital-library-fti-skripsi/
│
├── Server/                         # Backend
│   ├── script/                    # Script pendukung
│   ├── src/                       # Source code backend
│   │   ├── assets/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   ├── package.json
│   ├── package-lock.json
│   └── reset-password.js
│
├── src/                           # Frontend
│   ├── api/
│   ├── assets/
│   ├── components/
│   ├── constants/
│   ├── context/
│   ├── layouts/
│   ├── lib/
│   ├── pages/
│   └── utils/
│
├── public/                        # Aset publik frontend
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
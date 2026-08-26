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

    ```


    ## Fitur Sistem

    Sistem Digital Library FTI UNSAP memiliki beberapa fitur utama, antara lain:

    - Autentikasi dan login pengguna.
    - Pengelolaan akun pengguna.
    - Pengelolaan arsip laporan/skripsi.
    - Pengajuan dokumen oleh mahasiswa.
    - Review dan verifikasi dokumen oleh admin.
    - Upload dokumen laporan/skripsi dalam format PDF.
    - Pencarian dan penyaringan dokumen.
    - Preview dokumen PDF.
    - Pengelolaan status dokumen.
    - Pemeriksaan tingkat kemiripan dokumen.
    - Riwayat pemeriksaan kemiripan.
    - Pengelolaan dokumen berdasarkan program studi.
    - Pengelolaan profil pengguna.
    - Pengaturan akun pengguna.
    - Sistem autentikasi berbasis JSON Web Token (JWT).

    ---

    ## Pemeriksaan Kemiripan Dokumen

    Sistem menyediakan fitur pemeriksaan kemiripan dokumen untuk membantu proses identifikasi kemiripan antara dokumen yang diunggah dengan dokumen yang telah tersimpan dalam sistem.

    Metode yang digunakan dalam proses pemeriksaan kemiripan meliputi:

    - Preprocessing teks.
    - Term Frequency-Inverse Document Frequency (TF-IDF).
    - Cosine Similarity.

    Hasil pemeriksaan digunakan sebagai informasi pendukung dalam proses review dokumen oleh pengguna yang memiliki hak akses sesuai dengan sistem.

    ---

## Konfigurasi Environment

Aplikasi menggunakan environment variable untuk menyimpan konfigurasi aplikasi dan informasi yang bersifat sensitif.

### Frontend

Buat file `.env` pada direktori utama project:

```env
VITE_API_URL=https://api.digilib-fti.my.id/api

### Backend

Buat file `.env` di dalam direktori `Server/`:

```env
PORT=4000
MONGO_URI=
JWT_SECRET=
JWT_EXPIRES=
CORS_ORIGIN=
APP_BASE_URL=
UPLOAD_DIR=uploads
SEED_ADMIN_EMAIL=
SEED_ADMIN_PASSWORD=
MAIL_HOST=
MAIL_PORT=
MAIL_SECURE=
MAIL_USER=
MAIL_PASS=
MAIL_FROM=
```
## Instalasi dan Menjalankan Backend

Masuk ke direktori backend:

```bash
cd Server
```

Install dependencies:

```bash
npm install
```

Setelah konfigurasi `.env` selesai, jalankan backend:

```bash
npm start
```

Backend akan berjalan pada port yang telah ditentukan melalui environment variable `PORT`.

## Instalasi dan Menjalankan Frontend

Kembali ke direktori utama project:

```bash
cd ..
```

Install dependencies frontend:

```bash
npm install
```

Jalankan aplikasi frontend:

```bash
npm run dev
```

Frontend kemudian dapat diakses melalui alamat yang ditampilkan oleh Vite pada terminal.

## Penyimpanan Dokumen

Dokumen PDF yang diunggah melalui sistem diproses oleh backend.

Pada lingkungan pengembangan lokal, dokumen yang diunggah disimpan pada direktori:

```text
Server/uploads/
```

Direktori tersebut digunakan sebagai lokasi penyimpanan file dokumen yang diunggah melalui sistem.

Folder `Server/uploads/` tidak disertakan dalam repository GitHub karena berisi dokumen yang diunggah ke dalam sistem.

## Keamanan Repository

Repository ini menggunakan `.gitignore` untuk mencegah file dan direktori tertentu ikut disimpan ke dalam Git.

File dan direktori yang tidak disertakan dalam repository antara lain:

- `.env`
- `Server/.env`
- `node_modules/`
- `Server/node_modules/`
- `Server/uploads/`
- `dist/`
- `dist-ssr/`

Informasi sensitif seperti:

- Database connection string.
- JWT secret.
- Password administrator.
- Kredensial email.

disimpan melalui environment variable dan tidak disimpan secara langsung di dalam repository.

## Status Project

Repository ini berisi source code versi final Sistem Digital Library FTI UNSAP yang digunakan dalam penelitian skripsi.

Pengembangan sistem dilakukan menggunakan metode Prototyping melalui beberapa tahapan pengembangan dan evaluasi sistem.
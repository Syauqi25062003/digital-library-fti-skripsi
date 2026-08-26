import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AuthModal from "./components/AuthModal";

import Welcome from "./pages/Welcome";
import Beranda from "./pages/Beranda";
import Tentang from "./pages/Tentang";
import Bantuan from "./pages/Bantuan";
import DetailPage from "./pages/DetailPage";

// Mahasiswa
import MahasiswaDashboard from "./pages/mahasiswa/Dashboard";
import UploadLaporan from "./pages/mahasiswa/UploadLaporan";
import Status from "./pages/mahasiswa/Status";
import Similarity from "./pages/mahasiswa/Similarity";
import SimilarityHistory from "./pages/mahasiswa/SimilarityHistory";
import ProfilMahasiswa from "./pages/mahasiswa/Profil";
import Pengaturan from "./pages/mahasiswa/Pengaturan";
import MahasiswaLayout from "./layouts/MahasiswaLayout";

// Admin
import AdminDashboard from "./pages/admin/Dashboard";
import ReviewLaporan from "./pages/admin/ReviewLaporan";
import UploadManual from "./pages/admin/UploadManual";
import KelolaArsip from "./pages/admin/KelolaArsip";
import KelolaAkun from "./pages/admin/KelolaAkun";
import AdminSimilarity from "./pages/admin/Similarity";
import AdminSimilarityHistory from "./pages/admin/SimilarityHistory";
import ProfilAdmin from "./pages/admin/Profil";
import Profilpengaturan from "./pages/admin/Pengaturan";
import AdminLayout from "./layouts/AdminLayout";

function AppContent({
  loginOpen,
  setLoginOpen,
  registerOpen,
  setRegisterOpen,
}) {
  const location = useLocation();

  // Hide footer di dashboard admin & mahasiswa
  const hideFooter =
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/mahasiswa");

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <Navbar
        onLoginOpen={() => setLoginOpen(true)}
        onRegisterOpen={() => setRegisterOpen(true)}
      />

      {/* Modal Login */}
      <AuthModal
        open={loginOpen}
        mode="login"
        onClose={() => setLoginOpen(false)}
      />

      {/* Modal Register */}
      <AuthModal
        open={registerOpen}
        mode="register"
        onClose={() => setRegisterOpen(false)}
      />

      {/* Main Content */}
      <main className="flex-1 pt-24">
        <Routes>
          {/* ================= PUBLIC ================= */}
          <Route path="/" element={<Welcome />} />
          <Route path="/beranda" element={<Beranda />} />
          <Route path="/tentang" element={<Tentang />} />
          <Route path="/bantuan" element={<Bantuan />} />
          <Route path="/detail/:id" element={<DetailPage />} />

          {/* ================= MAHASISWA ================= */}
          <Route
            path="/mahasiswa/dashboard"
            element={
              <MahasiswaLayout>
                <MahasiswaDashboard />
              </MahasiswaLayout>
            }
          />

          <Route
            path="/mahasiswa/upload"
            element={
              <MahasiswaLayout>
                <UploadLaporan />
              </MahasiswaLayout>
            }
          />
          <Route
            path="/mahasiswa/similarity"
            element={
              <MahasiswaLayout>
                <Similarity />
              </MahasiswaLayout>
            }
          />

          <Route
            path="/mahasiswa/similarity-history"
            element={
              <MahasiswaLayout>
                <SimilarityHistory />
              </MahasiswaLayout>
            }
          />
          <Route
            path="/mahasiswa/status"
            element={
              <MahasiswaLayout>
                <Status />
              </MahasiswaLayout>
            }
          />

          <Route
            path="/mahasiswa/profil"
            element={
              <MahasiswaLayout>
                <ProfilMahasiswa />
              </MahasiswaLayout>
            }
          />

          <Route
            path="/mahasiswa/pengaturan"
            element={
              <MahasiswaLayout>
                <Pengaturan />
              </MahasiswaLayout>
            }
          />

          {/* ================= ADMIN ================= */}
          <Route
            path="/admin/dashboard"
            element={
              <AdminLayout>
                <AdminDashboard />
              </AdminLayout>
            }
          />

          <Route
            path="/admin/review"
            element={
              <AdminLayout>
                <ReviewLaporan />
              </AdminLayout>
            }
          />

          <Route
            path="/admin/upload"
            element={
              <AdminLayout>
                <UploadManual />
              </AdminLayout>
            }
          />

          <Route
            path="/admin/arsip"
            element={
              <AdminLayout>
                <KelolaArsip />
              </AdminLayout>
            }
          />

          <Route
            path="/admin/akun"
            element={
              <AdminLayout>
                <KelolaAkun />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/similarity"
            element={
              <AdminLayout>
                <AdminSimilarity />
              </AdminLayout>
            }
          />

          <Route
            path="/admin/similarity-history"
            element={
              <AdminLayout>
                <AdminSimilarityHistory />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/profil"
            element={
              <AdminLayout>
                <ProfilAdmin />
              </AdminLayout>
            }
          />

          <Route
            path="/admin/pengaturan"
            element={
              <AdminLayout>
                <Profilpengaturan />
              </AdminLayout>
            }
          />
        </Routes>
      </main>

      {/* Footer hanya halaman public */}
      {!hideFooter && <Footer />}
    </div>
  );
}

export default function App() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);

  return (
    <Router>
      <AppContent
        loginOpen={loginOpen}
        setLoginOpen={setLoginOpen}
        registerOpen={registerOpen}
        setRegisterOpen={setRegisterOpen}
      />
    </Router>
  );
}
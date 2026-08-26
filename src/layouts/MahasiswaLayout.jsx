import { Navigate } from "react-router-dom";
import { useState } from "react";
import { Menu } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import MahasiswaSidebar from "../components/MahasiswaSidebar";

export default function MahasiswaLayout({ children }) {
  const { currentUser } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!currentUser || currentUser.role !== "mahasiswa") {
    return <Navigate to="/" />;
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      
      {/* 1. Tambahkan h-screen, sticky, dan top-0 agar sidebar "terkunci" */}
      <aside className="hidden md:block w-64 flex-shrink-0 h-screen sticky top-0 overflow-y-auto">
        <MahasiswaSidebar />
      </aside>

      {/* MOBILE HAMBURGER - Tetap terlihat di kiri atas */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 bg-green-700 text-white p-2 rounded-lg shadow-lg hover:bg-green-800 transition-colors"
      >
        <Menu size={24} />
      </button>

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-40 backdrop-blur-sm transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* MOBILE SIDEBAR - Animasi slide-in */}
      <div 
        className={`md:hidden fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <MahasiswaSidebar
          mobile={true}
          onClose={() => setSidebarOpen(false)}
        />
      </div>

      {/* 2. Tambahkan h-screen dan overflow-y-auto agar konten bisa scroll sendiri */}
      <main className="flex-1 w-full h-screen overflow-y-auto pt-16 md:pt-6 p-6">
        {children}
      </main>
      
    </div>
  );
}
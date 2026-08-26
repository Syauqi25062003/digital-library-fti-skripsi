import { useState } from "react";
import { Navigate } from "react-router-dom";
import { Menu } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import AdminSidebar from "../components/AdminSidebar";

export default function AdminLayout({ children }) {
  const { currentUser } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

 if (!currentUser || currentUser.role !== "admin") {
  return <Navigate to="/" />;
}
  return (
    <div className="flex min-h-screen bg-gray-50">
      
      {/* 1. Tambahkan h-screen dan sticky pada aside */}
      <aside className="hidden md:block w-64 flex-shrink-0 h-screen sticky top-0 overflow-y-auto">
        <AdminSidebar />
      </aside>

      {/* MOBILE HAMBURGER - Posisi tetap di kiri atas */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 bg-green-700 text-white p-2 rounded-lg shadow-lg hover:bg-green-800 transition-colors"
      >
        <Menu size={24} />
      </button>

      {/* MOBILE OVERLAY - Efek blur untuk mempertegas fokus pada sidebar */}
      {sidebarOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-40 backdrop-blur-sm transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* MOBILE SIDEBAR - Animasi slide-in dari kiri */}
      <div 
        className={`md:hidden fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <AdminSidebar
          mobile={true}
          onClose={() => setSidebarOpen(false)}
        />
      </div>

{/* 2. Pastikan main content bisa melakukan scroll secara independen */}
      <main className="flex-1 w-full overflow-y-auto h-screen pt-16 md:pt-6 p-6">
        {children}
      </main>
    </div>
  );
}
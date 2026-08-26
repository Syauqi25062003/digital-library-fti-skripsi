import { NavLink } from "react-router-dom";
import {HomeIcon, UploadIcon, FileTextIcon, UserIcon, CogIcon, Search, History, X,} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/mahasiswa/dashboard", icon: <HomeIcon size={20} /> },
  { name: "Unggah Laporan", path: "/mahasiswa/upload", icon: <UploadIcon size={20} /> },
  { name: "Status Unggahan", path: "/mahasiswa/status", icon: <FileTextIcon size={20} /> },
  { name: "Cek Similarity", path: "/mahasiswa/similarity", icon: <Search size={20} />, },
  { name: "Riwayat Similarity", path: "/mahasiswa/similarity-history", icon: <History size={20} />,},
  { name: "Profil", path: "/mahasiswa/profil", icon: <UserIcon size={20} /> },
  { name: "Pengaturan", path: "/mahasiswa/pengaturan", icon: <CogIcon size={20} /> },
];

export default function MahasiswaSidebar({ mobile = false, onClose }) {
  return (
    <aside
      className={`
        bg-white shadow-lg w-64 p-5 h-screen overflow-y-auto
        ${mobile ? "fixed inset-y-0 left-0 z-50" : "sticky top-0"}
      `}
    >
      {/* HEADER */}
      <div className="flex items-center justify-between mb-8">
      <h2 className="text-xl font-bold text-green-800 leading-tight">
        Dashboard Mahasiswa
      </h2>

        {mobile && (
          <button onClick={onClose} className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg">
            <X size={22} />
          </button>
        )}
      </div>

      {/* MENU */}
      <nav className="flex flex-col gap-1.5">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200
              ${isActive 
                ? "bg-green-700 text-white shadow-md" 
                : "text-gray-600 hover:bg-green-100 hover:text-green-700"
              }`
            }
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
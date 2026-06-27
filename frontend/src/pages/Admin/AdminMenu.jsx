import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt, FaListAlt, FaBoxOpen, FaClipboardList, FaUsers, FaShoppingBag, FaTimes, FaBars
} from "react-icons/fa";

const links = [
  { to: "/admin/dashboard", label: "Dashboard", icon: <FaTachometerAlt size={14} /> },
  { to: "/admin/categorylist", label: "Categories", icon: <FaListAlt size={14} /> },
  { to: "/admin/productlist", label: "Add Product", icon: <FaBoxOpen size={14} /> },
  { to: "/admin/allproductslist", label: "All Products", icon: <FaShoppingBag size={14} /> },
  { to: "/admin/userlist", label: "Users", icon: <FaUsers size={14} /> },
  { to: "/admin/orderlist", label: "Orders", icon: <FaClipboardList size={14} /> },
];

const AdminMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        className="fixed top-4 right-4 z-50 w-10 h-10 flex items-center justify-center bg-[#16161f] border border-[#2a2a3a] rounded-xl hover:border-pink-500/40 transition-all"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <FaTimes className="text-pink-400" size={14} /> : <FaBars className="text-gray-400" size={14} />}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40 bg-black/40" onClick={() => setIsOpen(false)} />
          <nav className="fixed top-16 right-4 z-50 w-52 bg-[#16161f] border border-[#2a2a3a] rounded-xl shadow-2xl overflow-hidden fade-in">
            <div className="px-4 py-3 border-b border-[#2a2a3a]">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Admin Panel</p>
            </div>
            <ul className="py-2">
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                        isActive
                          ? "text-pink-400 bg-pink-500/10"
                          : "text-gray-400 hover:text-white hover:bg-[#1e1e2a]"
                      }`
                    }
                  >
                    <span>{link.icon}</span>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </>
      )}
    </>
  );
};

export default AdminMenu;

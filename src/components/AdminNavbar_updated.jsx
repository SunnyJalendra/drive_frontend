import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const AdminNavbar = () => {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);

    const handleLogout = async () => {
        try {
            await axios.post(
                `${import.meta.env.VITE_BACKEND_URL}/api/admin/logout`,
                {},
                { withCredentials: true }
            );
            navigate("/");
        } catch (error) {
            console.log("Admin logout error:", error);
            navigate("/");
        }
    };

    return (
        <nav className="w-full bg-gradient-to-r from-white to-emerald-50 shadow-xl border-b-2 border-emerald-700">
            <div className="max-w-7xl mx-auto px-4">
                {/* Top Row */}
                <div className="flex items-center justify-between py-5">
                    {/* Logo */}
                    <Link to="/admin/dashboard" className="flex items-center gap-2 hover:opacity-80 transition">
                        <span className="text-4xl">⚙️</span>
                        <span className="text-3xl font-extrabold text-gray-950 tracking-tight">
                            Admin<span className="text-emerald-700">Panel</span>
                        </span>
                    </Link>

                    {/* Hamburger Menu */}
                    <button
                        className="text-gray-950 text-2xl md:hidden hover:scale-110 transition"
                        onClick={() => setOpen(!open)}
                    >
                        {open ? "✕" : "☰"}
                    </button>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8 lg:gap-12">
                        <NavLink to="/admin/dashboard" label="📊 Dashboard" />
                        <LogoutButton onClick={handleLogout} />
                    </div>
                </div>

                {/* Mobile Menu */}
                <div
                    className={`md:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-64 pb-4" : "max-h-0"
                        }`}
                >
                    <div className="flex flex-col gap-3 pt-2">
                        <MobileLink to="/admin/dashboard" label="📊 Dashboard" close={setOpen} />
                        <button
                            onClick={handleLogout}
                            className="mt-4 w-full px-4 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold transition-all duration-300 shadow-md hover:shadow-lg"
                        >
                            🚪 Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

const NavLink = ({ to, label }) => (
    <Link
        to={to}
        className="text-gray-800 font-bold hover:text-emerald-700 transition-all duration-300 text-lg border-b-2 border-transparent hover:border-emerald-700 pb-1"
    >
        {label}
    </Link>
);

const MobileLink = ({ to, label, close }) => (
    <Link
        to={to}
        className="text-gray-800 font-bold hover:text-emerald-700 transition-all text-lg py-2 px-2 rounded-lg hover:bg-emerald-50"
        onClick={() => close(false)}
    >
        {label}
    </Link>
);

const LogoutButton = ({ onClick }) => (
    <button
        onClick={onClick}
        className="px-6 py-2 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2 text-lg"
    >
        🚪 Logout
    </button>
);

export default AdminNavbar;

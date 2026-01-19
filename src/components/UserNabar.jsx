import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const UserNavbar = () => {
    const navigate = useNavigate();
    const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
    const [open, setOpen] = useState(false);

    const handleLogout = async () => {
        try {
            await axios.post(
                `${BACKEND_URL}/api/user/logout`,
                {},
                { withCredentials: true }
            );
            navigate("/");
        } catch (error) {
            alert("Logout failed");
        }
    };

    return (
        <nav className="w-full bg-gradient-to-r from-white to-blue-50 shadow-xl border-b-2 border-blue-700">
            <div className="max-w-7xl mx-auto px-4">
                {/* Top Row */}
                <div className="flex items-center justify-between py-5">
                    {/* Logo */}
                    <Link to="/user/dashboard" className="flex items-center gap-2 hover:opacity-80 transition">
                        <span className="text-4xl">📁</span>
                        <span className="text-3xl font-extrabold text-gray-950 tracking-tight">
                            Mini<span className="text-blue-700">Drive</span>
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
                        <NavLink to="/user/dashboard" label="📊 Dashboard" />
                        <NavLink to="/user/upload" label="📤 Upload" />
                        <NavLink to="/user/shared-with-me" label="👥 Shared Files" />
                        <LogoutButton onClick={handleLogout} />
                    </div>
                </div>

                {/* Mobile Menu */}
                <div
                    className={`md:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-64 pb-4" : "max-h-0"
                        }`}
                >
                    <div className="flex flex-col gap-3 pt-2">
                        <MobileLink to="/user/dashboard" label="📊 Dashboard" close={setOpen} />
                        <MobileLink to="/user/upload" label="📤 Upload" close={setOpen} />
                        <MobileLink to="/user/shared-with-me" label="👥 Shared Files" close={setOpen} />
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
        className="text-gray-800 font-bold hover:text-blue-700 transition-all duration-300 text-lg border-b-2 border-transparent hover:border-blue-700 pb-1"
    >
        {label}
    </Link>
);

const MobileLink = ({ to, label, close }) => (
    <Link
        to={to}
        className="text-gray-800 font-bold hover:text-blue-700 transition-all text-lg py-2 px-2 rounded-lg hover:bg-blue-50"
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

export default UserNavbar;

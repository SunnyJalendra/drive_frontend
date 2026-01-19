import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${BACKEND_URL}/api/admin/login`,
        { email, password },
        { withCredentials: true }
      );

      setLoading(false);
      alert(res.data.message || "Admin login successful");
      navigate("/admin/dashboard");
    } catch (error) {
      setLoading(false);
      alert(error.response?.data?.message || "Login failed");
      console.log("Admin login error:", error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-5xl">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-0">
          
          {/* Left Side - Marketing Content */}
          <div className="flex-1 text-white lg:pr-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="text-5xl">⚙️</div>
              <h1 className="text-5xl md:text-6xl font-bold">Admin Panel</h1>
            </div>
            
            <p className="text-xl md:text-2xl font-semibold mb-10">
              Manage Mini Drive
            </p>

            <p className="text-lg mb-8 opacity-90">
              Secure • Powerful • Reliable
            </p>

            {/* Features */}
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="text-3xl">📊</div>
                <div>
                  <p className="font-semibold text-lg">Complete storage analytics</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="text-3xl">👤</div>
                <div>
                  <p className="font-semibold text-lg">User management & monitoring</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="text-3xl">🔧</div>
                <div>
                  <p className="font-semibold text-lg">Advanced system controls</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="text-3xl">🛡️</div>
                <div>
                  <p className="font-semibold text-lg">Enhanced security features</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="flex-1 w-full">
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
              
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Admin Login
              </h2>
              <p className="text-gray-600 mb-8">
                Access the Mini Drive admin dashboard
              </p>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Admin Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@example.com"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 outline-none border-2 border-gray-200 focus:border-emerald-500 transition"
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 outline-none border-2 border-gray-200 focus:border-emerald-500 transition"
                  />
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  🔐 {loading ? "Signing in..." : "Sign In"}
                </button>
              </form>

              {/* Footer */}
              <p className="mt-6 text-center text-sm text-gray-600">
                Need an admin account?{" "}
                <Link to="/admin/signup" className="text-emerald-600 font-semibold hover:text-emerald-700">
                  Contact support
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;

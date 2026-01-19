import axios from "axios";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const UserSignUp = () => {

    const navigate = useNavigate();
    const [fullName, setfullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);




    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!fullName || !email || !password) {
            alert("Please fill all the fields");
            return;
        }

        if (password.length < 6) {
            alert("Password must be at least 6 characters long");
            return;
        }

        try {
            setLoading(true);
            const res = await axios.post(
                `${import.meta.env.VITE_BACKEND_URL}/api/user/signup`,
                { fullName, email, password },
                { withCredentials: true }
            );

            setLoading(false);
            alert(res.data.message || "Signup successful");
            navigate("/user/dashboard");
        } catch (error) {
            alert(error.response?.data?.message || "Signup failed");
            console.log(error.message + "sign up anshu")
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-r from-blue-600 via-purple-600 to-purple-800 flex items-center justify-center px-4 py-8">
            <div className="w-full max-w-5xl">
                <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-0">

                    {/* Left Side - Marketing Content */}
                    <div className="flex-1 text-white lg:pr-12">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="text-5xl">📁</div>
                            <h1 className="text-5xl md:text-6xl font-bold">Mini Drive</h1>
                        </div>

                        <p className="text-xl md:text-2xl font-semibold mb-10">
                            Cloud Storage Redefined
                        </p>

                        <p className="text-lg mb-8 opacity-90">
                            Secure • Fast • Reliable
                        </p>

                        {/* Features */}
                        <div className="space-y-5">
                            <div className="flex items-start gap-4">
                                <div className="text-3xl">🔒</div>
                                <div>
                                    <p className="font-semibold text-lg">End-to-end encrypted storage</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="text-3xl">⚡</div>
                                <div>
                                    <p className="font-semibold text-lg">Lightning fast uploads & downloads</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="text-3xl">👥</div>
                                <div>
                                    <p className="font-semibold text-lg">Easy file sharing & collaboration</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="text-3xl">♾️</div>
                                <div>
                                    <p className="font-semibold text-lg">Unlimited version history</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Signup Form */}
                    <div className="flex-1 w-full">
                        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">

                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                                Create Account
                            </h2>
                            <p className="text-gray-600 mb-8">
                                Start your secure cloud journey
                            </p>

                            {/* Form */}
                            <form onSubmit={handleSubmit} className="space-y-6">

                                {/* Full Name */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        value={fullName}
                                        onChange={(e) => setfullName(e.target.value)}
                                        placeholder="John Doe"
                                        required
                                        className="w-full px-4 py-3 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 outline-none border-2 border-gray-200 focus:border-purple-500 transition"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="name@example.com"
                                        required
                                        className="w-full px-4 py-3 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 outline-none border-2 border-gray-200 focus:border-purple-500 transition"
                                    />
                                </div>

                                {/* Password */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Password (min 6 characters)
                                    </label>
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        required
                                        className="w-full px-4 py-3 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 outline-none border-2 border-gray-200 focus:border-purple-500 transition"
                                    />
                                </div>

                                {/* Sign Up Button */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2"
                                >
                                    ✨ {loading ? "Creating..." : "Create Account"}
                                </button>
                            </form>

                            {/* Footer */}
                            <p className="mt-6 text-center text-sm text-gray-600">
                                Already have an account?{" "}
                                <Link to="/user/login" className="text-purple-600 font-semibold hover:text-purple-700">
                                    Sign in here
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserSignUp;

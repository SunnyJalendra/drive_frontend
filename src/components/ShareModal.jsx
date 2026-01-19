import React, { useState } from "react";
import axios from "axios";

const ShareModal = ({ file, onClose }) => {
  const [email, setEmail] = useState("");
  const [permission, setPermission] = useState("view");
  const [loading, setLoading] = useState(false);

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  const handleShare = async () => {
    if (!email) {
      alert("Please enter user email");
      return;
    }

    try {
      setLoading(true);
      await axios.post(
        `${BACKEND_URL}/api/files/share/${file._id}`,
        { email, permission },
        { withCredentials: true }
      );
      alert("✅ File shared successfully!");
      setEmail("");
      onClose();
    } catch (error) {
      alert(error.response?.data?.message || "Share failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md border-2 border-gray-200">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl"
        >
          ✕
        </button>

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            👥 Share File
          </h2>
          <p className="text-gray-600">
            Sharing: <span className="font-semibold">{file.fileName}</span>
          </p>
        </div>

        {/* Email Input */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            User Email
          </label>
          <input
            type="email"
            placeholder="user@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 outline-none border-2 border-gray-200 focus:border-blue-500 transition"
          />
        </div>

        {/* Permission Select */}
        <div className="mb-8">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Permission Level
          </label>
          <select
            value={permission}
            onChange={(e) => setPermission(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-gray-50 text-gray-900 outline-none border-2 border-gray-200 focus:border-blue-500 transition"
          >
            <option value="view">👁️ View Only</option>
            <option value="edit">✏️ Can Edit</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleShare}
            disabled={loading}
            className="flex-1 px-4 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl disabled:opacity-50 transition flex items-center justify-center gap-2"
          >
            {loading ? "⏳ Sharing..." : "🚀 Share"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareModal;

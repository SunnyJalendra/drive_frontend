import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminNavbar from "../components/AdminNavbar";

const AdminDashBord = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalFiles: 0,
    totalSize: 0,
    totalUsers: 0,
  });

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  // Fetch all files (admin)
  const fetchAllFiles = async () => {
    try {
      const res = await axios.get(
        `${BACKEND_URL}/api/files/all`,
        { withCredentials: true }
      );
      const allFiles = res.data.files || [];
      setFiles(allFiles);

      // Calculate stats
      const totalSize = allFiles.reduce((sum, file) => sum + (file.size || 0), 0);
      setStats({
        totalFiles: allFiles.length,
        totalSize: (totalSize / 1024 / 1024).toFixed(2), // Convert to MB
        totalUsers: new Set(allFiles.map((f) => f.owner?._id)).size,
      });
    } catch (error) {
      console.log("Error fetching admin files:", error);
    } finally {
      setLoading(false);
    }
  };

  // Delete file (admin)
  const deleteFile = async (fileId) => {
    if (!confirm("Are you sure you want to delete this file?")) return;

    try {
      await axios.delete(
        `${BACKEND_URL}/api/files/admin/${fileId}`,
        { withCredentials: true }
      );
      setFiles(files.filter((file) => file._id !== fileId));
      alert("✅ File deleted successfully!");
    } catch (error) {
      alert("Failed to delete file");
    }
  };

  useEffect(() => {
    fetchAllFiles();
  }, []);

  return (
    <>
      <AdminNavbar />
      <div className="min-h-[calc(100vh-80px)] bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 px-6 py-10">

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-3">
            📊 Admin Dashboard
          </h1>
          <p className="text-gray-600 text-lg">
            Monitor all files and user activity
          </p>
        </div>

        {/* Stats Cards */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-emerald-600 hover:shadow-xl transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 font-semibold mb-2">Total Files</p>
                  <p className="text-4xl font-bold text-emerald-600">
                    {stats.totalFiles}
                  </p>
                </div>
                <div className="text-6xl">📁</div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-teal-600 hover:shadow-xl transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 font-semibold mb-2">Total Size</p>
                  <p className="text-4xl font-bold text-teal-600">
                    {stats.totalSize} MB
                  </p>
                </div>
                <div className="text-6xl">💾</div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-cyan-600 hover:shadow-xl transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 font-semibold mb-2">Active Users</p>
                  <p className="text-4xl font-bold text-cyan-600">
                    {stats.totalUsers}
                  </p>
                </div>
                <div className="text-6xl">👥</div>
              </div>
            </div>
          </div>
        )}

        {/* All Files Section */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            📋 All Uploaded Files
          </h2>

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <div className="text-6xl mb-4">⏳</div>
                <p className="text-gray-600 font-semibold">Loading files...</p>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!loading && files.length === 0 && (
            <div className="flex items-center justify-center py-20">
              <div className="text-center max-w-md">
                <div className="text-7xl mb-6">📭</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  No files uploaded yet
                </h2>
                <p className="text-gray-600">
                  Uploaded files will appear here for management
                </p>
              </div>
            </div>
          )}

          {/* Files Grid */}
          {!loading && files.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {files.map((file) => (
                <div
                  key={file._id}
                  className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 border-2 border-gray-100"
                >
                  {/* File Preview */}
                  <div
                    onClick={() => window.open(file.fileUrl, "_blank")}
                    className="h-48 bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center overflow-hidden cursor-pointer group-hover:scale-110 transition-transform duration-300"
                  >
                    {file.fileType === "image" ? (
                      <img
                        src={file.fileUrl}
                        alt={file.fileName}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="text-6xl">📄</div>
                    )}
                  </div>

                  {/* File Info */}
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 truncate mb-2">
                      {file.fileName}
                    </h3>

                    <div className="bg-gray-50 rounded-lg p-3 mb-4 space-y-1">
                      <p className="text-xs text-gray-600">
                        <span className="font-semibold">Uploaded by:</span>
                      </p>
                      <p className="text-sm font-semibold text-emerald-600">
                        {file.owner?.email || "Unknown"}
                      </p>
                      {file.owner?.fullName && (
                        <p className="text-xs text-gray-500">
                          {file.owner.fullName}
                        </p>
                      )}
                    </div>

                    {/* File Type Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">
                        {file.fileType === "image" ? "🖼️ Image" : "📄 PDF"}
                      </span>
                    </div>

                    {/* Delete Button */}
                    <button
                      onClick={() => deleteFile(file._id)}
                      className="w-full py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-semibold transition"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AdminDashBord;

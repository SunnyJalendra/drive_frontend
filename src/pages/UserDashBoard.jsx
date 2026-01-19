import React, { useEffect, useState } from "react";
import axios from "axios";
import UserNavbar from "../components/UserNabar";
import ShareModal from "../components/ShareModal";

const UserDashBoard = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState(null);
  const [shareFile, setShareFile] = useState(null);

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  const fetchFiles = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/api/files/peruser`, {
        withCredentials: true,
      });
      setFiles(res.data.files || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteFile = async (fileId) => {
    if (!confirm("Are you sure you want to delete this file?")) return;

    try {
      await axios.delete(`${BACKEND_URL}/api/files/user/${fileId}`, {
        withCredentials: true,
      });
      setFiles(files.filter((file) => file._id !== fileId));
      alert("File deleted successfully!");
    } catch (error) {
      alert("Failed to delete file");
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  return (
    <>
      <UserNavbar />

      <div className="min-h-[calc(100vh-80px)] bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 px-6 py-10">
        
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            📁 Your Files
          </h1>
          <p className="text-gray-600 text-lg">
            Manage and share your secure cloud storage
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="text-6xl mb-4">⏳</div>
              <p className="text-gray-600 font-semibold">Loading your files...</p>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && files.length === 0 && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center max-w-md">
              <div className="text-7xl mb-6">📭</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                No files yet
              </h2>
              <p className="text-gray-600 mb-6">
                You haven't uploaded any files yet. Start by uploading your first file to get started!
              </p>
              <a
                href="/user/upload"
                className="inline-block px-8 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:shadow-lg transition"
              >
                📤 Upload First File
              </a>
            </div>
          </div>
        )}

        {/* Files Grid */}
        {!loading && files.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {files.map((file) => (
              <div
                key={file._id}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 border-2 border-gray-100 cursor-pointer"
                onClick={() => setSelectedFile(file)}
              >
                {/* File Preview */}
                <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center overflow-hidden relative">
                  {file.fileType === "image" ? (
                    <img
                      src={file.fileUrl}
                      alt={file.fileName}
                      className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <div className="text-6xl">📄</div>
                  )}
                  
                  {/* Overlay actions */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedFile(file);
                      }}
                      className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition"
                      title="View"
                    >
                      👁️
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShareFile(file);
                      }}
                      className="bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-full shadow-lg transition"
                      title="Share"
                    >
                      👥
                    </button>
                  </div>
                </div>

                {/* File Info */}
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 truncate mb-2">
                    {file.fileName}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      {file.fileType === "image" ? "🖼️ Image" : "📄 PDF"}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteFile(file._id);
                      }}
                      className="text-red-500 hover:text-red-700 font-bold transition"
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* FULL PAGE PREVIEW MODAL */}
        {selectedFile && (
          <div 
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedFile(null)}
          >
            <button
              className="absolute top-6 right-6 text-white text-4xl hover:scale-110 transition"
              onClick={() => setSelectedFile(null)}
              title="Close"
            >
              ✕
            </button>

            <div onClick={(e) => e.stopPropagation()} className="max-w-4xl w-full">
              {selectedFile.fileType === "image" ? (
                <img
                  src={selectedFile.fileUrl}
                  alt={selectedFile.fileName}
                  className="max-h-[90vh] max-w-full rounded-xl shadow-2xl"
                />
              ) : (
                <iframe
                  src={selectedFile.fileUrl}
                  title="PDF Preview"
                  className="w-full h-[90vh] rounded-xl shadow-2xl"
                />
              )}
            </div>
          </div>
        )}

        {/* SHARE MODAL */}
        {shareFile && (
          <ShareModal
            file={shareFile}
            onClose={() => setShareFile(null)}
          />
        )}
      </div>
    </>
  );
};

export default UserDashBoard;

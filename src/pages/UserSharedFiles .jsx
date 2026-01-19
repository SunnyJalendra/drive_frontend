import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import UserNavbar from "../components/UserNabar";

const UserSharedFiles = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  const fetchSharedFiles = async () => {
    try {
      const res = await axios.get(
        `${BACKEND_URL}/api/files/shared-with-me`,
        { withCredentials: true }
      );
      setFiles(res.data.files || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSharedFiles();
  }, []);

  return (
    <>
      <UserNavbar />

      <div className="min-h-[calc(100vh-80px)] bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 px-6 py-10">
        
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            👥 Shared With Me
          </h1>
          <p className="text-gray-600 text-lg">
            Files that have been shared with you by other users
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="text-6xl mb-4">⏳</div>
              <p className="text-gray-600 font-semibold">Loading shared files...</p>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && files.length === 0 && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center max-w-md">
              <div className="text-7xl mb-6">📪</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                No shared files
              </h2>
              <p className="text-gray-600">
                No one has shared files with you yet. When someone shares a file with you, it will appear here.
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
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 border-2 border-gray-100"
              >
                {/* File Preview */}
                <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center overflow-hidden">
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
                  
                  <div className="bg-blue-50 rounded-lg p-2 mb-4">
                    <p className="text-xs text-gray-600">
                      <span className="font-semibold">Shared by:</span>
                    </p>
                    <p className="text-sm font-semibold text-blue-600">
                      {file.owner?.fullName || file.owner?.email}
                    </p>
                  </div>

                  {/* Permissions Badge */}
                  <div className="mb-4 flex items-center gap-2">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-700">
                      {file.permission === "edit" ? "✏️ Can Edit" : "👁️ View Only"}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => navigate(`/user/file/view/${file._id}`)}
                      className="flex-1 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
                    >
                      👁️ View
                    </button>

                    {file.permission === "edit" && (
                      <button
                        onClick={() => navigate(`/user/file/edit/${file._id}`)}
                        className="flex-1 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition"
                      >
                        ✏️ Edit
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default UserSharedFiles;

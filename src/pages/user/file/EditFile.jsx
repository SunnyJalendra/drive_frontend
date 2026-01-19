import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import UserNavbar from "../../../components/UserNabar";

const EditFile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setUploadProgress(0);
    }
  };

  const handleReplace = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a file to replace");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      await axios.put(
        `${BACKEND_URL}/api/files/replace/${id}`,
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setUploadProgress(percentCompleted);
          },
        }
      );

      setLoading(false);
      alert("✅ File updated successfully!");
      navigate("/user/shared-with-me");
    } catch (error) {
      setLoading(false);
      alert(error.response?.data?.message || "Update failed");
    }
  };

  return (
    <>
      <UserNavbar />

      <div className="min-h-[calc(100vh-80px)] bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border-2 border-emerald-100">
            
            {/* Header */}
            <div className="text-center mb-10">
              <div className="text-6xl mb-4">✏️</div>
              <h1 className="text-4xl font-bold text-gray-900 mb-3">
                Replace File
              </h1>
              <p className="text-gray-600 text-lg">
                Upload a new version of this file
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleReplace} className="space-y-8">
              
              {/* Drag and Drop Area */}
              <div className="relative">
                <label htmlFor="file-upload-edit" className="cursor-pointer">
                  <div className="border-4 border-dashed border-emerald-400 rounded-2xl p-12 text-center hover:bg-emerald-50 transition bg-emerald-50/50">
                    <div className="text-5xl mb-4">📎</div>
                    <p className="text-gray-700 font-semibold text-lg mb-2">
                      Select a new file to replace
                    </p>
                    <p className="text-gray-500 mb-4">
                      Drag and drop or click to browse
                    </p>
                    <p className="text-sm text-gray-400">
                      Supported: Images (PNG, JPG, GIF) and PDF files
                    </p>
                  </div>
                </label>
                <input
                  id="file-upload-edit"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>

              {/* Selected File Display */}
              {file && (
                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-200 rounded-2xl p-6">
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">
                      {file.type.startsWith("image") ? "🖼️" : "📄"}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 text-lg truncate">
                        {file.name}
                      </p>
                      <p className="text-sm text-gray-600">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFile(null)}
                      className="text-red-500 hover:text-red-700 font-bold text-2xl"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              )}

              {/* Upload Progress */}
              {loading && uploadProgress > 0 && (
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <p className="font-semibold text-gray-700">
                      Uploading...
                    </p>
                    <p className="text-emerald-600 font-bold">
                      {uploadProgress}%
                    </p>
                  </div>
                  <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden border-2 border-gray-300">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Buttons */}
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="flex-1 py-3 rounded-lg border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading || !file}
                  className="flex-1 py-3 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-lg shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? "⏳ Updating..." : "🚀 Replace File"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditFile;

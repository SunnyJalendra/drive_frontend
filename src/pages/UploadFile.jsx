import React, { useState } from "react";
import axios from "axios";
import UserNavbar from "../components/UserNabar";

const UploadFile = () => {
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

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const res = await axios.post(
        `${BACKEND_URL}/api/files/upload`,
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
      alert("File uploaded successfully!");
      setFile(null);
      setUploadProgress(0);
    } catch (error) {
      setLoading(false);
      alert(error.response?.data?.message || "Upload failed");
    }
  };

  return (
    <>
      <UserNavbar />
      <div className="min-h-[calc(100vh-80px)] bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border-2 border-blue-100">
            
            {/* Header */}
            <div className="text-center mb-10">
              <div className="text-6xl mb-4">📤</div>
              <h1 className="text-4xl font-bold text-gray-900 mb-3">
                Upload File
              </h1>
              <p className="text-gray-600 text-lg">
                Share your files securely in Mini Drive
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleUpload} className="space-y-8">
              
              {/* Drag and Drop Area */}
              <div className="relative">
                <label htmlFor="file-upload" className="cursor-pointer">
                  <div className="border-4 border-dashed border-blue-400 rounded-2xl p-12 text-center hover:bg-blue-50 transition bg-blue-50/50">
                    <div className="text-5xl mb-4">📎</div>
                    <p className="text-gray-700 font-semibold text-lg mb-2">
                      Drag and drop your file here
                    </p>
                    <p className="text-gray-500 mb-4">
                      or click to select from your computer
                    </p>
                    <p className="text-sm text-gray-400">
                      Supported: Images (PNG, JPG, GIF) and PDF files
                    </p>
                  </div>
                </label>
                <input
                  id="file-upload"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>

              {/* Selected File Display */}
              {file && (
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-2xl p-6">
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
                    <p className="text-blue-600 font-bold">
                      {uploadProgress}%
                    </p>
                  </div>
                  <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden border-2 border-gray-300">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Upload Button */}
              <button
                type="submit"
                disabled={loading || !file}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? "⏳ Uploading..." : "🚀 Upload File"}
              </button>
            </form>

            {/* Tips */}
            <div className="mt-10 pt-8 border-t-2 border-gray-200">
              <p className="text-sm font-semibold text-gray-700 mb-4">💡 Tips:</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ All files are encrypted for your privacy</li>
                <li>✓ Maximum file size: 500 MB</li>
                <li>✓ You can share files with other users</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UploadFile;

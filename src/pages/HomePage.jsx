import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white border-b-4 border-blue-600 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-4xl">📁</span>
            <span className="text-3xl font-bold text-gray-900">
              Mini<span className="text-blue-600">Drive</span>
            </span>
          </div>
          <div className="hidden md:flex gap-4">
            <button
              onClick={() => navigate("/user/login")}
              className="px-6 py-2 rounded-lg text-gray-700 hover:text-blue-600 font-semibold transition"
            >
              User Login
            </button>
            <button
              onClick={() => navigate("/admin/login")}
              className="px-6 py-2 rounded-lg text-gray-700 hover:text-emerald-600 font-semibold transition"
            >
              Admin Login
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left - Hero Content */}
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Secure Cloud Storage<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Made Simple
              </span>
            </h1>
            
            <p className="text-xl text-gray-700 mb-8">
              Experience the future of file sharing with Mini Drive. Encrypt, store, and share your files with complete peace of mind.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button
                onClick={() => navigate("/user/login")}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold text-lg shadow-lg hover:shadow-xl hover:scale-[1.05] transition-all duration-300 flex items-center justify-center gap-2"
              >
                👤 Continue as User
              </button>
              <button
                onClick={() => navigate("/admin/login")}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-lg shadow-lg hover:shadow-xl hover:scale-[1.05] transition-all duration-300 flex items-center justify-center gap-2"
              >
                ⚙️ Admin Access
              </button>
            </div>

            {/* Features List */}
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <span className="text-2xl">🔒</span>
                <div>
                  <p className="font-bold text-gray-900">End-to-End Encrypted</p>
                  <p className="text-gray-600">Your files are protected with military-grade encryption</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-2xl">⚡</span>
                <div>
                  <p className="font-bold text-gray-900">Lightning Fast</p>
                  <p className="text-gray-600">Upload and download at incredible speeds</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-2xl">👥</span>
                <div>
                  <p className="font-bold text-gray-900">Easy Sharing</p>
                  <p className="text-gray-600">Share files securely with anyone, anywhere</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Visual */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative">
              {/* Background gradient circle */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-600 rounded-3xl blur-3xl opacity-20"></div>
              
              {/* Card container */}
              <div className="relative bg-white rounded-3xl shadow-2xl p-12 border-4 border-blue-100">
                <div className="space-y-8">
                  {/* File items */}
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-blue-200 hover:shadow-lg transition">
                    <div className="flex items-center gap-4">
                      <span className="text-4xl">🖼️</span>
                      <div>
                        <p className="font-bold text-gray-900">vacation.jpg</p>
                        <p className="text-sm text-gray-600">2.4 MB • Encrypted</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200 hover:shadow-lg transition">
                    <div className="flex items-center gap-4">
                      <span className="text-4xl">📄</span>
                      <div>
                        <p className="font-bold text-gray-900">document.pdf</p>
                        <p className="text-sm text-gray-600">1.8 MB • Encrypted</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-6 border-2 border-emerald-200 hover:shadow-lg transition">
                    <div className="flex items-center gap-4">
                      <span className="text-4xl">🎵</span>
                      <div>
                        <p className="font-bold text-gray-900">song.mp3</p>
                        <p className="text-sm text-gray-600">5.2 MB • Encrypted</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating badge */}
                <div className="absolute -top-6 -right-6 bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-full p-6 shadow-xl">
                  <p className="text-sm font-bold">🚀</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-blue-600 text-center">
            <p className="text-4xl font-bold text-blue-600 mb-2">10M+</p>
            <p className="text-gray-700 font-semibold">Files Stored</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-purple-600 text-center">
            <p className="text-4xl font-bold text-purple-600 mb-2">500K+</p>
            <p className="text-gray-700 font-semibold">Active Users</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-emerald-600 text-center">
            <p className="text-4xl font-bold text-emerald-600 mb-2">99.9%</p>
            <p className="text-gray-700 font-semibold">Uptime</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 text-white mt-20 py-8 text-center">
        <p className="text-gray-400">
          © {new Date().getFullYear()} Mini Drive • Secure Cloud Storage • All rights reserved
        </p>
      </div>
    </div>
  );
};

export default HomePage;

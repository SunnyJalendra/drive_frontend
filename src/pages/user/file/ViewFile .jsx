import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import UserNavbar from "../../../components/UserNabar";

const ViewFile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(true);

    const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

    useEffect(() => {
        const fetchFile = async () => {
            try {
                const res = await axios.get(
                    `${BACKEND_URL}/api/files/view/${id}`,
                    { withCredentials: true }
                );
                setFile(res.data);
            } catch (error) {
                console.error("Error fetching file:", error);
                alert("Failed to load file");
                navigate("/user/shared-with-me");
            } finally {
                setLoading(false);
            }
        };
        fetchFile();
    }, [id]);

    if (loading) {
        return (
            <>
                <UserNavbar />
                <div className="min-h-[calc(100vh-80px)] bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
                    <div className="text-center">
                        <div className="text-6xl mb-4">⏳</div>
                        <p className="text-gray-600 font-semibold">Loading file...</p>
                    </div>
                </div>
            </>
        );
    }

    if (!file) {
        return (
            <>
                <UserNavbar />
                <div className="min-h-[calc(100vh-80px)] bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
                    <div className="text-center">
                        <div className="text-6xl mb-4">❌</div>
                        <p className="text-gray-600 font-semibold">File not found</p>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <UserNavbar />

            <div className="min-h-[calc(100vh-80px)] bg-gradient-to-br from-gray-900 to-black flex flex-col">

                {/* Header */}
                <div className="bg-white shadow-lg border-b-4 border-blue-600 px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm">Viewing File</p>
                            <h1 className="text-3xl font-bold text-gray-900">
                                {file.fileName}
                            </h1>
                        </div>
                        <button
                            onClick={() => navigate("/user/shared-with-me")}
                            className="px-6 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-900 font-semibold transition"
                        >
                            ← Back
                        </button>
                    </div>
                </div>

                {/* File Preview */}
                <div className="flex-1 flex items-center justify-center p-4">
                    {file.fileType === "image" ? (
                        <img
                            src={file.fileUrl}
                            alt={file.fileName}
                            className="max-h-[90vh] max-w-[90vw] rounded-lg shadow-2xl"
                        />
                    ) : (
                        <iframe
                            src={file.fileUrl}
                            className="w-full h-full rounded-lg shadow-2xl"
                            title="PDF Viewer"
                        />
                    )}
                </div>
            </div>
        </>
    );
};

export default ViewFile;

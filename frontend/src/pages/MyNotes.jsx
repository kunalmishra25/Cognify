import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import API_BASE_URL from '../config';

const MyNotes = () => {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [noteToDelete, setNoteToDelete] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [search, setSearch] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const getNotes = async () => {
            try {
                const response = await axios.get(`${API_BASE_URL}/summary`, {
                    withCredentials: true
                });

                const data = response.data.data;
                setNotes(data || []);

            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };

        getNotes();
    }, []);

    const handleDelete = async () => {
        if (!noteToDelete) return;

        setIsDeleting(true);

        try {
            await axios.delete(`${API_BASE_URL}/summary/${noteToDelete._id}`, {
                withCredentials: true
            });

            setNotes(prevNotes =>
                prevNotes.filter(n => n._id !== noteToDelete._id)
            );

            setNoteToDelete(null);

        } catch (error) {
            console.error("Error deleting note:", error);
        } finally {
            setIsDeleting(false);
        }
    };

    // Search notes by file name
    const filteredNotes = notes.filter((note) =>
        note.fileName?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="h-full min-h-screen w-full bg-transparent flex flex-col pt-4 sm:pt-6 md:pt-20 pb-8 md:pb-20">

            <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 flex-1 flex flex-col animate-fade-up">

                {/* Header Section */}
                <div className="mb-5 sm:mb-8 md:mb-12 text-left">

                    <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-800 to-gray-600 tracking-tight pb-1">
                        My Notes
                    </h1>

                    <p className="text-[13px] sm:text-[16px] text-gray-500 mt-1.5 sm:mt-2 font-medium">
                        Access and review all your AI-generated summaries and study guides.
                    </p>

                    {/* Search Bar */}
                    <div className="relative mt-4 sm:mt-6 max-w-xl">

                        <svg
                            className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 sm:w-5 sm:h-5 text-gray-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="m21 21-4.35-4.35m2.35-5.65a8 8 0 1 1-16 0 8 8 0 0116 0z"
                            />
                        </svg>

                        <input
                            type="text"
                            placeholder="Search your notes..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 sm:pl-12 pr-10 py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl bg-white/75 backdrop-blur-xl border border-gray-200/70 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#6B82F6]/30 focus:border-[#6B82F6]/40 text-sm text-gray-700 placeholder-gray-400"
                        />

                        {search && (
                            <button
                                type="button"
                                onClick={() => setSearch('')}
                                aria-label="Clear search"
                                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        )}

                    </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 flex flex-col">

                    {loading ? (

                        <div className="flex justify-center items-center py-20 flex-1">
                            <svg
                                className="animate-spin h-8 w-8 text-[#6B82F6]"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                ></circle>

                                <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                ></path>
                            </svg>
                        </div>

                    ) : notes.length === 0 ? (

                        /* No Notes */
                        <div className="text-center bg-white/75 backdrop-blur-xl p-6 sm:p-14 rounded-3xl sm:rounded-[2.5rem] border border-gray-200/70 w-full max-w-lg mx-auto shadow-[0_8px_30px_rgb(0,0,0,0.04)] mt-4 sm:mt-10">

                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-full shadow-inner flex items-center justify-center mx-auto mb-4 sm:mb-6 border border-white">

                                <svg
                                    className="w-8 h-8 sm:w-10 sm:h-10 text-indigo-400"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={1.5}
                                        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                                    />
                                </svg>

                            </div>

                            <h3 className="text-lg sm:text-2xl font-bold text-gray-800 mb-2 sm:mb-3 tracking-tight">
                                No Saved Notes
                            </h3>

                            <p className="text-gray-500 mb-6 sm:mb-8 text-[13px] sm:text-[16px] leading-relaxed px-2 sm:px-4">
                                You haven't uploaded any documents yet. Let's upload a PDF to generate your first study guide.
                            </p>

                            <button
                                onClick={() => navigate('/upload')}
                                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-7 sm:px-8 py-3 sm:py-3.5 rounded-2xl font-semibold transition-all duration-300 shadow-[0_8px_20px_rgba(99,102,241,0.3)] hover:shadow-[0_8px_25px_rgba(99,102,241,0.45)] active:scale-[0.98] text-[14px] sm:text-[15px] cursor-pointer"
                            >
                                Upload Document
                            </button>

                        </div>

                    ) : filteredNotes.length === 0 ? (

                        /* No Search Results */
                        <div className="text-center py-16">

                            <h3 className="text-xl font-bold text-gray-700">
                                No notes found
                            </h3>

                            <p className="text-gray-500 mt-2">
                                Try searching with a different name.
                            </p>

                        </div>

                    ) : (

                        /* Notes Grid */
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">

                            {filteredNotes.map((note) => (

                                <div
                                    key={note._id}
                                    className="group flex flex-col justify-between min-w-0 p-4 sm:p-6 rounded-2xl bg-white/75 backdrop-blur-xl border border-gray-200/70 hover:bg-white hover:border-[#6B82F6]/30 shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(107,130,246,0.07)] transition-all duration-300 relative"
                                >

                                    <div className="min-w-0">

                                        {/* Card Header Info */}
                                        <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">

                                            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">

                                                <svg
                                                    className="w-5 h-5"
                                                    fill="currentColor"
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>

                                            </div>

                                            <div className="flex items-center gap-2">

                                                <span className="text-[11px] font-bold text-[#6B82F6] bg-indigo-50/60 px-2.5 py-1 rounded-full uppercase tracking-wider">
                                                    Study Guide
                                                </span>

                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setNoteToDelete(note);
                                                    }}
                                                    className="p-1.5 rounded-xl text-gray-400 hover:text-red-500 hover:bg-red-50/80 transition-all duration-200"
                                                    title="Delete Note"
                                                >

                                                    <svg
                                                        className="w-4 h-4"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        stroke="currentColor"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth={2}
                                                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                        />
                                                    </svg>

                                                </button>

                                            </div>

                                        </div>

                                        {/* File Name */}
                                        <h3 className="text-[15px] sm:text-[16px] font-bold text-gray-800 group-hover:text-[#6B82F6] transition-colors line-clamp-2 leading-snug mb-1.5 sm:mb-2 break-words [overflow-wrap:anywhere]">
                                            {note.fileName}
                                        </h3>

                                        {/* Brief Preview */}
                                        <p className="text-[13px] text-gray-500 line-clamp-2 sm:line-clamp-3 leading-relaxed mb-3 sm:mb-4 break-words [overflow-wrap:anywhere]">
                                            {note.summary
                                                ? note.summary.replace(/[#*`_-]/g, '')
                                                : "Click to view your AI study notes."
                                            }
                                        </p>

                                    </div>

                                    {/* Card Footer */}
                                    <div className="flex items-center justify-between gap-2 pt-3 sm:pt-4 border-t border-gray-100/50 text-[12px] text-gray-400 font-medium">

                                        <span className="flex items-center gap-1.5">

                                            <svg
                                                className="w-3.5 h-3.5 text-gray-400"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                />
                                            </svg>

                                            Saved Note

                                        </span>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                navigate(`/study-options/${note._id}`, {
                                                    state: { note }
                                                });
                                            }}
                                            className="flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-[12px] font-semibold px-3.5 py-1.5 rounded-xl shadow-[0_4px_12px_rgba(99,102,241,0.25)] hover:shadow-[0_4px_16px_rgba(99,102,241,0.4)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] transition-all duration-200 cursor-pointer"
                                        >
                                            Study Now

                                            <svg
                                                className="w-3 h-3"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2.5}
                                                    d="M9 5l7 7-7 7"
                                                />
                                            </svg>

                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>
                    )}

                </div>
            </div>

            {/* Confirmation Modal */}
            {noteToDelete && (

                <div
                    className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
                    onClick={() => !isDeleting && setNoteToDelete(null)}
                >

                    <div
                        className="bg-white/95 backdrop-blur-xl border border-gray-200/75 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl flex flex-col items-center text-center relative overflow-hidden animate-scale-in"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="w-14 h-14 bg-red-50 border border-red-100 rounded-2xl flex items-center justify-center mb-4 text-red-500 shadow-sm">

                            <svg
                                className="w-7 h-7"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                />
                            </svg>

                        </div>

                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                            Delete Note?
                        </h3>

                        <p className="text-[14px] text-gray-500 mb-6 leading-relaxed">
                            Are you sure you want to delete{" "}
                            <span className="font-semibold text-gray-700">
                                "{noteToDelete.fileName}"
                            </span>
                            ? This action cannot be undone.
                        </p>

                        <div className="flex items-center gap-3 w-full">

                            <button
                                onClick={() => setNoteToDelete(null)}
                                disabled={isDeleting}
                                className="flex-1 px-4 py-2.5 rounded-xl text-gray-600 font-semibold bg-gray-100 hover:bg-gray-200 transition-all text-sm disabled:opacity-50 cursor-pointer"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleDelete}
                                disabled={isDeleting}
                                className="flex-1 px-4 py-2.5 rounded-xl text-white font-semibold bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/25 transition-all text-sm flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                            >

                                {isDeleting ? (
                                    <>
                                        <svg
                                            className="animate-spin h-4 w-4 text-white"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <circle
                                                className="opacity-25"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                            ></circle>

                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                            ></path>
                                        </svg>

                                        Deleting...
                                    </>
                                ) : (
                                    "Delete Note"
                                )}

                            </button>

                        </div>

                    </div>

                </div>
            )}

        </div>
    );
};

export default MyNotes;
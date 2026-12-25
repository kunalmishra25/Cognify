import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../config";

const getCleanPreview = (summary) => {
    if (!summary) return "Start a conversation about this study note.";
    const cleaned = summary
        .replace(/[#*`_\->[\]()!]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    return cleaned || "Start a conversation about this study note.";
};

const AIAssistant = () => {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    const navigate = useNavigate();

    const fetchNotes = useCallback(async () => {
        setLoading(true);
        setError("");
        try {
            const response = await axios.get(`${API_BASE_URL}/summary`, {
                withCredentials: true,
            });
            setNotes(response.data.data || []);
        } catch (err) {
            console.error("Error fetching notes:", err);
            setError("Unable to load your saved notes. Please check your connection and try again.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchNotes();
    }, [fetchNotes]);

    const filteredNotes = notes.filter((note) =>
        note.fileName?.toLowerCase().includes(search.trim().toLowerCase())
    );

    const openAssistant = (note) => {
        navigate(`/study-chat/${note._id}`, {
            state: { note },
        });
    };

    return (
        <div className="h-full min-h-screen w-full bg-transparent flex flex-col pt-4 sm:pt-6 md:pt-20 pb-8 md:pb-20">
            <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 flex-1 flex flex-col animate-fade-up">

                {/* Header Section */}
                <div className="mb-5 sm:mb-8 md:mb-10 text-left">
                    <div>
                        <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-800 to-gray-600 tracking-tight pb-1">
                            AI Assistant
                        </h1>
                        <p className="text-[13px] sm:text-[16px] text-gray-500 mt-1.5 sm:mt-2 font-medium max-w-2xl">
                            Select a saved note to ask questions, clarify tough concepts, and revise with Cognify AI.
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className="relative mt-4 sm:mt-6 max-w-xl">
                        <svg
                            className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 sm:w-5 sm:h-5 text-gray-400 pointer-events-none"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            aria-hidden="true"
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
                            placeholder="Search your notes by filename..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            aria-label="Search your notes"
                            className="w-full pl-10 sm:pl-12 pr-10 py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl bg-white/75 backdrop-blur-xl border border-gray-200/70 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#6B82F6]/30 focus:border-[#6B82F6]/40 text-sm text-gray-700 placeholder-gray-400 transition-all"
                        />

                        {search && (
                            <button
                                type="button"
                                onClick={() => setSearch("")}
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

                {/* Main Content */}
                <div className="flex-1 flex flex-col">
                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" aria-label="Loading notes">
                            {[...Array(6)].map((_, idx) => (
                                <div
                                    key={idx}
                                    className="flex flex-col justify-between p-6 rounded-2xl bg-white/75 border border-gray-200/70 shadow-[0_8px_30px_rgb(0,0,0,0.03)] animate-pulse"
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="w-10 h-10 rounded-xl bg-indigo-100/70" />
                                            <div className="w-24 h-6 rounded-full bg-gray-100" />
                                        </div>
                                        <div className="h-5 w-3/4 rounded-lg bg-gray-200/80 mb-3" />
                                        <div className="space-y-2 mb-5">
                                            <div className="h-3.5 w-full rounded bg-gray-100" />
                                            <div className="h-3.5 w-5/6 rounded bg-gray-100" />
                                            <div className="h-3.5 w-2/3 rounded bg-gray-100" />
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                        <div className="h-3.5 w-20 rounded bg-gray-100" />
                                        <div className="h-7 w-24 rounded-xl bg-indigo-100/70" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : error ? (
                        <div className="text-center bg-white/75 backdrop-blur-xl p-8 sm:p-12 rounded-[2rem] border border-red-200/70 w-full max-w-lg mx-auto shadow-[0_8px_30px_rgb(0,0,0,0.04)] mt-6">
                            <div className="w-16 h-16 bg-red-50 border border-red-100 rounded-2xl flex items-center justify-center mx-auto mb-5 text-red-500">
                                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                            </div>
                            <h2 className="text-xl font-bold text-gray-800 mb-2">
                                Something went wrong
                            </h2>
                            <p className="text-sm sm:text-[15px] text-gray-500 mb-6 leading-relaxed">
                                {error}
                            </p>
                            <button
                                type="button"
                                onClick={fetchNotes}
                                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#6B82F6] to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-6 py-3 rounded-xl font-semibold text-sm shadow-[0_6px_18px_rgba(99,102,241,0.28)] transition-all cursor-pointer active:scale-[0.98]"
                            >
                                Try Again
                            </button>
                        </div>
                    ) : notes.length === 0 ? (
                        <div className="text-center bg-white/75 backdrop-blur-xl p-8 sm:p-14 rounded-[2rem] sm:rounded-[2.5rem] border border-gray-200/70 w-full max-w-lg mx-auto shadow-[0_8px_30px_rgb(0,0,0,0.04)] mt-8">
                            <div className="w-20 h-20 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-full shadow-inner flex items-center justify-center mx-auto mb-6 border border-white text-[#6B82F6]">
                                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3zM19 14l1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1L19 14z" />
                                </svg>
                            </div>
                            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 tracking-tight">
                                No saved notes yet
                            </h2>
                            <p className="text-gray-500 mb-8 text-[14px] sm:text-[15px] leading-relaxed px-2">
                                Upload a PDF or study document first to start chatting with your AI study assistant.
                            </p>
                            <button
                                type="button"
                                onClick={() => navigate("/upload")}
                                className="w-full sm:w-auto bg-gradient-to-r from-[#6B82F6] to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-8 py-3.5 rounded-2xl font-semibold transition-all duration-200 shadow-[0_8px_20px_rgba(99,102,241,0.3)] hover:shadow-[0_8px_25px_rgba(99,102,241,0.42)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] text-[15px] cursor-pointer"
                            >
                                Upload Document
                            </button>
                        </div>
                    ) : filteredNotes.length === 0 ? (
                        <div className="text-center bg-white/70 backdrop-blur-xl p-8 sm:p-12 rounded-3xl border border-gray-200/70 w-full max-w-md mx-auto shadow-[0_8px_30px_rgb(0,0,0,0.03)] mt-6">
                            <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-[#6B82F6]">
                                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="m21 21-4.35-4.35m2.35-5.65a8 8 0 1 1-16 0 8 8 0 0116 0z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-bold text-gray-800">
                                No matching notes
                            </h3>
                            <p className="text-sm text-gray-500 mt-1.5 mb-5 break-words [overflow-wrap:anywhere]">
                                No saved notes matched "{search.trim()}".
                            </p>
                            <button
                                type="button"
                                onClick={() => setSearch("")}
                                className="px-5 py-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-[#6B82F6] text-sm font-semibold transition-colors cursor-pointer"
                            >
                                Clear search
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
                            {filteredNotes.map((note) => (
                                <div
                                    key={note._id}
                                    className="group flex flex-col justify-between min-w-0 p-4 sm:p-6 rounded-2xl bg-white/75 backdrop-blur-xl border border-gray-200/70 hover:bg-white hover:border-[#6B82F6]/35 shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(107,130,246,0.08)] transition-all duration-200"
                                >
                                    <div className="min-w-0">
                                        {/* Card Header */}
                                        <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
                                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-50/90 border border-indigo-100 text-[#6B82F6] group-hover:bg-gradient-to-br group-hover:from-[#6B82F6] group-hover:to-indigo-600 group-hover:text-white group-hover:border-transparent flex items-center justify-center shrink-0 transition-all duration-200">
                                                <svg className="w-4.5 h-4.5 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3zM19 14l1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1L19 14z" />
                                                </svg>
                                            </div>

                                            <span className="text-[11px] font-bold text-[#6B82F6] bg-indigo-50/70 border border-indigo-100/80 px-2.5 py-1 rounded-full uppercase tracking-wider shrink-0">
                                                AI Assistant
                                            </span>
                                        </div>

                                        {/* Note Filename */}
                                        <h3
                                            title={note.fileName}
                                            className="text-[15px] sm:text-[16px] font-bold text-gray-800 group-hover:text-[#6B82F6] transition-colors line-clamp-2 leading-snug mb-1.5 sm:mb-2 break-words [overflow-wrap:anywhere]"
                                        >
                                            {note.fileName || "Untitled Note"}
                                        </h3>

                                        {/* Summary Preview */}
                                        <p className="text-[13px] text-gray-500 line-clamp-2 sm:line-clamp-3 leading-relaxed mb-3 sm:mb-5 break-words [overflow-wrap:anywhere]">
                                            {getCleanPreview(note.summary)}
                                        </p>
                                    </div>

                                    {/* Card Footer */}
                                    <div className="flex items-center justify-between gap-2 pt-3 sm:pt-4 border-t border-gray-100/80 text-[12px] text-gray-400 font-medium">
                                        <span className="flex items-center gap-1.5 min-w-0 truncate">
                                            <svg className="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                            </svg>
                                            <span className="truncate">Study Chat</span>
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() => openAssistant(note)}
                                            className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#6B82F6] to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-[12px] font-semibold px-3.5 py-1.5 rounded-xl shadow-[0_4px_12px_rgba(99,102,241,0.22)] hover:shadow-[0_4px_16px_rgba(99,102,241,0.38)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] transition-all duration-200 shrink-0 cursor-pointer"
                                        >
                                            <span>Open Chat</span>
                                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AIAssistant;

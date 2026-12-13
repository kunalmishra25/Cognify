import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../config";

const AIAssistant = () => {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        const getNotes = async () => {
            try {
                const response = await axios.get(`${API_BASE_URL}/summary`, {
                    withCredentials: true,
                });

                setNotes(response.data.data || []);
            } catch (error) {
                console.error('Error fetching notes:', error);

            } finally {
                setLoading(false);
            }
        }
        getNotes();
    }, [])

    const filteredNotes = notes.filter(note =>
        note.fileName?.toLowerCase().includes(search.toLowerCase())
    );

    const openAssistant = (id) => {
        navigate(`/study-chat/${id}`);
    }

    return (
        <div className="min-h-screen w-full px-4 sm:px-8 pt-10 md:pt-16 pb-20">

            <div className="max-w-6xl mx-auto">

                <div className="mb-10">
                    <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900">
                        AI Assistant
                    </h1>

                    <p className="text-gray-500 mt-3">
                        Select a saved note and continue learning with your AI assistant.
                    </p>
                </div>

                <input
                    type="text"
                    placeholder="Search your notes..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full max-w-xl px-5 py-3.5 rounded-2xl bg-white border border-gray-200 shadow-sm outline-none focus:ring-2 focus:ring-indigo-300 mb-8"
                />

                {loading ? (
                    <p className="text-center py-20 text-gray-500">
                        Loading your notes...
                    </p>
                ) : notes.length === 0 ? (
                    <div className="text-center py-20">
                        <h2 className="text-xl font-bold text-gray-800">
                            No saved notes yet
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Upload a document to start using AI Assistant.
                        </p>
                        <button
                            onClick={() => navigate('/upload')}
                            className="mt-5 px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold"
                        >
                            Upload Document
                        </button>
                    </div>
                ) : filteredNotes.length === 0 ? (
                    <p className="text-center py-16 text-gray-500">
                        No notes found.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {filteredNotes.map(note => (
                            <div
                                key={note._id}
                                onClick={() => openAssistant(note._id)}
                                className="group cursor-pointer bg-white/80 border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-indigo-300 transition-all duration-300"
                            >
                                <div className="flex items-center justify-between mb-5">
                                    <div className="w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                                        <span className="text-xl">✦</span>
                                    </div>

                                    <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full">
                                        AI ASSISTANT
                                    </span>
                                </div>

                                <h3 className="font-bold text-gray-800 text-lg mb-3 group-hover:text-indigo-600 transition-colors">
                                    {note.fileName}
                                </h3>

                                <p className="text-sm text-gray-500 line-clamp-3">
                                    {note.summary
                                        ? note.summary.replace(/[#*`_-]/g, '')
                                        : 'Start a conversation about this study note.'}
                                </p>

                                <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
                                    <span className="text-xs text-gray-400">
                                        Ask questions about this note
                                    </span>

                                    <span className="text-indigo-600 font-semibold text-sm group-hover:translate-x-1 transition-transform">
                                        Open Chat →
                                    </span>
                                </div>
                            </div>
                        ))}

                    </div>
                )}

            </div>
        </div>
    );
};
export default AIAssistant;
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../config';

const FlashcardDecks = () => {
    const navigate = useNavigate();

    const [decks, setDecks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getDecks = async () => {
            try {
                const response = await axios.get(
                    `${API_BASE_URL}/flashcards`,
                    {
                        withCredentials: true
                    }
                );
                console.log("Flashcard decks:", response.data);
                setDecks(response.data.data || []);
            } catch (error) {
                console.error("Error fetching flashcards", error);
            } finally {
                setLoading(false);
            }
        };
        getDecks();
    }, []);

    return (
        <div className="h-full min-h-screen w-full bg-transparent flex flex-col pt-4 sm:pt-6 md:pt-20 pb-8 md:pb-20">
            <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 flex-1 flex flex-col animate-fade-up">

                {/* Header Section */}
                <div className="mb-5 sm:mb-8 md:mb-12 text-left">
                    <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-800 to-gray-600 tracking-tight pb-1">
                        Flashcard Decks
                    </h1>
                    <p className="text-[13px] sm:text-[16px] text-gray-500 mt-1.5 sm:mt-2 font-medium">
                        Choose a deck and start studying with interactive AI flashcards.
                    </p>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 flex flex-col">
                    {loading ? (
                        <div className="flex justify-center items-center py-20 flex-1">
                            <svg className="animate-spin h-8 w-8 text-[#6B82F6]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        </div>
                    ) : decks.length === 0 ? (
                        <div className="text-center bg-white/75 backdrop-blur-xl p-6 sm:p-14 rounded-3xl sm:rounded-[2.5rem] border border-gray-200/70 w-full max-w-lg mx-auto shadow-[0_8px_30px_rgb(0,0,0,0.04)] mt-4 sm:mt-10">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-full shadow-inner flex items-center justify-center mx-auto mb-4 sm:mb-6 border border-white">
                                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                            </div>
                            <h3 className="text-lg sm:text-2xl font-bold text-gray-800 mb-2 sm:mb-3 tracking-tight">No Flashcard Decks</h3>
                            <p className="text-gray-500 mb-6 sm:mb-8 text-[13px] sm:text-[16px] leading-relaxed px-2 sm:px-4">
                                You haven't generated any flashcards yet. Select a note from My Notes to generate flashcards.
                            </p>
                            <button
                                onClick={() => navigate('/mynotes')}
                                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-7 sm:px-8 py-3 sm:py-3.5 rounded-2xl font-semibold transition-all duration-300 shadow-[0_8px_20px_rgba(99,102,241,0.3)] hover:shadow-[0_8px_25px_rgba(99,102,241,0.45)] active:scale-[0.98] text-[14px] sm:text-[15px] cursor-pointer"
                            >
                                Go to My Notes
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
                            {decks.map((deck) => (
                                <div
                                    key={deck._id}
                                    className="group flex flex-col justify-between min-w-0 p-4 sm:p-6 rounded-2xl bg-white/75 backdrop-blur-xl border border-gray-200/70 hover:bg-white hover:border-[#6B82F6]/30 shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(107,130,246,0.07)] transition-all duration-300"
                                >
                                    <div className="min-w-0">
                                        {/* Card Header Info */}
                                        <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
                                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-50 text-purple-500 flex items-center justify-center shrink-0">
                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                                </svg>
                                            </div>
                                            <span className="text-[11px] font-bold text-[#6B82F6] bg-indigo-50/60 px-2.5 py-1 rounded-full uppercase tracking-wider shrink-0">
                                                {deck.flashcards?.length || 0} Cards
                                            </span>
                                        </div>

                                        {/* File Name */}
                                        <h3 className="text-[15px] sm:text-[16px] font-bold text-gray-800 group-hover:text-[#6B82F6] transition-colors line-clamp-2 leading-snug mb-1.5 sm:mb-2 break-words [overflow-wrap:anywhere]">
                                            {deck.fileName}
                                        </h3>

                                        {/* Preview of first flashcard question */}
                                        <p className="text-[13px] text-gray-500 line-clamp-2 sm:line-clamp-3 leading-relaxed mb-3 sm:mb-4 break-words [overflow-wrap:anywhere]">
                                            {deck.flashcards && deck.flashcards.length > 0
                                                ? `Q: ${deck.flashcards[0].question}`
                                                : "Click to view and study these flashcards."}
                                        </p>
                                    </div>

                                    {/* Card Footer Info */}
                                    <div className="flex items-center justify-between gap-2 pt-3 sm:pt-4 border-t border-gray-100/50 text-[12px] text-gray-400 font-medium">
                                        <span className="flex items-center gap-1.5 min-w-0 truncate">
                                            <svg className="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            <span className="truncate">
                                                {deck.createdAt
                                                    ? new Date(deck.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                                                    : "Flashcard Deck"}
                                            </span>
                                        </span>
                                        <button
                                            onClick={() => navigate(`/flashcards/${deck._id}`)}
                                            className="flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-[12px] font-semibold px-3.5 py-2 sm:py-1.5 rounded-xl shadow-[0_4px_12px_rgba(99,102,241,0.25)] hover:shadow-[0_4px_16px_rgba(99,102,241,0.4)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] transition-all duration-200 cursor-pointer shrink-0"
                                        >
                                            Study Deck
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

export default FlashcardDecks;
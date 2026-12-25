import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API_BASE_URL from '../config';

const Dashboard = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        documents: 0,
        flashcards: 0,
        quizzes: 0,
        recentuploads: [],
        recentQuizzes: [],
    });

    useEffect(() => {
        const getStats = async () => {
            try {
                const response = await axios.get(`${API_BASE_URL}/dashboard/stats`,
                    {
                        withCredentials: true,
                    }
                );
                setStats(response.data.data);

            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        }
        getStats()
    }, [])




    return (
        <div className="h-full min-h-screen w-full bg-transparent flex flex-col pt-4 sm:pt-6 md:pt-16 pb-8 md:pb-24">
            <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 flex-1 flex flex-col gap-4 sm:gap-6 md:gap-8 animate-fade-up">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
                    <div>
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-800 to-gray-600 tracking-tight pb-0.5">Dashboard</h1>
                        <p className="text-[13px] sm:text-[16px] text-gray-500 mt-0.5 sm:mt-1 font-medium">Welcome back! Here's an overview of your study progress.</p>
                    </div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-2.5 sm:gap-4 md:gap-6">
                    <div className="bg-white/75 backdrop-blur-xl border border-gray-200/70 rounded-[1.15rem] sm:rounded-[1.5rem] p-3 sm:p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col min-w-0">
                        <span className="text-gray-500 text-[10px] sm:text-sm font-semibold mb-1 uppercase tracking-normal sm:tracking-wider truncate">Documents</span>
                        {loading ? (
                            <div className="h-7 sm:h-9 w-12 bg-gray-200/70 rounded-lg animate-pulse" />
                        ) : (
                            <span className="text-xl sm:text-3xl font-black text-gray-800">{stats.documents}</span>
                        )}
                    </div>
                    <div className="bg-white/75 backdrop-blur-xl border border-gray-200/70 rounded-[1.15rem] sm:rounded-[1.5rem] p-3 sm:p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col min-w-0">
                        <span className="text-gray-500 text-[10px] sm:text-sm font-semibold mb-1 uppercase tracking-normal sm:tracking-wider truncate">Flashcards</span>
                        {loading ? (
                            <div className="h-7 sm:h-9 w-12 bg-blue-100/80 rounded-lg animate-pulse" />
                        ) : (
                            <span className="text-xl sm:text-3xl font-black text-blue-600">{stats.flashcards}</span>
                        )}
                    </div>
                    <div className="bg-white/75 backdrop-blur-xl border border-gray-200/70 rounded-[1.15rem] sm:rounded-[1.5rem] p-3 sm:p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col min-w-0">
                        <span className="text-gray-500 text-[10px] sm:text-sm font-semibold mb-1 uppercase tracking-normal sm:tracking-wider truncate">Quizzes</span>
                        {loading ? (
                            <div className="h-7 sm:h-9 w-12 bg-purple-100/80 rounded-lg animate-pulse" />
                        ) : (
                            <span className="text-xl sm:text-3xl font-black text-purple-600">{stats.quizzes}</span>
                        )}
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex flex-col gap-4 sm:gap-6 md:gap-8">

                    {/* Quick Actions */}
                    <div className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:gap-6">
                        <Link to="/upload" className="group p-3 sm:p-5 rounded-2xl sm:rounded-[1.5rem] bg-white/75 backdrop-blur-xl border border-gray-200/70 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(107,130,246,0.12)] hover:bg-white/80 transition-all duration-300 hover:-translate-y-0.5 flex flex-col sm:flex-row items-center text-center sm:text-left gap-2 sm:gap-4 min-w-0">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-md shadow-blue-500/30 group-hover:scale-105 transition-all duration-300">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="text-[12px] sm:text-[15px] font-bold text-gray-900 group-hover:text-[#6B82F6] transition-colors leading-tight">Upload<br />Material</h3>
                            </div>
                        </Link>
                        <Link to="/mynotes" className="group p-3 sm:p-5 rounded-2xl sm:rounded-[1.5rem] bg-white/75 backdrop-blur-xl border border-gray-200/70 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(168,85,247,0.12)] hover:bg-white/80 transition-all duration-300 hover:-translate-y-0.5 flex flex-col sm:flex-row items-center text-center sm:text-left gap-2 sm:gap-4 min-w-0">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl flex items-center justify-center bg-gradient-to-br from-purple-500 to-fuchsia-600 text-white shadow-md shadow-purple-500/30 group-hover:scale-105 transition-all duration-300">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="text-[12px] sm:text-[15px] font-bold text-gray-900 group-hover:text-purple-600 transition-colors leading-tight">My<br />Notes</h3>
                            </div>
                        </Link>
                        <Link to="/flashcards" className="group p-3 sm:p-5 rounded-2xl sm:rounded-[1.5rem] bg-white/75 backdrop-blur-xl border border-gray-200/70 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(236,72,153,0.12)] hover:bg-white/80 transition-all duration-300 hover:-translate-y-0.5 flex flex-col sm:flex-row items-center text-center sm:text-left gap-2 sm:gap-4 min-w-0">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl flex items-center justify-center bg-gradient-to-br from-pink-500 to-rose-500 text-white shadow-md shadow-pink-500/30 group-hover:scale-105 transition-all duration-300">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="text-[12px] sm:text-[15px] font-bold text-gray-900 group-hover:text-pink-600 transition-colors leading-tight">Flashcard<br />Decks</h3>
                            </div>
                        </Link>
                    </div>

                    {/* Recent Uploads */}
                    <div className="bg-white/75 backdrop-blur-xl border border-gray-200/70 rounded-2xl sm:rounded-[2rem] p-3.5 sm:p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col">
                        <div className="flex items-center justify-between mb-3 sm:mb-5">
                            <h3 className="text-base sm:text-xl font-bold text-gray-800">Recent Uploads</h3>
                            <Link to="/mynotes" className="text-xs sm:text-sm font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">View All</Link>
                        </div>
                        <div className="flex flex-col gap-1.5 sm:gap-3">
                            {loading ? (
                                [...Array(3)].map((_, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-2.5 sm:p-4 rounded-xl sm:rounded-2xl animate-pulse">
                                        <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gray-100 shrink-0" />
                                            <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                                                <div className="h-3.5 w-2/3 rounded bg-gray-200/80" />
                                                <div className="h-2.5 w-24 rounded bg-gray-100" />
                                            </div>
                                        </div>
                                        <div className="h-3 w-16 rounded bg-gray-100 shrink-0 ml-3" />
                                    </div>
                                ))
                            ) : stats.recentuploads.length === 0 ? (
                                <div className="text-center py-6 px-4 rounded-2xl bg-gray-50/70 border border-dashed border-gray-200">
                                    <p className="text-sm text-gray-500 font-medium">No documents uploaded yet.</p>
                                    <Link to="/upload" className="inline-block mt-2 text-xs font-semibold text-[#6B82F6] hover:underline">
                                        Upload your first study file →
                                    </Link>
                                </div>
                            ) : (
                                stats.recentuploads.map((file) => (
                                    <div
                                        key={file._id}
                                        onClick={() => navigate(`/study-options/${file._id}`, { state: { note: file } })}
                                        className="group flex items-center justify-between p-2.5 sm:p-4 rounded-xl sm:rounded-2xl hover:bg-white transition-all border border-transparent hover:border-gray-200/70 cursor-pointer"
                                    >
                                        <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">

                                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-red-50 text-red-500 flex items-center justify-center shrink-0">
                                                <svg
                                                    className="w-4 h-4 sm:w-5 sm:h-5"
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

                                            <div className="flex flex-col min-w-0 flex-1">
                                                <span className="text-[14px] sm:text-[15px] font-bold text-gray-800 group-hover:text-[#6B82F6] transition-colors truncate">
                                                    {file.fileName}
                                                </span>

                                                <span className="text-[10px] sm:text-xs text-gray-500 font-medium">
                                                    {file.fileName?.toLowerCase().endsWith('.docx') ? 'DOCX Document' : 'PDF Document'}
                                                </span>
                                            </div>

                                        </div>

                                        <div className="text-[10px] sm:text-xs text-gray-400 font-medium shrink-0 ml-2 sm:ml-4">
                                            {new Date(file.createdAt).toLocaleDateString()}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Recent Quizzes */}
                    <div className="bg-white/75 backdrop-blur-xl border border-gray-200/70 rounded-2xl sm:rounded-[2rem] p-3.5 sm:p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col">
                        <div className="flex items-center justify-between mb-3 sm:mb-5">
                            <h3 className="text-base sm:text-xl font-bold text-gray-800">Recent Quizzes</h3>
                            <Link to="/quiz-results" className="text-xs sm:text-sm font-semibold text-purple-600 hover:text-purple-500 transition-colors">View Results</Link>
                        </div>
                        <div className="flex flex-col gap-1.5 sm:gap-3">
                            {loading ? (
                                [...Array(3)].map((_, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-2.5 sm:p-4 rounded-xl sm:rounded-2xl animate-pulse">
                                        <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-purple-50 shrink-0" />
                                            <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                                                <div className="h-3.5 w-2/3 rounded bg-gray-200/80" />
                                                <div className="h-2.5 w-20 rounded bg-gray-100" />
                                            </div>
                                        </div>
                                        <div className="h-6 w-12 rounded-lg bg-purple-50 shrink-0 ml-3" />
                                    </div>
                                ))
                            ) : stats.recentQuizzes.length === 0 ? (
                                <div className="text-center py-6 px-4 rounded-2xl bg-gray-50/70 border border-dashed border-gray-200">
                                    <p className="text-sm text-gray-500 font-medium">No quizzes generated yet.</p>
                                    <Link to="/mynotes" className="inline-block mt-2 text-xs font-semibold text-purple-600 hover:underline">
                                        Open a note to take a quiz →
                                    </Link>
                                </div>
                            ) : (
                                stats.recentQuizzes.map((quiz) => (
                                    <div
                                        key={quiz._id}
                                        onClick={() => navigate(`/quiz/${quiz._id}`)}
                                        className="group flex items-center justify-between p-2.5 sm:p-4 rounded-xl sm:rounded-2xl hover:bg-white transition-all border border-transparent hover:border-gray-200/70 cursor-pointer"
                                    >
                                        <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-purple-50 text-purple-500 flex items-center justify-center shrink-0">
                                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                            </div>
                                            <div className="flex flex-col min-w-0 flex-1">
                                                <span className="text-[14px] sm:text-[15px] font-bold text-gray-800 group-hover:text-purple-600 transition-colors truncate">{quiz.fileName}</span>
                                                <span className="text-[10px] sm:text-xs text-gray-500 font-medium">
                                                    {new Date(quiz.createdAt).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="px-2.5 sm:px-3 py-1 bg-purple-50 text-purple-600 font-bold text-xs sm:text-sm rounded-lg shrink-0 ml-2 sm:ml-4">
                                            Quiz
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Dashboard;
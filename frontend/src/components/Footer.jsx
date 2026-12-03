import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import authLogo from '../assets/logo_bgremove.png';

const Footer = () => {
    const location = useLocation();
    const currentYear = new Date().getFullYear();
    const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

    const scrollToSection = (sectionId) => {
        const el = document.getElementById(sectionId);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const socialLinks = (
        <div className="flex items-center gap-1.5">
            <a
                href="https://github.com/kunalmishra25/Cognify"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-xl text-gray-400 hover:text-[#6B82F6] hover:bg-indigo-50/80 transition-all"
            >
                <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
                </svg>
            </a>

            <a
                href="https://www.linkedin.com/in/kunalmishra25/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-xl text-gray-400 hover:text-[#6B82F6] hover:bg-indigo-50/80 transition-all"
            >
                <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="4" cy="4" r="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </a>
        </div>
    );

    if (isAuthPage) {
        return (
            <footer className="w-full bg-gradient-to-r from-[#f6f8ff] via-white to-[#f6f8ff] border-t border-indigo-100/80 text-gray-500 relative z-20">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-center sm:text-left">
                        <Link to="/" onClick={scrollToTop} className="inline-flex items-center gap-2 group">
                            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#6B82F6] to-indigo-600 flex items-center justify-center shadow-sm shadow-[#6B82F6]/20 group-hover:scale-105 transition-transform">
                                <Logo src={authLogo} className="w-4 h-4" alt="Cognify" />
                            </span>
                            <span className="text-sm font-bold text-gray-800">Cognify</span>
                        </Link>
                        <span className="text-gray-300">·</span>
                        <p className="text-xs text-gray-400 font-medium">
                            © {currentYear} All rights reserved.
                        </p>
                    </div>

                    <div className="flex items-center gap-4 sm:gap-5">
                        <div className="flex items-center gap-4 text-xs sm:text-sm font-semibold">
                            <Link to="/" onClick={scrollToTop} className="text-gray-500 hover:text-[#6B82F6] transition-colors">
                                Home
                            </Link>
                            <Link
                                to="/login"
                                onClick={scrollToTop}
                                className={`transition-colors ${location.pathname === '/login' ? 'text-[#6B82F6]' : 'text-gray-500 hover:text-[#6B82F6]'}`}
                            >
                                Log In
                            </Link>
                            <Link
                                to="/signup"
                                onClick={scrollToTop}
                                className={`transition-colors ${location.pathname === '/signup' ? 'text-[#6B82F6]' : 'text-gray-500 hover:text-[#6B82F6]'}`}
                            >
                                Sign Up
                            </Link>
                        </div>
                        <span className="hidden sm:inline-block h-4 w-px bg-gray-200" />
                        <div className="hidden sm:block">{socialLinks}</div>
                    </div>
                </div>
            </footer>
        );
    }

    return (
        <footer className="w-full bg-gradient-to-b from-white/90 via-[#f6f8ff] to-[#eef2ff] text-gray-600 relative z-20">
            {/* Subtle gradient top accent line */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[#6B82F6]/30 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 sm:px-8 py-10 sm:py-12">
                {/* Top Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <div className="flex flex-wrap items-center gap-3">
                            <Link to="/" onClick={scrollToTop} className="inline-flex items-center gap-3 group w-fit">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6B82F6] to-indigo-600 flex items-center justify-center shadow-md shadow-[#6B82F6]/20 group-hover:scale-105 transition-transform duration-200">
                                    <Logo src={authLogo} className="w-5.5 h-5.5" alt="Cognify" />
                                </div>
                                <span className="text-xl font-extrabold text-gray-900 tracking-tight">
                                    Cognify
                                </span>
                            </Link>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-100 text-[#6B82F6] text-[10px] font-bold uppercase tracking-wider">
                                AI Study Companion
                            </span>
                        </div>

                        <p className="text-sm text-gray-500 mt-3 leading-relaxed font-medium max-w-md">
                            Learn smarter. Study better. Achieve more — turn your notes into summaries, flashcards, quizzes, and interactive AI study chats.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm font-semibold text-gray-500">

                        <Link to="/login" onClick={scrollToTop} className="hover:text-[#6B82F6] transition-colors">
                            Log In
                        </Link>
                        <Link
                            to="/signup"
                            onClick={scrollToTop}
                            className="px-4 py-2 rounded-full bg-[#6B82F6] hover:bg-[#5B72E2] text-white text-xs sm:text-sm font-semibold shadow-sm shadow-[#6B82F6]/25 transition-all hover:-translate-y-0.5"
                        >
                            Start for Free
                        </Link>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-indigo-100/90 my-7" />

                {/* Bottom Section */}
                <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs sm:text-sm text-gray-400 font-medium text-center sm:text-left">
                        © {currentYear} Cognify. All rights reserved.
                    </p>

                    {socialLinks}
                </div>
            </div>
        </footer>
    );
};

export default Footer;

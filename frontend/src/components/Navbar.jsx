import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { user } = useAuth();

    const isLoggedIn = !!user;
    const isLinkActive = (link) => {
        const isNoteSubPage = /^\/(?:study-options|summary)\/[^/]+\/?$/.test(location.pathname);

        return (
            (link.name === 'My Notes' && isNoteSubPage) ||
            location.pathname === link.path ||
            (link.name === 'AI Assistant' &&
                (location.pathname === '/ai-assistant' ||
                    location.pathname.startsWith('/study-chat/')))
        );
    };
    const userName = user?.fullname || 'Guest';
    const userEmail = user?.email || '';
    const userInitials = user?.fullname
        ? user.fullname.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
        : 'G';

    const navLinks = [
        { name: 'Dashboard', path: '/dashboard', icon: <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg> },
        { name: 'Upload', path: '/upload', icon: <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg> },
        { name: 'Summary', path: '/summary', icon: <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg> },
        { name: 'AI Assistant', path: '/ai-assistant', icon: <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3zM19 14l1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1L19 14z" /></svg> },
        { name: 'My Notes', path: '/mynotes', icon: <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 4h10a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V6a2 2 0 012-2zM8 6h8M8 10h8M8 14h6" /></svg> },
        { name: 'Quiz Results', path: '/quiz-results', icon: <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg> },
        { name: 'Profile', path: '/profile', icon: <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg> },

    ];

    const visibleLinks = navLinks;
    const mobileBottomLinks = navLinks.filter((link) =>
        ['Dashboard', 'Upload', 'My Notes', 'Quiz Results', 'Profile'].includes(link.name)
    );

    return (
        <>
            {/* Desktop Sidebar */}
            <nav className="fixed left-0 top-0 h-screen w-64 z-50 bg-white border-r border-gray-100 hidden md:flex flex-col shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
                {/* Header Section */}
                <div className="flex items-center h-24 px-8 shrink-0">
                    <Link to={isLoggedIn ? "/dashboard" : "/"} className="flex items-center transition-transform hover:scale-[1.02] duration-200">
                        <Logo className="h-14 w-auto max-w-[170px]" />
                    </Link>
                </div>

                {/* Navigation Links */}
                <div className="flex-1 px-4 py-6 flex flex-col gap-1.5 overflow-y-auto no-scrollbar">
                    <div className="px-4 mb-2">
                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Menu</span>
                    </div>
                    {visibleLinks.map((link) => {
                        const isActive = isLinkActive(link);
                        return (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`relative px-4 py-3.5 rounded-xl text-[14.5px] font-semibold transition-all duration-200 flex items-center gap-3 group border ${isActive
                                    ? 'bg-gradient-to-r from-[#6B82F6] to-indigo-600 text-white border-transparent shadow-md shadow-[#6B82F6]/25'
                                    : 'text-gray-500 border-transparent hover:bg-[#6B82F6]/[0.07] hover:border-[#6B82F6]/15 hover:text-[#6B82F6] hover:translate-x-1 hover:shadow-[0_4px_12px_rgba(107,130,246,0.08)]'
                                    }`}
                            >
                                <span className={`transition-transform duration-200 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-[#6B82F6] group-hover:scale-110'}`}>
                                    {link.icon}
                                </span>
                                <span className="relative z-10 flex-1 text-left">{link.name}</span>
                                {!isActive && (
                                    <svg className="w-4 h-4 text-[#6B82F6] opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                                    </svg>
                                )}
                                {isActive && (
                                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-white rounded-r-full"></span>
                                )}
                            </Link>
                        )
                    })}
                </div>

                {/* Bottom action area (User Profile) */}
                <div className="p-4 shrink-0 mb-4 border-t border-gray-100">
                    <Link to="/profile" className="flex items-center gap-3 w-full p-2.5 rounded-xl border border-transparent hover:bg-[#6B82F6]/[0.06] hover:border-[#6B82F6]/15 transition-all duration-200 group mt-2 cursor-pointer">
                        <div className="flex shrink-0 items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-[#6B82F6]/20 to-[#6B82F6]/10 text-[#6B82F6] border border-[#6B82F6]/20 group-hover:border-[#6B82F6]/40 group-hover:scale-105 group-hover:shadow-sm transition-all duration-200">
                            <span className="font-bold text-[14px]">{userInitials}</span>
                        </div>
                        <div className="flex flex-col text-left overflow-hidden">
                            <span className="text-[14px] font-bold text-gray-800 truncate max-w-[110px] group-hover:text-[#6B82F6] transition-colors">{userName}</span>
                            <span className="text-[12px] text-gray-500 truncate max-w-[110px]">{userEmail || 'Free Plan'}</span>
                        </div>
                    </Link>
                </div>
            </nav>

            <header className="fixed top-0 left-0 right-0 h-16 bg-white/85 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-4 sm:px-6 z-50 md:hidden shadow-sm">
                <Link to={isLoggedIn ? "/dashboard" : "/"} className="flex items-center transition-transform hover:scale-[1.02] duration-200">
                    <Logo className="h-8 w-auto" />
                </Link>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="w-10 h-10 rounded-xl bg-gray-50 border border-transparent hover:bg-[#6B82F6]/10 hover:border-[#6B82F6]/20 flex items-center justify-center text-gray-500 hover:text-[#6B82F6] active:scale-95 transition-all duration-200 cursor-pointer"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                        </svg>
                    </button>
                </div>
            </header>

            {/* Mobile Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 h-[72px] bg-white/85 backdrop-blur-md border-t border-gray-100 grid grid-cols-5 items-center px-1.5 z-50 md:hidden shadow-[0_-4px_24px_rgba(0,0,0,0.04)] pb-safe">
                {mobileBottomLinks.map((link) => {
                    const isActive = isLinkActive(link);
                    return (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`group flex flex-col items-center justify-center gap-1 py-1.5 px-1 rounded-2xl transition-all duration-200 min-w-0 ${isActive
                                ? 'text-[#6B82F6]'
                                : 'text-gray-400 hover:text-[#6B82F6] hover:bg-[#6B82F6]/[0.06]'}`}
                        >
                            <div className={`p-1 rounded-xl transition-all duration-200 ${isActive ? 'bg-[#6B82F6]/10' : 'group-hover:bg-[#6B82F6]/10 group-hover:scale-105'}`}>
                                {React.cloneElement(link.icon, {
                                    className: `w-5 h-5 sm:w-6 sm:h-6 shrink-0 transition-colors duration-200 ${isActive ? 'text-[#6B82F6]' : 'text-gray-400 group-hover:text-[#6B82F6]'}`
                                })}
                            </div>
                            <span className={`text-[10px] font-bold tracking-tight leading-none truncate max-w-full transition-colors duration-200 ${isActive ? 'text-[#6B82F6]' : 'text-gray-400 group-hover:text-[#6B82F6]'}`}>
                                {link.name}
                            </span>
                        </Link>
                    )
                })}
            </nav>

            {/* Mobile Slide-over Menu (Drawer) */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-[60] md:hidden">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity"
                        onClick={() => setIsMobileMenuOpen(false)}
                    ></div>

                    {/* Menu Content */}
                    <div className="absolute right-0 top-0 bottom-0 w-[min(270px,85vw)] bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
                        <div className="flex items-center justify-between h-16 px-5 border-b border-gray-100 shrink-0">
                            <Logo className="h-7 w-auto" />
                            <button
                                onClick={() => setIsMobileMenuOpen(false)}
                                aria-label="Close menu"
                                className="p-2 rounded-xl text-gray-400 hover:text-[#6B82F6] hover:bg-[#6B82F6]/10 transition-all duration-200 cursor-pointer"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto py-4 px-3 flex flex-col gap-1.5">
                            {visibleLinks.map((link) => {
                                const isActive = isLinkActive(link);
                                return (
                                    <Link
                                        key={link.name}
                                        to={link.path}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={`group flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-bold border transition-all duration-200 ${isActive
                                            ? 'bg-gradient-to-r from-[#6B82F6] to-indigo-600 text-white border-transparent shadow-md shadow-[#6B82F6]/25'
                                            : 'text-gray-500 border-transparent hover:bg-[#6B82F6]/[0.07] hover:border-[#6B82F6]/15 hover:text-[#6B82F6]'}`}
                                    >
                                        <span className={`transition-transform duration-200 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-[#6B82F6]'}`}>
                                            {link.icon}
                                        </span>
                                        <span className="flex-1 text-left truncate">{link.name}</span>
                                        {!isActive && (
                                            <svg className="w-4 h-4 text-[#6B82F6] opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                                            </svg>
                                        )}
                                    </Link>
                                )
                            })}
                        </div>

                        <div className="p-4 border-t border-gray-100 shrink-0">
                            <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-gray-50">
                                <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#6B82F6] font-bold border border-gray-100 shrink-0 text-sm">
                                    {userInitials}
                                </div>
                                <div className="flex flex-col text-left min-w-0 flex-1">
                                    <span className="text-sm font-bold text-gray-800 truncate">{userName}</span>
                                    <span className="text-[11px] text-gray-500 truncate">{userEmail || 'Free Plan'}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;


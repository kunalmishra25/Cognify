import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import API_BASE_URL from '../config';

const Profile = () => {
    const { user, setUser, logout } = useAuth();
    const navigate = useNavigate();

    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const [fullname, setFullname] = useState(user?.fullname || '');
    const [saving, setSaving] = useState(false);
    const [status, setStatus] = useState(null);

    useEffect(() => {
        if (!status) return;
        const timer = setTimeout(() => setStatus(null), 3500);
        return () => clearTimeout(timer);
    }, [status]);

    const userInitial = user?.fullname
        ? user.fullname.trim()[0].toUpperCase()
        : 'K';

    const handleLogout = async () => {
        setShowLogoutModal(false);
        await logout();
        navigate('/login');
    };

    const handleUpdateProfile = async () => {
        const trimmedName = fullname.trim();

        if (!trimmedName) {
            setStatus({ type: 'error', message: 'Full name cannot be empty.' });
            return;
        }

        try {
            setSaving(true);
            setStatus(null);

            const response = await axios.put(
                `${API_BASE_URL}/auth/profile`,
                {
                    fullname: trimmedName
                },
                {
                    withCredentials: true
                }
            );

            setUser(response.data.user);
            setStatus({ type: 'success', message: 'Profile updated successfully.' });

        } catch (error) {
            console.error(
                "Profile update failed:",
                error.response?.data || error.message
            );
            setStatus({
                type: 'error',
                message: error.response?.data?.message || 'Failed to update profile. Please try again.'
            });
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="h-full min-h-screen w-full bg-transparent flex flex-col pt-4 sm:pt-6 md:pt-16 pb-8 md:pb-24">
            <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 flex-1 flex flex-col gap-4 sm:gap-6 md:gap-8">

                {/* Header Section */}
                <div>
                    <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-800 to-gray-600 tracking-tight pb-1">
                        Profile
                    </h1>

                    <p className="text-[13px] sm:text-[16px] text-gray-500 mt-1.5 sm:mt-2 font-medium">
                        View your account information and manage your session.
                    </p>
                </div>

                {/* Profile Card */}
                <div className="bg-white/75 backdrop-blur-xl border border-gray-200/70 rounded-2xl sm:rounded-3xl p-4 sm:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col gap-5 sm:gap-8">

                    {/* User Summary Header */}
                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 sm:gap-5 text-center sm:text-left border-b border-gray-100 pb-5 sm:pb-8">

                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-indigo-50 text-[#6B82F6] flex items-center justify-center text-xl sm:text-2xl font-bold shrink-0 border border-indigo-100">
                            {userInitial}
                        </div>

                        <div className="flex-1 min-w-0 max-w-full">

                            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 truncate">
                                {user?.fullname || 'User'}
                            </h2>

                            <p className="text-gray-500 text-xs sm:text-sm mt-0.5 break-all">
                                {user?.email || 'No email provided'}
                            </p>

                            <span className="inline-block mt-2.5 sm:mt-3 px-3 py-1 bg-indigo-50 text-[#6B82F6] text-[11px] sm:text-xs font-semibold rounded-full uppercase tracking-wider">
                                Active Account
                            </span>

                        </div>
                    </div>

                    {/* Account Details */}
                    <div>

                        <h3 className="text-sm sm:text-base font-bold text-gray-800 mb-3 sm:mb-4">
                            Account Information
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">

                            {/* Full Name */}
                            <div className="p-3.5 sm:p-4 rounded-2xl bg-gray-50/80 border border-gray-100">

                                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
                                    Full Name
                                </p>

                                <input
                                    type="text"
                                    value={fullname}
                                    onChange={(e) => setFullname(e.target.value)}
                                    placeholder="Enter your full name"
                                    className="mt-2 w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-gray-800 font-medium outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all"
                                />

                            </div>

                            {/* Email */}
                            <div className="p-3.5 sm:p-4 rounded-2xl bg-gray-50/80 border border-gray-100">

                                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
                                    Email Address
                                </p>

                                <p className="mt-2 text-gray-800 font-medium break-all">
                                    {user?.email || '-'}
                                </p>

                            </div>

                        </div>
                    </div>

                    {/* Save Button & Feedback */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="min-h-[36px] flex items-center">
                            {status && (
                                <div
                                    className={`animate-fade-up inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border ${status.type === 'success'
                                        ? 'bg-emerald-50 border-emerald-200/80 text-emerald-700'
                                        : 'bg-red-50 border-red-200/80 text-red-600'
                                        }`}
                                >
                                    {status.type === 'success' ? (
                                        <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                        </svg>
                                    ) : (
                                        <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    )}
                                    <span>{status.message}</span>
                                </div>
                            )}
                        </div>

                        <button
                            onClick={handleUpdateProfile}
                            disabled={saving || !fullname.trim()}
                            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer shrink-0 shadow-sm"
                        >
                            {saving && (
                                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            )}
                            <span>{saving ? 'Saving...' : 'Save Changes'}</span>
                        </button>

                    </div>

                    {/* Logout Footer */}
                    <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">

                        <p className="text-xs text-gray-400 font-medium text-center sm:text-left">
                            Need to exit your account?
                        </p>

                        <button
                            onClick={() => setShowLogoutModal(true)}
                            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-red-50 text-red-600 font-semibold hover:bg-red-100 transition-all text-sm cursor-pointer"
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
                                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                                />
                            </svg>

                            Logout
                        </button>

                    </div>
                </div>
            </div>

            {/* Logout Confirmation Modal */}
            {showLogoutModal && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center">

                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/30 backdrop-blur-sm animate-fade-in"
                        onClick={() => setShowLogoutModal(false)}
                    />

                    {/* Modal Card */}
                    <div className="relative bg-white rounded-2xl shadow-2xl w-[90%] max-w-sm mx-auto p-7 flex flex-col items-center gap-5 animate-scale-in">

                        {/* Icon */}
                        <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center">

                            <svg
                                className="w-7 h-7 text-red-500"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                                />
                            </svg>

                        </div>

                        <div className="text-center">

                            <h2 className="text-[17px] font-bold text-gray-900 mb-1">
                                Log out?
                            </h2>

                            <p className="text-sm text-gray-500">
                                You'll need to sign in again to access your account.
                            </p>

                        </div>

                        <div className="flex gap-3 w-full mt-1">

                            <button
                                onClick={() => setShowLogoutModal(false)}
                                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleLogout}
                                className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-sm font-semibold text-white transition-colors shadow-md shadow-red-500/20"
                            >
                                Log out
                            </button>

                        </div>

                    </div>
                </div>
            )}
        </div>
    );
};

export default Profile;
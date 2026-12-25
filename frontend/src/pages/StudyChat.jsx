import React, { useCallback, useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import axios from "axios";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import API_BASE_URL from "../config";

const SUGGESTED_PROMPTS = [
    {
        title: "Explain the main concepts",
        subtitle: "Understand the important topics",
        prompt: "Explain the main concepts in this material.",
        icon: (
            <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
        )
    },
    {
        title: "Explain in simple language",
        subtitle: "Make difficult topics easier",
        prompt: "Explain this material in simple language.",
        icon: (
            <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
        )
    },
    {
        title: "Give me examples",
        subtitle: "Learn concepts through examples",
        prompt: "Give me an example of the important concepts.",
        icon: (
            <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
        )
    },
    {
        title: "Important points",
        subtitle: "Revise the key takeaways",
        prompt: "What are the most important points to remember?",
        icon: (
            <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
        )
    }
];

const StudyChat = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const note = location.state?.note || null;

    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([]);
    const [chatId, setChatId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [historyLoading, setHistoryLoading] = useState(true);
    const [historyError, setHistoryError] = useState("");
    const [error, setError] = useState("");
    const [showClearChatModal, setShowClearChatModal] = useState(false);
    const [isClearingChat, setIsClearingChat] = useState(false);

    const chatEndRef = useRef(null);
    const textareaRef = useRef(null);

    // Load previous conversation
    const fetchChatHistory = useCallback(async () => {
        setHistoryLoading(true);
        setHistoryError("");
        setError("");

        try {
            const response = await axios.get(
                `${API_BASE_URL}/chat/history/${id}`,
                { withCredentials: true }
            );

            setChatId(response.data.chatId);
            setMessages(response.data.data || []);
        } catch (err) {
            console.log("Chat history error:", err);
            setHistoryError("Unable to load previous conversation.");
        } finally {
            setHistoryLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchChatHistory();
    }, [fetchChatHistory]);

    // Auto-scroll to latest message
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages, loading]);

    // Auto-resize textarea height cleanly
    useEffect(() => {
        const el = textareaRef.current;
        if (!el) return;
        el.style.height = "auto";
        el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
    }, [question]);

    // Send message
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!question.trim() || loading || historyLoading) return;

        const currentQuestion = question.trim();

        setLoading(true);
        setError("");

        try {
            const response = await axios.post(
                `${API_BASE_URL}/chat/send`,
                {
                    summaryId: id,
                    question: currentQuestion,
                    chatId
                },
                { withCredentials: true }
            );

            setChatId(response.data.chatId);
            setMessages(response.data.data);
            setQuestion("");
        } catch (err) {
            console.log("Chat error:", err);
            setError(
                err.response?.data?.message ||
                "Unable to get response. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    const handleSelectPrompt = (promptText) => {
        setQuestion(promptText);
        textareaRef.current?.focus();
    };

    // Clear current conversation
    const handleClearChat = async () => {
        setIsClearingChat(true);

        try {
            await axios.delete(
                `${API_BASE_URL}/chat/clear/${id}`,
                { withCredentials: true }
            );

            setMessages([]);
            setChatId(null);
            setQuestion("");
            setError("");
            setShowClearChatModal(false);
        } catch (err) {
            console.log("Clear chat error:", err);
            setShowClearChatModal(false);
            setError("Unable to clear chat. Please try again.");
        } finally {
            setIsClearingChat(false);
        }
    };

    return (
        <div className="fixed inset-x-0 top-16 bottom-[72px] md:static md:inset-auto md:h-dvh w-full min-w-0 bg-transparent flex flex-col overflow-hidden">

            {/* Header */}
            <header className="shrink-0 bg-white/80 backdrop-blur-xl border-b border-gray-200/70 px-3 sm:px-6 py-2.5 sm:py-3.5 z-30 shadow-[0_4px_20px_rgb(0,0,0,0.03)]">
                <div className="max-w-4xl mx-auto flex items-center justify-between gap-2 sm:gap-3 min-w-0">
                    <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                        <button
                            type="button"
                            onClick={() => navigate(`/study-options/${id}`)}
                            className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white border border-gray-200/90 text-gray-500 hover:text-[#6B82F6] hover:border-[#6B82F6]/35 hover:bg-[#6B82F6]/[0.05] shadow-xs flex items-center justify-center shrink-0 transition-all cursor-pointer"
                            title="Back to Study Hub"
                            aria-label="Back to Study Hub"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>

                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#6B82F6] to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-indigo-500/20 ring-1 ring-white/40">
                            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3zM19 14l1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1L19 14z" />
                            </svg>
                        </div>

                        <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 min-w-0">
                                <h1 className="text-sm sm:text-lg font-extrabold text-gray-800 tracking-tight truncate">
                                    AI Study Assistant
                                </h1>
                                <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50/90 border border-indigo-100 text-[#6B82F6] text-[10px] font-bold uppercase tracking-wider shrink-0">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                    Cognify AI
                                </span>
                            </div>
                            <p
                                title={note?.fileName || "Ask questions about your study material"}
                                className="text-xs text-gray-500 font-medium truncate"
                            >
                                {note?.fileName ? note.fileName : "Ask questions about your study material"}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowClearChatModal(true)}
                        disabled={
                            messages.length === 0 ||
                            loading ||
                            historyLoading ||
                            isClearingChat
                        }
                        title="Clear Chat"
                        aria-label="Clear Chat"
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-gray-500 hover:text-red-600 bg-white hover:bg-red-50 border border-gray-200/90 hover:border-red-200 rounded-xl shadow-xs disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shrink-0"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        <span className="hidden sm:inline">Clear Chat</span>
                    </button>
                </div>
            </header>

            {/* Chat area */}
            <div className="flex-1 min-h-0 min-w-0 overflow-y-auto overflow-x-hidden w-full">
                <div className="max-w-4xl mx-auto px-3 sm:px-6 py-4 sm:py-8 min-w-0">

                    {/* History loading */}
                    {historyLoading && (
                        <div className="flex justify-center items-center py-20">
                            <div className="flex flex-col items-center gap-3.5 bg-white/75 backdrop-blur-xl px-8 py-7 rounded-3xl border border-gray-200/70 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                                <svg className="animate-spin h-8 w-8 text-[#6B82F6]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                <p className="text-sm font-semibold text-gray-600">Loading conversation...</p>
                            </div>
                        </div>
                    )}

                    {/* History load error */}
                    {!historyLoading && historyError && messages.length === 0 && (
                        <div className="flex justify-center py-12">
                            <div className="text-center bg-white/80 backdrop-blur-xl p-7 sm:p-10 rounded-3xl border border-red-200/70 max-w-md w-full shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                                <div className="w-12 h-12 bg-red-50 border border-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-red-500">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                    </svg>
                                </div>
                                <h2 className="text-lg font-bold text-gray-800 mb-1.5">
                                    Could not load chat history
                                </h2>
                                <p className="text-sm text-gray-500 mb-5">
                                    {historyError}
                                </p>
                                <button
                                    type="button"
                                    onClick={fetchChatHistory}
                                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#6B82F6] to-indigo-600 text-white text-sm font-semibold shadow-md shadow-indigo-500/20 hover:from-blue-500 hover:to-indigo-500 transition-all cursor-pointer"
                                >
                                    Try Again
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Empty state */}
                    {!historyLoading && !historyError && messages.length === 0 && (
                        <div className="flex flex-col items-center justify-center text-center py-2 sm:py-12">
                            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-100/70 border border-indigo-200/60 shadow-sm flex items-center justify-center mb-3 sm:mb-5 text-[#6B82F6]">
                                <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3zM19 14l1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1L19 14z" />
                                </svg>
                            </div>

                            <h2 className="text-lg sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-800 to-gray-600 tracking-tight pb-1">
                                What would you like to learn?
                            </h2>

                            <p className="text-xs sm:text-[15px] text-gray-500 mt-1 sm:mt-2 max-w-md font-medium leading-relaxed px-2">
                                Ask Cognify AI to explain a concept, clarify a topic, or help you revise your study material.
                            </p>

                            {/* Suggested questions */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5 mt-4 sm:mt-8 w-full max-w-2xl">
                                {SUGGESTED_PROMPTS.map((item) => (
                                    <button
                                        key={item.title}
                                        type="button"
                                        onClick={() => handleSelectPrompt(item.prompt)}
                                        className="group min-w-0 text-left p-3 sm:p-4 bg-white/75 backdrop-blur-xl border border-gray-200/75 hover:bg-white hover:border-[#6B82F6]/35 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_12px_30px_rgba(107,130,246,0.12)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer flex items-center gap-3 sm:gap-3.5"
                                    >
                                        <div className="w-10 h-10 rounded-xl bg-indigo-50/90 border border-indigo-100 text-[#6B82F6] group-hover:bg-gradient-to-br group-hover:from-[#6B82F6] group-hover:to-indigo-600 group-hover:text-white group-hover:border-transparent flex items-center justify-center shrink-0 transition-all duration-200">
                                            {item.icon}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-bold text-sm text-gray-800 group-hover:text-[#6B82F6] transition-colors truncate">
                                                {item.title}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-0.5 truncate">
                                                {item.subtitle}
                                            </p>
                                        </div>
                                        <svg className="w-4 h-4 text-gray-300 group-hover:text-[#6B82F6] group-hover:translate-x-0.5 transition-all shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Chat messages */}
                    {!historyLoading && messages.length > 0 && (
                        <div className="space-y-5 min-w-0">
                            {messages.map((msg, index) => (
                                <div
                                    key={index}
                                    className={`flex min-w-0 ${msg.role === "user"
                                        ? "justify-end"
                                        : "justify-start"
                                        }`}
                                >
                                    <div
                                        className={`min-w-0 max-w-[92%] sm:max-w-[82%] ${msg.role === "user"
                                            ? "bg-gradient-to-br from-[#6B82F6] to-indigo-600 text-white px-4 py-3 sm:px-4.5 sm:py-3.5 rounded-2xl rounded-tr-sm shadow-[0_6px_20px_rgba(99,102,241,0.22)] ring-1 ring-white/20"
                                            : "bg-white/85 backdrop-blur-xl border border-gray-200/75 text-gray-700 px-4 py-3.5 sm:px-5 sm:py-4 rounded-2xl rounded-tl-sm shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
                                            }`}
                                    >
                                        {msg.role === "assistant" ? (
                                            <div className="flex items-center gap-2 pb-2.5 mb-3 border-b border-gray-100">
                                                <span className="w-5.5 h-5.5 rounded-lg bg-gradient-to-br from-[#6B82F6] to-indigo-600 text-white flex items-center justify-center shadow-xs shrink-0">
                                                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" />
                                                    </svg>
                                                </span>
                                                <span className="text-xs font-bold text-gray-800">
                                                    Cognify AI
                                                </span>
                                            </div>
                                        ) : (
                                            <p className="text-[11px] font-semibold mb-1 text-blue-100/90">
                                                You
                                            </p>
                                        )}

                                        {msg.role === "assistant" ? (
                                            <div className="min-w-0 w-full text-sm leading-7 break-words [overflow-wrap:anywhere] [&_pre_code]:bg-transparent [&_pre_code]:text-gray-100 [&_pre_code]:p-0 [&_pre_code]:rounded-none [&_pre_code]:text-[13px] [&_pre_code]:break-normal [&_pre_code]:[overflow-wrap:normal]">
                                                <ReactMarkdown
                                                    remarkPlugins={[remarkGfm]}
                                                    components={{
                                                        h1: ({ children }) => (
                                                            <h1 className="text-lg sm:text-xl font-bold text-gray-800 mt-4 mb-2 first:mt-0">
                                                                {children}
                                                            </h1>
                                                        ),
                                                        h2: ({ children }) => (
                                                            <h2 className="text-base sm:text-lg font-bold text-gray-800 mt-4 mb-2 first:mt-0">
                                                                {children}
                                                            </h2>
                                                        ),
                                                        h3: ({ children }) => (
                                                            <h3 className="font-bold text-gray-800 mt-3 mb-1.5 first:mt-0">
                                                                {children}
                                                            </h3>
                                                        ),
                                                        p: ({ children }) => (
                                                            <p className="mb-3 last:mb-0 text-gray-600">
                                                                {children}
                                                            </p>
                                                        ),
                                                        ul: ({ children }) => (
                                                            <ul className="list-disc pl-5 mb-3 space-y-1 text-gray-600">
                                                                {children}
                                                            </ul>
                                                        ),
                                                        ol: ({ children }) => (
                                                            <ol className="list-decimal pl-5 mb-3 space-y-1 text-gray-600">
                                                                {children}
                                                            </ol>
                                                        ),
                                                        li: ({ children }) => <li>{children}</li>,
                                                        strong: ({ children }) => (
                                                            <strong className="font-bold text-gray-900">
                                                                {children}
                                                            </strong>
                                                        ),
                                                        a: ({ href, children }) => (
                                                            <a
                                                                href={href}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="text-[#6B82F6] underline decoration-[#6B82F6]/40 hover:decoration-[#6B82F6] break-all"
                                                            >
                                                                {children}
                                                            </a>
                                                        ),
                                                        code: ({ children }) => (
                                                            <code className="bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded-md text-[13px] font-mono break-words [overflow-wrap:anywhere]">
                                                                {children}
                                                            </code>
                                                        ),
                                                        pre: ({ children }) => (
                                                            <pre className="max-w-full bg-gray-900 text-gray-100 p-3.5 sm:p-4 rounded-xl overflow-x-auto my-3 text-[13px] leading-relaxed">
                                                                {children}
                                                            </pre>
                                                        ),
                                                        blockquote: ({ children }) => (
                                                            <blockquote className="border-l-4 border-[#6B82F6] pl-3.5 my-3 text-gray-500 italic bg-indigo-50/40 py-2 pr-3 rounded-r-lg">
                                                                {children}
                                                            </blockquote>
                                                        ),
                                                        table: ({ children }) => (
                                                            <div className="w-full max-w-full overflow-x-auto my-3 rounded-xl border border-gray-200 bg-white">
                                                                <table className="border-collapse w-max min-w-full text-xs sm:text-sm">
                                                                    {children}
                                                                </table>
                                                            </div>
                                                        ),
                                                        th: ({ children }) => (
                                                            <th className="border-b border-gray-200 px-3 py-2.5 bg-gray-50 text-left font-semibold text-gray-700 whitespace-nowrap">
                                                                {children}
                                                            </th>
                                                        ),
                                                        td: ({ children }) => (
                                                            <td className="border-t border-gray-100 px-3 py-2.5 text-gray-600 align-top">
                                                                {children}
                                                            </td>
                                                        )
                                                    }}
                                                >
                                                    {msg.content}
                                                </ReactMarkdown>
                                            </div>
                                        ) : (
                                            <p className="text-sm leading-relaxed whitespace-pre-wrap break-words [overflow-wrap:anywhere]">
                                                {msg.content}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* AI loading */}
                    {loading && (
                        <div className="flex justify-start mt-5">
                            <div className="bg-white/85 backdrop-blur-xl border border-gray-200/75 rounded-2xl rounded-tl-sm px-5 py-3.5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex items-center gap-3">
                                <div className="flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-[#6B82F6] animate-bounce [animation-delay:-0.3s]"></span>
                                    <span className="w-2 h-2 rounded-full bg-[#6B82F6] animate-bounce [animation-delay:-0.15s]"></span>
                                    <span className="w-2 h-2 rounded-full bg-[#6B82F6] animate-bounce"></span>
                                </div>
                                <span className="text-sm font-medium text-gray-600">
                                    Cognify AI is thinking...
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Error message */}
                    {error && (
                        <div className="mt-5 flex justify-center">
                            <div className="inline-flex items-center gap-2.5 bg-red-50/95 border border-red-200/80 text-red-600 text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl shadow-xs max-w-full">
                                <span className="break-words">{error}</span>
                                <button
                                    type="button"
                                    onClick={() => setError("")}
                                    aria-label="Dismiss error"
                                    className="p-0.5 rounded-md text-red-400 hover:text-red-600 hover:bg-red-100/70 transition-colors cursor-pointer shrink-0"
                                >
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    )}

                    <div ref={chatEndRef} />
                </div>
            </div>

            {/* Message input */}
            <div className="shrink-0 bg-white/80 backdrop-blur-xl border-t border-gray-200/70 px-3 sm:px-6 py-3 sm:py-4">
                <form
                    onSubmit={handleSubmit}
                    className="max-w-4xl mx-auto"
                >
                    <div className="flex items-end gap-2 sm:gap-2.5 bg-white border border-gray-200/90 hover:border-indigo-200 focus-within:border-[#6B82F6] focus-within:ring-4 focus-within:ring-[#6B82F6]/10 rounded-2xl p-2 pl-3.5 sm:pl-4 shadow-[0_8px_30px_rgb(0,0,0,0.05)] transition-all">
                        <textarea
                            ref={textareaRef}
                            value={question}
                            onChange={(e) => setQuestion(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Ask a question about your study material..."
                            rows={1}
                            disabled={historyLoading || loading}
                            className="flex-1 min-w-0 resize-none bg-transparent outline-none text-sm sm:text-[15px] text-gray-700 placeholder-gray-400 py-2 max-h-32 leading-relaxed"
                        />

                        <button
                            type="submit"
                            disabled={!question.trim() || loading || historyLoading}
                            className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#6B82F6] to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-3.5 sm:px-5 py-2.5 rounded-xl text-sm font-semibold shadow-md shadow-indigo-500/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shrink-0 active:scale-[0.98]"
                        >
                            <span>Send</span>
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 12h14m-7-7l7 7-7 7" />
                            </svg>
                        </button>
                    </div>

                    <p className="hidden sm:block text-[11px] text-gray-400 text-center mt-2 font-medium">
                        Press Enter to send, Shift + Enter for a new line · Answers use your saved study material
                    </p>
                </form>
            </div>

            {/* Clear conversation confirmation modal */}
            {showClearChatModal && (
                <div
                    className="fixed inset-0 z-[200] flex items-center justify-center bg-gray-900/40 backdrop-blur-sm p-4 animate-fade-in"
                    onClick={() => !isClearingChat && setShowClearChatModal(false)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="clear-chat-title"
                        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-gray-200/75 bg-white/95 p-6 text-center shadow-2xl backdrop-blur-xl sm:p-8 animate-scale-in"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-100 bg-red-50 text-red-500 shadow-sm">
                            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </div>

                        <h2 id="clear-chat-title" className="mb-2 text-xl font-bold text-gray-800">
                            Clear conversation?
                        </h2>
                        <p className="mb-6 text-[14px] leading-relaxed text-gray-500">
                            This will permanently remove the messages in this conversation.
                        </p>

                        <div className="flex w-full items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setShowClearChatModal(false)}
                                disabled={isClearingChat}
                                className="flex-1 rounded-xl bg-gray-100 px-4 py-2.5 text-sm font-semibold text-gray-600 transition-all hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={handleClearChat}
                                disabled={isClearingChat}
                                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-500/25 transition-all hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                            >
                                {isClearingChat ? (
                                    <>
                                        <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        Clearing...
                                    </>
                                ) : "Clear Chat"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default StudyChat;

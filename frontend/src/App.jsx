import React, { useEffect } from 'react'
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import UploadPage from './pages/UploadPage'
import SummaryPage from './pages/SummaryPage'
import Quiz from './pages/Quiz'
import FlashcardsPage from './pages/FlashcardsPage'
import Navbar from './components/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import MyNotes from './pages/MyNotes'
import ViewSummary from './pages/ViewSummary'
import StudyOptions from './pages/StudyOptions'
import FlashcardDecks from './pages/FlashcardDecks'
import Profile from './pages/Profile'
import ProtectedRoute from './components/ProtectedRoutes'
import QuizResults from './pages/QuizResults'
import StudyChat from './pages/StudyChat'
import AIAssistant from './pages/AIAssistant'

const App = () => {
    const location = useLocation();
    const hideNavbar = location.pathname === '/login' || location.pathname === '/signup' || location.pathname === '/';

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, [location.pathname]);

    return (
        <div className="flex min-h-screen overflow-x-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#f6f8ff] via-white to-white">
            {!hideNavbar && <Navbar />}
            <main className={`flex-1 min-w-0 flex flex-col min-h-screen transition-all duration-300 ${!hideNavbar ? 'w-full md:ml-64 md:w-[calc(100%-16rem)] pt-16 pb-[72px] md:pt-0 md:pb-0' : 'w-full'}`}>
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />

                    <Route element={<ProtectedRoute />}>
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/upload" element={<UploadPage />} />
                        <Route path="/summary" element={<SummaryPage />} />
                        <Route path="/quiz/:id" element={<Quiz />} />
                        <Route path="/quiz-results" element={<QuizResults />} />
                        <Route path="/flashcards" element={<FlashcardDecks />} />
                        <Route path="/flashcards/:id" element={<FlashcardsPage />} />
                        <Route path="/mynotes" element={<MyNotes />} />
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/summary/:id" element={<ViewSummary />} />
                        <Route path="/study-options/:id" element={<StudyOptions />} />
                        <Route path="/study-chat/:id" element={<StudyChat />} />
                        <Route path="/ai-assistant" element={<AIAssistant />} />

                    </Route>
                </Routes>
            </main>
        </div>
    )
}
export default App
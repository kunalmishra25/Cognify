# 🧠 Cognify — AI-Powered Learning Platform

**Learn smarter. Study better. Achieve more.**

Cognify is a full-stack AI-powered learning platform that transforms study materials into personalized and interactive learning experiences. Students can upload PDF and DOCX documents to generate AI-powered summaries, flashcards, and MCQ quizzes, making learning more efficient and engaging.

With an integrated **AI Study Assistant**, users can ask questions about their study materials and receive context-aware explanations. Cognify also provides personalized study management, quiz performance tracking, and a centralized dashboard.

## ✨ Key Features

### 📖 AI-Powered Learning

- **Document Upload & Processing** — Upload PDF and DOCX files and extract their text for AI processing.
- **Smart Summaries** — Generate structured, easy-to-understand study notes using Groq LLMs.
- **Interactive Flashcards** — Automatically generate flashcard decks for active recall and revision.
- **AI Quiz Generator** — Create multiple-choice quizzes from study materials with instant scoring and results.
- **AI Study Assistant** — Ask questions about uploaded study materials and get contextual, student-friendly answers.

### 📚 Personalized Study Management

- **My Notes** — View, search, manage, and access saved summaries.
- **Flashcard Decks** — Browse and study previously generated flashcard collections.
- **Quiz History & Results** — Track quiz attempts, scores, and performance.
- **Dashboard** — Get an overview of documents, flashcards, quizzes, and recent learning activity.
- **Profile Management** — View account details and manage your session.
- **Summary Download** — Download generated study notes as `.txt` files.

### 🔐 Security & Authentication

- JWT-based authentication.
- HTTP-only cookie-based session management.
- Protected frontend routes and backend APIs.
- User-specific data isolation and ownership verification.

## 🛠️ Tech Stack

| Category           | Technologies                         |
| ------------------ | ------------------------------------ |
| Frontend           | React.js, Tailwind CSS, React Router |
| HTTP Client        | Axios                                |
| Markdown Rendering | React Markdown, Remark GFM           |
| Backend            | Node.js, Express.js                  |
| Database           | MongoDB, Mongoose                    |
| File Processing    | Multer, PDF Parser, DOCX Processing  |
| AI Integration     | Groq API, LLMs                       |
| Authentication     | JWT, HTTP-only Cookies               |
| Deployment         | Vercel, Render, MongoDB Atlas        |

## ⚙️ How Cognify Works

```text
              USER
                │
                ▼
       Upload PDF / DOCX
                │
                ▼
       Text Extraction
                │
                ▼
         Groq LLM API
                │
       ┌────────┼─────────┐
       ▼        ▼         ▼
    Summary Flashcards  MCQ Quiz
       │        │         │
       └────────┼─────────┘
                ▼
       Save Learning Data
                │
                ▼
             MongoDB
                │
                ▼
      Dashboard & Study Tools
                │
                ▼
       AI Study Assistant
       (Document-based Q&A)
```

## 🔑 Core Implementation Highlights

- **RESTful APIs:** Separate backend routes and controllers for authentication, summaries, flashcards, quizzes, and chat.
- **AI Integration:** Groq API integration for generating learning content and answering document-related questions.
- **Persistent Storage:** MongoDB and Mongoose for storing user accounts, study resources, quiz results, and conversations.
- **Secure Authorization:** Ownership checks ensure users can only access their own learning resources.
- **Persistent AI Conversations:** Store chat messages against individual study materials so users can continue their conversations after refreshing the page.

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/kunalmishra25/Cognify.git
cd Cognify
```

### 2. Install Dependencies

Install frontend dependencies:

```bash
npm install
```

Install backend dependencies:

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the backend directory and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GROQ_API_KEY=your_groq_api_key
```

Add any additional environment variables required by your frontend and backend configuration.

### 4. Run the Application

Start the backend:

```bash
cd backend
npm start
```

Start the frontend in another terminal:

```bash
npm run dev
```

## 🌐 Live Demo

[**Try Cognify**](https://cognify-study.vercel.app/)

## 👨‍💻 Developer

**Kunal Mishra**

- GitHub: [@kunalmishra25](https://github.com/kunalmishra25)
- LinkedIn: [kunalmishra25](https://www.linkedin.com/in/kunalmishra25/)

---

\<p align="center">
&#x20; Built with ❤️ to make learning smarter and more accessible.
\</p>

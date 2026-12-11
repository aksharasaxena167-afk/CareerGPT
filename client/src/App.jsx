import React from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar.jsx";
import Navbar from "./components/Navbar.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Chat from "./pages/Chat.jsx";
import ResumeAnalyzer from "./pages/ResumeAnalyzer.jsx";
import ATSChecker from "./pages/ATSChecker.jsx";
import InterviewPrep from "./pages/InterviewPrep.jsx";
import LearningRoadmap from "./pages/LearningRoadmap.jsx";
import ProjectIdeasGenerator from "./pages/ProjectIdeasGenerator.jsx";
import Profile from "./pages/Profile.jsx";
import VerifyEmail from "./pages/VerifyEmail.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";

function AppShell({ children }) {
  const location = useLocation();
  const isPublic = ["/", "/login", "/register", "/verify-email"].includes(location.pathname);

  if (isPublic) return children;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-navy text-white">
        <Sidebar />
        <div className="min-h-screen lg:pl-72">
          <Navbar />
          <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
        </div>
      </div>
    </ProtectedRoute>
  );
}

export default function App() {
  return <ThemeProvider>
    <AppShell>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/resume" element={<ResumeAnalyzer />} />
        <Route path="/ats" element={<ATSChecker />} />
        <Route path="/interview" element={<InterviewPrep />} />
        <Route path="/roadmap" element={<LearningRoadmap />} />
        <Route path="/projects" element={<ProjectIdeasGenerator />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </AppShell>
  </ThemeProvider>;
}

import { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { StudentDashboard } from './components/StudentDashboard';
import { TeacherDashboard } from './components/TeacherDashboard';
import { QuizInterface } from './components/QuizInterface';
import { CreateQuiz } from './components/CreateQuiz';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'login' | 'dashboard' | 'quiz' | 'create'>('login');
  const [userType, setUserType] = useState<'student' | 'teacher' | null>(null);
  const [selectedQuiz, setSelectedQuiz] = useState<string | null>(null);

  const handleLogin = (type: 'student' | 'teacher') => {
    setUserType(type);
    setCurrentPage('dashboard');
  };

  const handleStartQuiz = (quizId: string) => {
    setSelectedQuiz(quizId);
    setCurrentPage('quiz');
  };

  const handleCreateQuiz = () => {
    setCurrentPage('create');
  };

  const handleQuizComplete = () => {
    setCurrentPage('dashboard');
    setSelectedQuiz(null);
  };

  const handleQuizCreated = () => {
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setCurrentPage('login');
    setUserType(null);
  };

  return (
    <div className="min-h-screen">
      {currentPage === 'login' && <LoginPage onLogin={handleLogin} />}
      {currentPage === 'dashboard' && userType === 'student' && (
        <StudentDashboard onStartQuiz={handleStartQuiz} onLogout={handleLogout} />
      )}
      {currentPage === 'dashboard' && userType === 'teacher' && (
        <TeacherDashboard onCreateQuiz={handleCreateQuiz} onLogout={handleLogout} />
      )}
      {currentPage === 'quiz' && (
        <QuizInterface quizId={selectedQuiz!} onComplete={handleQuizComplete} />
      )}
      {currentPage === 'create' && (
        <CreateQuiz onComplete={handleQuizCreated} onCancel={() => setCurrentPage('dashboard')} />
      )}
    </div>
  );
}
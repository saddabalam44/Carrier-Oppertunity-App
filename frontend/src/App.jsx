import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Science from './pages/Science';
import Commerce from './pages/Commerce';
import Arts from './pages/Arts';
import Contact from './pages/Contact';
import Quiz from './pages/Quiz';
import CareerDetail from './pages/CareerDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import CareerSwitch from './pages/CareerSwitch';
import CareerSwitchQuiz from './pages/CareerSwitchQuiz';
import AssessmentResult from './pages/AssessmentResult';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './components/DashboardLayout';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Home - standalone */}
          <Route path="/" element={<Home />} />

          {/* Auth pages - no navbar/footer needed */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Dashboard layout pages - sidebar navigation */}
          <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/science" element={<Science />} />
            <Route path="/commerce" element={<Commerce />} />
            <Route path="/arts" element={<Arts />} />
            <Route path="/career-switch" element={<CareerSwitch />} />
            <Route path="/resume-analyzer" element={<ResumeAnalyzer />} />
            <Route path="/assessment-result" element={<AssessmentResult />} />
            <Route path="/quiz/:type" element={<Quiz />} />
          </Route>

          {/* Standard pages with Navbar + Footer */}
          <Route path="/contact" element={<><Contact /><Footer /></>} />
          <Route path="/career/:id" element={<ProtectedRoute><Navbar /><CareerDetail /><Footer /></ProtectedRoute>} />
          <Route path="/career-switch-quiz" element={<ProtectedRoute><CareerSwitchQuiz /></ProtectedRoute>} />
        </Routes>

      </Router>
    </AuthProvider>
  );
}

export default App;

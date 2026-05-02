import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import DeveloperDashboard from './pages/DeveloperDashboard';
import TeamSummary from './pages/TeamSummary';
import DeveloperSelector from './pages/DeveloperSelector';
import AuthPage from './pages/AuthPage';
import Navigation from './components/Navigation';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
          <Navigation />
          <Routes>
            <Route path="/" element={<DeveloperSelector />} />
            <Route path="/signin" element={<AuthPage mode="signin" />} />
            <Route path="/signup" element={<AuthPage mode="signup" />} />
            <Route path="/developer/:developerId" element={<DeveloperDashboard />} />
            <Route path="/team" element={<TeamSummary />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;

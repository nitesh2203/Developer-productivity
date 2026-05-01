import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DeveloperDashboard from './pages/DeveloperDashboard';
import TeamSummary from './pages/TeamSummary';
import DeveloperSelector from './pages/DeveloperSelector';
import Navigation from './components/Navigation';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <Routes>
          <Route path="/" element={<DeveloperSelector />} />
          <Route path="/developer/:developerId" element={<DeveloperDashboard />} />
          <Route path="/team" element={<TeamSummary />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

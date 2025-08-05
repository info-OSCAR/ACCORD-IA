import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './contexts/UserContext';
import { Navbar } from './components/layout/Navbar';
import { Dashboard } from './pages/Dashboard';
import { ProfileAssessment } from './pages/ProfileAssessment';
import { TrainingModules } from './pages/TrainingModules';
import { Simulator } from './pages/Simulator';
import { ContractAnalyzer } from './pages/ContractAnalyzer';
import { StrategyGenerator } from './pages/StrategyGenerator';
import { Welcome } from './pages/Welcome';

function App() {
  const [isFirstVisit, setIsFirstVisit] = useState(true);

  useEffect(() => {
    const hasVisited = localStorage.getItem('hasVisited');
    if (hasVisited) {
      setIsFirstVisit(false);
    }
  }, []);

  const handleCompleteWelcome = () => {
    localStorage.setItem('hasVisited', 'true');
    setIsFirstVisit(false);
  };

  return (
    <UserProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
          {!isFirstVisit && <Navbar />}
          <main className={!isFirstVisit ? "pt-16" : ""}>
            <Routes>
              <Route 
                path="/" 
                element={
                  isFirstVisit ? 
                    <Welcome onComplete={handleCompleteWelcome} /> : 
                    <Navigate to="/dashboard" replace />
                } 
              />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/assessment" element={<ProfileAssessment />} />
              <Route path="/training" element={<TrainingModules />} />
              <Route path="/simulator" element={<Simulator />} />
              <Route path="/analyzer" element={<ContractAnalyzer />} />
              <Route path="/strategy" element={<StrategyGenerator />} />
            </Routes>
          </main>
        </div>
      </Router>
    </UserProvider>
  );
}

export default App;
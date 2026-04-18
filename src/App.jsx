import React, { useState } from 'react';
import { MoodProvider, useMoodContext } from './context/MoodContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import JournalPage from './pages/JournalPage';
import HistoryPage from './pages/HistoryPage';
import SettingsPage from './pages/SettingsPage';
import HomePage from './pages/HomePage';
import InsightsPage from './pages/InsightsPage';
import TopNav from './components/TopNav';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import LandingPage from './pages/LandingPage';

function AppContent() {
  const { isAuthenticated } = useAuth();
  const { view, setView } = useMoodContext();
  const [authView, setAuthView] = useState('landing'); // 'landing', 'login' or 'signup'

  const renderView = () => {
    switch (view) {
      case 'home':
        return <HomePage />;
      case 'insights':
        return <InsightsPage />;
      case 'journal':
        return <JournalPage />;
      case 'history':
        return <HistoryPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <HomePage />;
    }
  };

  React.useEffect(() => {
    if (isAuthenticated) return;

    const handlePopState = (event) => {
      if (event.state && event.state.authView) {
        setAuthView(event.state.authView);
      } else {
        setAuthView('landing');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [isAuthenticated]);

  const handleNav = (newView) => {
    window.history.pushState({ authView: newView }, '', '');
    setAuthView(newView);
  };

  if (!isAuthenticated) {
    if (authView === 'login') {
      return <LoginPage onToggleView={() => handleNav('signup')} />;
    } else if (authView === 'signup') {
      return <SignupPage onToggleView={() => handleNav('login')} />;
    } else {
      return (
        <LandingPage 
          onNavToLogin={() => handleNav('login')} 
          onNavToSignup={() => handleNav('signup')} 
        />
      );
    }
  }

  return (
    <div className="app-shell">
      <TopNav currentView={view} setView={setView} />

      <main className="app-container">{renderView()}</main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <MoodProvider>
        <AppContent />
      </MoodProvider>
    </AuthProvider>
  );
}

export default App;

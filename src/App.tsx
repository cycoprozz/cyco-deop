import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import AttendanceCheckIn from './components/AttendanceCheckIn';
import AssignmentGenerator from './components/AssignmentGenerator';
import PadManagement from './components/PadManagement';
import Reports from './components/Reports';
import './styles/App.css';

type ActiveScreen = 'dashboard' | 'attendance' | 'assignments' | 'pads' | 'reports';

function App() {
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('dashboard');

  const renderScreen = () => {
    switch (activeScreen) {
      case 'dashboard':
        return <Dashboard />;
      case 'attendance':
        return <AttendanceCheckIn />;
      case 'assignments':
        return <AssignmentGenerator />;
      case 'pads':
        return <PadManagement />;
      case 'reports':
        return <Reports />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppProvider>
      <div className="app">
        <Header activeScreen={activeScreen} onNavigate={setActiveScreen} />
        <main className="main-content">
          {renderScreen()}
        </main>
      </div>
    </AppProvider>
  );
}

export default App;

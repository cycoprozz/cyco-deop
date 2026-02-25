import React from 'react';

interface HeaderProps {
  activeScreen: string;
  onNavigate: (screen: any) => void;
}

const Header: React.FC<HeaderProps> = ({ activeScreen, onNavigate }) => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="header-title">🔧 CyCo DeOp</h1>
          <p className="header-date">{currentDate}</p>
        </div>
        <div className="header-right">
          <span className="user-badge">Supervisor</span>
        </div>
      </div>
      <nav className="nav-tabs">
        <button 
          className={`nav-tab ${activeScreen === 'dashboard' ? 'active' : ''}`}
          onClick={() => onNavigate('dashboard')}
        >
          📊 Dashboard
        </button>
        <button 
          className={`nav-tab ${activeScreen === 'attendance' ? 'active' : ''}`}
          onClick={() => onNavigate('attendance')}
        >
          ✅ Check-In
        </button>
        <button 
          className={`nav-tab ${activeScreen === 'assignments' ? 'active' : ''}`}
          onClick={() => onNavigate('assignments')}
        >
          🚛 Assignments
        </button>
        <button 
          className={`nav-tab ${activeScreen === 'pads' ? 'active' : ''}`}
          onClick={() => onNavigate('pads')}
        >
          📍 Pads
        </button>
        <button 
          className={`nav-tab ${activeScreen === 'reports' ? 'active' : ''}`}
          onClick={() => onNavigate('reports')}
        >
          📄 Reports
        </button>
      </nav>
    </header>
  );
};

export default Header;

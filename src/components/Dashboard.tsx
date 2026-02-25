import React from 'react';
import { useApp } from '../context/AppContext';

const Dashboard: React.FC = () => {
  const { state } = useApp();
  const { dashboardStats, assignments } = state;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready': return 'status-ready';
      case 'in_progress': return 'status-progress';
      case 'delayed': return 'status-delayed';
      default: return 'status-assigned';
    }
  };

  return (
    <div className="dashboard">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{dashboardStats.totalWorkers}</div>
          <div className="stat-label">Total Workers</div>
        </div>
        <div className="stat-card stat-present">
          <div className="stat-value">{dashboardStats.presentWorkers}</div>
          <div className="stat-label">Present</div>
        </div>
        <div className="stat-card stat-late">
          <div className="stat-value">{dashboardStats.lateWorkers}</div>
          <div className="stat-label">Late</div>
        </div>
        <div className="stat-card stat-absent">
          <div className="stat-value">{dashboardStats.absentWorkers}</div>
          <div className="stat-label">Absent</div>
        </div>
        <div className="stat-card stat-trucks">
          <div className="stat-value">{dashboardStats.activeTrucks}</div>
          <div className="stat-label">Active Trucks</div>
        </div>
        <div className="stat-card stat-unassigned">
          <div className="stat-value">{dashboardStats.unassignedWorkers}</div>
          <div className="stat-label">Unassigned</div>
        </div>
      </div>

      <div className="assignments-section">
        <h2 className="section-title">🚛 Truck Team Assignments</h2>
        {assignments.length === 0 ? (
          <div className="empty-state">
            <p>No assignments yet. Go to Assignments to auto-generate teams.</p>
          </div>
        ) : (
          <div className="assignments-grid">
            {assignments.map((assignment) => (
              <div key={assignment.id} className="team-card">
                <div className="team-header">
                  <span className="truck-badge">{assignment.truck.truckNumber}</span>
                  <span className={`status-badge ${getStatusColor(assignment.status)}`}>
                    {assignment.status.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
                <div className="team-details">
                  <div className="role-slot">
                    <span className="role-label">🚗 Driver:</span>
                    <span className="worker-name">
                      {assignment.driver ? `${assignment.driver.firstName} ${assignment.driver.lastName}` : '— Not Assigned —'}
                    </span>
                  </div>
                  <div className="role-slot">
                    <span className="role-label">🧴 Sprayer:</span>
                    <span className="worker-name">
                      {assignment.sprayer ? `${assignment.sprayer.firstName} ${assignment.sprayer.lastName}` : '— Not Assigned —'}
                    </span>
                  </div>
                  <div className="location-info">
                    <span className="location-label">📍 Location:</span>
                    <span className="location-value">{assignment.spotLocation.spotCode} - Pad 33</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {dashboardStats.unassignedWorkers > 0 && (
        <div className="warning-banner">
          ⚠️ {dashboardStats.unassignedWorkers} workers need assignments!
        </div>
      )}
    </div>
  );
};

export default Dashboard;

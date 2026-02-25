import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AttendanceStatus } from '../types';

const AttendanceCheckIn: React.FC = () => {
  const { state, dispatch } = useApp();
  const [filter, setFilter] = useState<string>('all');

  const filteredAttendance = filter === 'all' 
    ? state.attendance 
    : state.attendance.filter(a => a.status === filter);

  const updateAttendance = (id: number, status: AttendanceStatus) => {
    dispatch({ 
      type: 'UPDATE_ATTENDANCE', 
      payload: { id, status } 
    });
  };

  const getStatusButtonClass = (currentStatus: string, buttonStatus: string) => {
    return `status-btn ${currentStatus === buttonStatus ? 'active' : ''} ${buttonStatus}`;
  };

  return (
    <div className="attendance-checkin">
      <div className="section-header">
        <h2>✅ Morning Check-In</h2>
        <p>Mark worker attendance for today's shift</p>
      </div>

      <div className="filter-bar">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({state.attendance.length})
        </button>
        <button 
          className={`filter-btn ${filter === 'present' ? 'active' : ''}`}
          onClick={() => setFilter('present')}
        >
          Present ({state.attendance.filter(a => a.status === 'present').length})
        </button>
        <button 
          className={`filter-btn ${filter === 'late' ? 'active' : ''}`}
          onClick={() => setFilter('late')}
        >
          Late ({state.attendance.filter(a => a.status === 'late').length})
        </button>
        <button 
          className={`filter-btn ${filter === 'absent' ? 'active' : ''}`}
          onClick={() => setFilter('absent')}
        >
          Absent ({state.attendance.filter(a => a.status === 'absent').length})
        </button>
      </div>

      <div className="workers-list">
        {filteredAttendance.map((attendance) => (
          <div key={attendance.id} className="worker-card">
            <div className="worker-info">
              <div className="worker-avatar">
                {attendance.employee.firstName[0]}{attendance.employee.lastName[0]}
              </div>
              <div className="worker-details">
                <h3>{attendance.employee.firstName} {attendance.employee.lastName}</h3>
                <p className="employee-id">ID: {attendance.employee.employeeId}</p>
                <div className="certifications">
                  {attendance.employee.certifications.map(cert => (
                    <span key={cert} className={`cert-badge ${cert}`}>
                      {cert === 'driver' ? '🚗' : cert === 'sprayer' ? '🧴' : '🎖️'}
                    </span>
                  ))}
                </div>
                {attendance.employee.score !== undefined && (
                  <div className="worker-score">
                    <span className="score-badge">⭐ {attendance.employee.score}</span>
                    <span className="score-details">
                      {attendance.employee.completedShifts}/{attendance.employee.totalShifts} shifts | ⭐ {attendance.employee.averageRating}
                    </span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="attendance-actions">
              <div className="status-buttons">
                <button 
                  className={getStatusButtonClass(attendance.status, 'present')}
                  onClick={() => updateAttendance(attendance.id, 'present')}
                >
                  ✅ Present
                </button>
                <button 
                  className={getStatusButtonClass(attendance.status, 'late')}
                  onClick={() => updateAttendance(attendance.id, 'late')}
                >
                  ⏰ Late
                </button>
                <button 
                  className={getStatusButtonClass(attendance.status, 'absent')}
                  onClick={() => updateAttendance(attendance.id, 'absent')}
                >
                  ❌ Absent
                </button>
              </div>
              {attendance.checkInTime && (
                <p className="checkin-time">
                  Checked in: {new Date(attendance.checkInTime).toLocaleTimeString()}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="summary-bar">
        <div className="summary-item">
          <span className="summary-label">Present:</span>
          <span className="summary-value present">{state.attendance.filter(a => a.status === 'present').length}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Late:</span>
          <span className="summary-value late">{state.attendance.filter(a => a.status === 'late').length}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Absent:</span>
          <span className="summary-value absent">{state.attendance.filter(a => a.status === 'absent').length}</span>
        </div>
      </div>
    </div>
  );
};

export default AttendanceCheckIn;

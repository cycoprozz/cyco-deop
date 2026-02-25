import React from 'react';
import { useApp } from '../context/AppContext';

const AssignmentGenerator: React.FC = () => {
  const { 
    state, 
    dispatch, 
    getPresentWorkers, 
    getCertifiedDrivers, 
    getCertifiedSprayers,
    getAvailableTrucks,
    autoAssignWorkers 
  } = useApp();

  const presentWorkers = getPresentWorkers();
  const certifiedDrivers = getCertifiedDrivers();
  const certifiedSprayers = getCertifiedSprayers();
  const availableTrucks = getAvailableTrucks();

  const handleAutoAssign = () => {
    autoAssignWorkers();
  };

  const handleClearAssignments = () => {
    dispatch({ type: 'SET_ASSIGNMENTS', payload: [] });
  };

  return (
    <div className="assignment-generator">
      <div className="section-header">
        <h2>🚛 Truck Assignment Generator</h2>
        <p>Automatically assign workers to trucks based on certifications and seniority</p>
      </div>

      <div className="info-cards">
        <div className="info-card">
          <div className="info-value">{presentWorkers.length}</div>
          <div className="info-label">Present Workers</div>
        </div>
        <div className="info-card driver">
          <div className="info-value">{certifiedDrivers.length}</div>
          <div className="info-label">Certified Drivers</div>
        </div>
        <div className="info-card sprayer">
          <div className="info-value">{certifiedSprayers.length}</div>
          <div className="info-label">Certified Sprayers</div>
        </div>
        <div className="info-card trucks">
          <div className="info-value">{availableTrucks.length}</div>
          <div className="info-label">Available Trucks</div>
        </div>
      </div>

      <div className="assignment-rules">
        <h3>📋 Assignment Rules</h3>
        <ul>
          <li>✅ Only certified drivers can be assigned as Driver</li>
          <li>✅ Only trained sprayers can be assigned as Sprayer</li>
          <li>✅ Workers with both certifications can be assigned to either role</li>
          <li>✅ Assignments prioritize senior workers first</li>
          <li>✅ One worker per truck at a time</li>
        </ul>
      </div>

      <div className="assignment-actions">
        <button 
          className="btn btn-primary"
          onClick={handleAutoAssign}
          disabled={certifiedDrivers.length === 0 || certifiedSprayers.length === 0 || availableTrucks.length === 0}
        >
          🤖 Auto-Assign Workers
        </button>
        <button 
          className="btn btn-secondary"
          onClick={handleClearAssignments}
        >
          🗑️ Clear All Assignments
        </button>
      </div>

      {state.assignments.length > 0 && (
        <div className="current-assignments">
          <h3>Current Assignments ({state.assignments.length})</h3>
          <div className="assignments-list">
            {state.assignments.map((assignment, index) => (
              <div key={assignment.id} className="assignment-item">
                <span className="assignment-number">{index + 1}</span>
                <div className="assignment-details">
                  <strong>Truck {assignment.truck.truckNumber}</strong>
                  <span>📍 {assignment.spotLocation.spotCode}</span>
                </div>
                <div className="assignment-roles">
                  <div className="role-driver">
                    🚗 Driver: {assignment.driver ? assignment.driver.firstName + ' ' + assignment.driver.lastName : '—'}
                  </div>
                  <div className="role-sprayer">
                    🧴 Sprayer: {assignment.sprayer ? assignment.sprayer.firstName + ' ' + assignment.sprayer.lastName : '—'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {certifiedDrivers.length === 0 || certifiedSprayers.length === 0 ? (
        <div className="warning-message">
          ⚠️ Cannot auto-assign: Need at least one certified driver and one certified sprayer.
          Please ensure workers are checked in with proper certifications.
        </div>
      ) : null}
    </div>
  );
};

export default AssignmentGenerator;

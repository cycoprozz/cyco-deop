import React from 'react';
import { useApp } from '../context/AppContext';
import { mockPadLocations } from '../data/mockData';

const PadManagement: React.FC = () => {
  const { state, dispatch } = useApp();

  const selectPad = (padId: number) => {
    const pad = mockPadLocations.find(p => p.id === padId);
    dispatch({ type: 'SET_SELECTED_PAD', payload: pad || null });
  };

  const toggleSpotAvailability = (padId: number, spotId: number) => {
    dispatch({ 
      type: 'TOGGLE_SPOT_AVAILABILITY', 
      payload: { padId, spotId } 
    });
  };

  const getSpotIcon = (spotType: string) => {
    return spotType === 'truck' ? '🚛' : '✈️';
  };

  const getSpotStatus = (spot: any) => {
    const assignment = state.assignments.find(a => a.spotLocation.id === spot.id);
    if (assignment) {
      return { assigned: true, assignment };
    }
    return { assigned: false, available: spot.isAvailable };
  };

  return (
    <div className="pad-management">
      <div className="section-header">
        <h2>📍 Pad & Spot Management</h2>
        <p>Manage pad locations and track spot availability</p>
      </div>

      <div className="pad-tabs">
        {mockPadLocations.map(pad => (
          <button
            key={pad.id}
            className={`pad-tab ${state.selectedPad?.id === pad.id ? 'active' : ''}`}
            onClick={() => selectPad(pad.id)}
          >
            {pad.name}
          </button>
        ))}
      </div>

      {state.selectedPad && (
        <div className="pad-content">
          <div className="pad-info">
            <h3>{state.selectedPad.name}</h3>
            <p>{state.selectedPad.description}</p>
            <p>Total Spots: {state.selectedPad.spots.length}</p>
          </div>

          <div className="spot-legend">
            <div className="legend-item">
              <span className="legend-icon">🚛</span>
              <span>Truck Spot</span>
            </div>
            <div className="legend-item">
              <span className="legend-icon">✈️</span>
              <span>Plane Spot</span>
            </div>
            <div className="legend-item">
              <span className="legend-color available"></span>
              <span>Available</span>
            </div>
            <div className="legend-item">
              <span className="legend-color occupied"></span>
              <span>Occupied</span>
            </div>
          </div>

          <div className="spots-grid">
            {state.selectedPad.spots.sort((a, b) => a.sequenceOrder - b.sequenceOrder).map(spot => {
              const status = getSpotStatus(spot);
              return (
                <div 
                  key={spot.id} 
                  className={`spot-card ${spot.spotType} ${status.assigned ? 'occupied' : spot.isAvailable ? 'available' : 'unavailable'}`}
                >
                  <div className="spot-header">
                    <span className="spot-icon">{getSpotIcon(spot.spotType)}</span>
                    <span className="spot-code">{spot.spotCode}</span>
                  </div>
                  <div className="spot-type">
                    {spot.spotType === 'truck' ? 'Truck Position' : 'Plane Position'}
                  </div>
                  <div className="spot-status">
                    {status.assigned ? (
                      <div className="assignment-info">
                        <strong>Assigned:</strong>
                        <span>🚗 {status.assignment.driver?.firstName}</span>
                        <span>🧴 {status.assignment.sprayer?.firstName}</span>
                      </div>
                    ) : (
                      <div className="availability-toggle">
                        <button 
                          className={`toggle-btn ${spot.isAvailable ? 'active' : ''}`}
                          onClick={() => toggleSpotAvailability(state.selectedPad!.id, spot.id)}
                        >
                          {spot.isAvailable ? '✅ Available' : '❌ Unavailable'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="pad-sequence-info">
        <h3>📝 Pad 33 Spot Sequence</h3>
        <p>Operational sequence: Zulu → Victor → Uniform → Tango → Sierra</p>
        <div className="sequence-list">
          <div className="sequence-item">
            <span className="sequence-letter">Z</span>
            <span>Zulu (Z1, Z2, Z3, Z4)</span>
          </div>
          <div className="sequence-item">
            <span className="sequence-letter">V</span>
            <span>Victor (V1, V2, V3, V4)</span>
          </div>
          <div className="sequence-item">
            <span className="sequence-letter">U</span>
            <span>Uniform (U1, U2, U3, U4)</span>
          </div>
          <div className="sequence-item">
            <span className="sequence-letter">T</span>
            <span>Tango (T1, T2, T3, T4)</span>
          </div>
          <div className="sequence-item">
            <span className="sequence-letter">S</span>
            <span>Sierra (S1, S2, S3, S4)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PadManagement;

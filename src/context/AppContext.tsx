import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { 
  Attendance, 
  TruckAssignment, 
  Employee, 
  Truck, 
  PadLocation,
  DashboardStats 
} from '../types';
import { 
  mockAttendance, 
  mockTruckAssignments, 
  mockEmployees,
  mockTrucks,
  mockPadLocations,
  calculateDashboardStats
} from '../data/mockData';

// State interface
interface AppState {
  attendance: Attendance[];
  assignments: TruckAssignment[];
  currentUser: any;
  dashboardStats: DashboardStats;
  selectedPad: PadLocation | null;
}

// Action types
type AppAction =
  | { type: 'SET_ATTENDANCE'; payload: Attendance[] }
  | { type: 'UPDATE_ATTENDANCE'; payload: { id: number; status: Attendance['status'] } }
  | { type: 'SET_ASSIGNMENTS'; payload: TruckAssignment[] }
  | { type: 'ADD_ASSIGNMENT'; payload: TruckAssignment }
  | { type: 'UPDATE_ASSIGNMENT'; payload: TruckAssignment }
  | { type: 'REMOVE_ASSIGNMENT'; payload: number }
  | { type: 'SET_CURRENT_USER'; payload: any }
  | { type: 'SET_SELECTED_PAD'; payload: PadLocation | null }
  | { type: 'TOGGLE_SPOT_AVAILABILITY'; payload: { padId: number; spotId: number } };

// Initial state
const initialState: AppState = {
  attendance: mockAttendance,
  assignments: mockTruckAssignments,
  currentUser: { id: 1, username: 'supervisor', role: 'supervisor' },
  dashboardStats: calculateDashboardStats(mockAttendance, mockTruckAssignments),
  selectedPad: mockPadLocations[0], // Default to Pad 33
};

// Reducer
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_ATTENDANCE':
      return {
        ...state,
        attendance: action.payload,
        dashboardStats: calculateDashboardStats(action.payload, state.assignments),
      };
    
    case 'UPDATE_ATTENDANCE': {
      const updatedAttendance = state.attendance.map(a => 
        a.id === action.payload.id 
          ? { 
              ...a, 
              status: action.payload.status,
              checkInTime: action.payload.status !== 'absent' ? new Date().toISOString() : undefined
            }
          : a
      );
      return {
        ...state,
        attendance: updatedAttendance,
        dashboardStats: calculateDashboardStats(updatedAttendance, state.assignments),
      };
    }
    
    case 'SET_ASSIGNMENTS':
      return {
        ...state,
        assignments: action.payload,
        dashboardStats: calculateDashboardStats(state.attendance, action.payload),
      };
    
    case 'ADD_ASSIGNMENT': {
      const newAssignments = [...state.assignments, action.payload];
      return {
        ...state,
        assignments: newAssignments,
        dashboardStats: calculateDashboardStats(state.attendance, newAssignments),
      };
    }
    
    case 'UPDATE_ASSIGNMENT': {
      const updatedAssignments = state.assignments.map(a => 
        a.id === action.payload.id ? action.payload : a
      );
      return {
        ...state,
        assignments: updatedAssignments,
        dashboardStats: calculateDashboardStats(state.attendance, updatedAssignments),
      };
    }
    
    case 'REMOVE_ASSIGNMENT': {
      const filteredAssignments = state.assignments.filter(a => a.id !== action.payload);
      return {
        ...state,
        assignments: filteredAssignments,
        dashboardStats: calculateDashboardStats(state.attendance, filteredAssignments),
      };
    }
    
    case 'SET_CURRENT_USER':
      return { ...state, currentUser: action.payload };
    
    case 'SET_SELECTED_PAD':
      return { ...state, selectedPad: action.payload };
    
    case 'TOGGLE_SPOT_AVAILABILITY': {
      const { padId, spotId } = action.payload;
      const updatedPads = mockPadLocations.map(pad => {
        if (pad.id === padId) {
          return {
            ...pad,
            spots: pad.spots.map(spot => 
              spot.id === spotId ? { ...spot, isAvailable: !spot.isAvailable } : spot
            ),
          };
        }
        return pad;
      });
      // Update selected pad if it matches
      const selectedPad = state.selectedPad?.id === padId 
        ? updatedPads.find(p => p.id === padId) || null 
        : state.selectedPad;
      return { ...state, selectedPad };
    }
    
    default:
      return state;
  }
}

// Context
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  // Helper functions
  getPresentWorkers: () => Employee[];
  getCertifiedDrivers: () => Employee[];
  getCertifiedSprayers: () => Employee[];
  getAvailableTrucks: () => Truck[];
  getAvailableSpots: () => any[];
  autoAssignWorkers: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider component
export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Helper functions
  const getPresentWorkers = (): Employee[] => {
    const presentAttendance = state.attendance.filter(
      a => a.status === 'present' || a.status === 'late'
    );
    return presentAttendance.map(a => a.employee);
  };

  const getCertifiedDrivers = (): Employee[] => {
    return getPresentWorkers().filter(emp => 
      emp.certifications.includes('driver') || emp.certifications.includes('both')
    );
  };

  const getCertifiedSprayers = (): Employee[] => {
    return getPresentWorkers().filter(emp => 
      emp.certifications.includes('sprayer') || emp.certifications.includes('both')
    );
  };

  const getAvailableTrucks = (): Truck[] => {
    const assignedTruckIds = state.assignments.map(a => a.truck.id);
    return mockTrucks.filter(t => !assignedTruckIds.includes(t.id));
  };

  const getAvailableSpots = () => {
    if (!state.selectedPad) return [];
    const assignedSpotIds = state.assignments.map(a => a.spotLocation.id);
    return state.selectedPad.spots.filter(
      spot => spot.spotType === 'truck' && !assignedSpotIds.includes(spot.id) && spot.isAvailable
    );
  };

  const autoAssignWorkers = () => {
    // Smart auto-assignment algorithm
    const drivers = getCertifiedDrivers().sort((a, b) => b.seniorityLevel - a.seniorityLevel);
    const sprayers = getCertifiedSprayers().sort((a, b) => b.seniorityLevel - a.seniorityLevel);
    const availableTrucks = getAvailableTrucks();
    const availableSpots = getAvailableSpots();

    const newAssignments: TruckAssignment[] = [];
    let driverIndex = 0;
    let sprayerIndex = 0;

    availableTrucks.forEach((truck, index) => {
      if (driverIndex < drivers.length && sprayerIndex < sprayers.length && index < availableSpots.length) {
        const assignment: TruckAssignment = {
          id: Date.now() + index,
          truck: truck,
          spotLocation: availableSpots[index],
          driver: drivers[driverIndex],
          sprayer: sprayers[sprayerIndex],
          status: 'assigned',
        };
        newAssignments.push(assignment);
        driverIndex++;
        sprayerIndex++;
      }
    });

    dispatch({ type: 'SET_ASSIGNMENTS', payload: newAssignments });
  };

  const value: AppContextType = {
    state,
    dispatch,
    getPresentWorkers,
    getCertifiedDrivers,
    getCertifiedSprayers,
    getAvailableTrucks,
    getAvailableSpots,
    autoAssignWorkers,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

// Custom hook
export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

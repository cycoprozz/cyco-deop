// Core Types for Airport Deicing Operations App

export type UserRole = 'supervisor' | 'team_lead' | 'worker';
export type AttendanceStatus = 'present' | 'late' | 'absent' | 'excused';
export type WorkerCertification = 'driver' | 'sprayer' | 'both';
export type WorkerStatus = 'active' | 'off_duty' | 'terminated';
export type TruckStatus = 'available' | 'in_use' | 'maintenance' | 'out_of_service';
export type AssignmentStatus = 'assigned' | 'ready' | 'in_progress' | 'completed' | 'delayed' | 'cancelled';
export type OperationStatus = 'planning' | 'in_progress' | 'completed' | 'cancelled';
export type RoleType = 'driver' | 'sprayer';
export type SpotType = 'truck' | 'plane' | 'mixed';

export interface User {
  id: number;
  username: string;
  email: string;
  role: UserRole;
}

export interface Employee {
  id: number;
  employeeId: string;
  firstName: string;
  lastName: string;
  phone?: string;
  email?: string;
  seniorityLevel: number;
  certifications: WorkerCertification[];
  status: WorkerStatus;
  score: number; // Worker performance score
  totalShifts: number;
  completedShifts: number;
  lateCount: number;
  averageRating: number;
}

export interface Certification {
  id: number;
  name: string;
  description?: string;
}

export interface Shift {
  id: number;
  name: string;
  startTime: string;
  endTime: string;
}

export interface PadLocation {
  id: number;
  name: string;
  code: string;
  description?: string;
  spots: SpotLocation[];
}

export interface SpotLocation {
  id: number;
  padId: number;
  spotCode: string;
  spotType: SpotType;
  sequenceOrder: number;
  isAvailable: boolean;
  truckSlot?: string; // Truck slot identifier for this spot
}

export interface Truck {
  id: number;
  truckNumber: string;
  model?: string;
  capacityGallons?: number;
  status: TruckStatus;
}

export interface DailyOperation {
  id: number;
  operationDate: string;
  shift: Shift;
  status: OperationStatus;
  notes?: string;
}

export interface Attendance {
  id: number;
  employee: Employee;
  status: AttendanceStatus;
  checkInTime?: string;
  notes?: string;
}

export interface TruckAssignment {
  id: number;
  truck: Truck;
  spotLocation: SpotLocation;
  driver?: Employee;
  sprayer?: Employee;
  status: AssignmentStatus;
  scheduledStart?: string;
  actualStart?: string;
  actualEnd?: string;
  notes?: string;
}

export interface DashboardStats {
  totalWorkers: number;
  presentWorkers: number;
  lateWorkers: number;
  absentWorkers: number;
  activeTrucks: number;
  unassignedWorkers: number;
  unassignedTrucks: number;
}

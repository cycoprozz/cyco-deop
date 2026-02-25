import { 
  Employee, 
  Truck, 
  PadLocation, 
  SpotLocation, 
  Attendance, 
  TruckAssignment,
  DailyOperation,
  Shift,
  DashboardStats
} from '../types';

// Mock Shifts
export const mockShifts: Shift[] = [
  { id: 1, name: 'Morning Shift', startTime: '06:00', endTime: '14:00' },
  { id: 2, name: 'Evening Shift', startTime: '14:00', endTime: '22:00' },
  { id: 3, name: 'Night Shift', startTime: '22:00', endTime: '06:00' },
];

// Mock Employees
export const mockEmployees: Employee[] = [
  {
    id: 1,
    employeeId: 'EMP001',
    firstName: 'John',
    lastName: 'Smith',
    phone: '555-0101',
    email: 'john.smith@airport.com',
    seniorityLevel: 5,
    certifications: ['driver', 'sprayer'],
    status: 'active',
    score: 95,
    totalShifts: 150,
    completedShifts: 148,
    lateCount: 2,
    averageRating: 4.8
  },
  {
    id: 2,
    employeeId: 'EMP002',
    firstName: 'Jane',
    lastName: 'Doe',
    phone: '555-0102',
    email: 'jane.doe@airport.com',
    seniorityLevel: 4,
    certifications: ['sprayer'],
    status: 'active',
    score: 88,
    totalShifts: 120,
    completedShifts: 115,
    lateCount: 5,
    averageRating: 4.5
  },
  {
    id: 3,
    employeeId: 'EMP003',
    firstName: 'Michael',
    lastName: 'Johnson',
    phone: '555-0103',
    email: 'michael.johnson@airport.com',
    seniorityLevel: 3,
    certifications: ['driver'],
    status: 'active',
    score: 82,
    totalShifts: 90,
    completedShifts: 85,
    lateCount: 5,
    averageRating: 4.2
  },
  {
    id: 4,
    employeeId: 'EMP004',
    firstName: 'Sarah',
    lastName: 'Williams',
    phone: '555-0104',
    email: 'sarah.williams@airport.com',
    seniorityLevel: 4,
    certifications: ['both'],
    status: 'active',
    score: 91,
    totalShifts: 130,
    completedShifts: 128,
    lateCount: 2,
    averageRating: 4.6
  },
  {
    id: 5,
    employeeId: 'EMP005',
    firstName: 'Robert',
    lastName: 'Brown',
    phone: '555-0105',
    email: 'robert.brown@airport.com',
    seniorityLevel: 2,
    certifications: ['driver'],
    status: 'active',
    score: 75,
    totalShifts: 60,
    completedShifts: 55,
    lateCount: 5,
    averageRating: 3.9
  },
  {
    id: 6,
    employeeId: 'EMP006',
    firstName: 'Emily',
    lastName: 'Davis',
    phone: '555-0106',
    email: 'emily.davis@airport.com',
    seniorityLevel: 3,
    certifications: ['sprayer'],
    status: 'active',
    score: 85,
    totalShifts: 85,
    completedShifts: 82,
    lateCount: 3,
    averageRating: 4.3
  },
  {
    id: 7,
    employeeId: 'EMP007',
    firstName: 'David',
    lastName: 'Miller',
    phone: '555-0107',
    email: 'david.miller@airport.com',
    seniorityLevel: 5,
    certifications: ['both'],
    status: 'active',
    score: 97,
    totalShifts: 180,
    completedShifts: 178,
    lateCount: 2,
    averageRating: 4.9
  },
  {
    id: 8,
    employeeId: 'EMP008',
    firstName: 'Lisa',
    lastName: 'Wilson',
    phone: '555-0108',
    email: 'lisa.wilson@airport.com',
    seniorityLevel: 1,
    certifications: ['sprayer'],
    status: 'active',
    score: 70,
    totalShifts: 25,
    completedShifts: 22,
    lateCount: 3,
    averageRating: 3.7
  },
  {
    id: 9,
    employeeId: 'EMP009',
    firstName: 'James',
    lastName: 'Taylor',
    phone: '555-0109',
    email: 'james.taylor@airport.com',
    seniorityLevel: 2,
    certifications: ['driver'],
    status: 'active',
    score: 78,
    totalShifts: 55,
    completedShifts: 50,
    lateCount: 5,
    averageRating: 4.0
  },
  {
    id: 10,
    employeeId: 'EMP010',
    firstName: 'Jennifer',
    lastName: 'Anderson',
    phone: '555-0110',
    email: 'jennifer.anderson@airport.com',
    seniorityLevel: 3,
    certifications: ['both'],
    status: 'active',
    score: 89,
    totalShifts: 95,
    completedShifts: 92,
    lateCount: 3,
    averageRating: 4.5
  },
  {
    id: 11,
    employeeId: 'EMP011',
    firstName: 'Thomas',
    lastName: 'Martinez',
    phone: '555-0111',
    email: 'thomas.martinez@airport.com',
    seniorityLevel: 1,
    certifications: ['sprayer'],
    status: 'active',
    score: 72,
    totalShifts: 20,
    completedShifts: 18,
    lateCount: 2,
    averageRating: 3.8
  },
  {
    id: 12,
    employeeId: 'EMP012',
    firstName: 'Patricia',
    lastName: 'Garcia',
    phone: '555-0112',
    email: 'patricia.garcia@airport.com',
    seniorityLevel: 4,
    certifications: ['driver'],
    status: 'active',
    score: 92,
    totalShifts: 140,
    completedShifts: 138,
    lateCount: 2,
    averageRating: 4.7
  },
];

// Mock Trucks
export const mockTrucks: Truck[] = [
  { id: 1, truckNumber: 'Z1', model: 'Deicer 3000', capacityGallons: 3000, status: 'available' },
  { id: 2, truckNumber: 'Z3', model: 'Deicer 3000', capacityGallons: 3000, status: 'available' },
  { id: 3, truckNumber: 'V1', model: 'Deicer 2500', capacityGallons: 2500, status: 'available' },
  { id: 4, truckNumber: 'V3', model: 'Deicer 2500', capacityGallons: 2500, status: 'available' },
  { id: 5, truckNumber: 'U1', model: 'Deicer 3000', capacityGallons: 3000, status: 'available' },
  { id: 6, truckNumber: 'U3', model: 'Deicer 3000', capacityGallons: 3000, status: 'available' },
  { id: 7, truckNumber: 'T1', model: 'Deicer 2500', capacityGallons: 2500, status: 'available' },
  { id: 8, truckNumber: 'T3', model: 'Deicer 2500', capacityGallons: 2500, status: 'available' },
  { id: 9, truckNumber: 'S1', model: 'Deicer 3000', capacityGallons: 3000, status: 'available' },
  { id: 10, truckNumber: 'S3', model: 'Deicer 3000', capacityGallons: 3000, status: 'available' },
];

// Generate Pad 33 Spots (Zulu, Victor, Uniform, Tango, Sierra sequences)
const generatePad33Spots = (): SpotLocation[] => {
  const sequences = [
    { prefix: 'Z', name: 'Zulu' },
    { prefix: 'V', name: 'Victor' },
    { prefix: 'U', name: 'Uniform' },
    { prefix: 'T', name: 'Tango' },
    { prefix: 'S', name: 'Sierra' },
  ];
  
  const spots: SpotLocation[] = [];
  let spotId = 1;
  
  sequences.forEach((seq, seqIndex) => {
    // Odd spots (1, 3) are for trucks - add truck slot identifier
    [1, 3].forEach(spotNum => {
      spots.push({
        id: spotId++,
        padId: 1,
        spotCode: `${seq.prefix}${spotNum}`,
        spotType: 'truck',
        sequenceOrder: seqIndex * 2 + (spotNum === 1 ? 0 : 1),
        isAvailable: true,
        truckSlot: `${seq.prefix}${spotNum}`, // Truck slot identifier
      });
    });
    
    // Even spots (2, 4) are for planes
    [2, 4].forEach(spotNum => {
      spots.push({
        id: spotId++,
        padId: 1,
        spotCode: `${seq.prefix}${spotNum}`,
        spotType: 'plane',
        sequenceOrder: seqIndex * 2 + (spotNum === 2 ? 1 : 2),
        isAvailable: true,
        truckSlot: undefined, // No truck slot for plane positions
      });
    });
  });
  
  return spots;
};

// Mock Pad Locations
export const mockPadLocations: PadLocation[] = [
  {
    id: 1,
    name: 'Pad 33',
    code: 'PAD33',
    description: 'Main deicing pad with multiple positions',
    spots: generatePad33Spots(),
  },
  {
    id: 2,
    name: 'Pad 6 South',
    code: 'PAD6S',
    description: 'Secondary deicing pad',
    spots: [
      { id: 101, padId: 2, spotCode: 'A1', spotType: 'truck', sequenceOrder: 1, isAvailable: true, truckSlot: 'A1' },
      { id: 102, padId: 2, spotCode: 'A2', spotType: 'plane', sequenceOrder: 2, isAvailable: true },
      { id: 103, padId: 2, spotCode: 'B1', spotType: 'truck', sequenceOrder: 3, isAvailable: true, truckSlot: 'B1' },
      { id: 104, padId: 2, spotCode: 'B2', spotType: 'plane', sequenceOrder: 4, isAvailable: true },
    ],
  },
];

// Mock Daily Operation
export const mockDailyOperation: DailyOperation = {
  id: 1,
  operationDate: new Date().toISOString().split('T')[0],
  shift: mockShifts[0],
  status: 'planning',
};

// Mock Attendance (initially all absent)
export const mockAttendance: Attendance[] = mockEmployees.map(emp => ({
  id: emp.id,
  employee: emp,
  status: 'absent' as const,
  checkInTime: undefined,
}));

// Mock Truck Assignments (initially empty)
export const mockTruckAssignments: TruckAssignment[] = [];

// Calculate Dashboard Stats
export const calculateDashboardStats = (
  attendance: Attendance[], 
  assignments: TruckAssignment[]
): DashboardStats => {
  const presentWorkers = attendance.filter(a => a.status === 'present').length;
  const lateWorkers = attendance.filter(a => a.status === 'late').length;
  const absentWorkers = attendance.filter(a => a.status === 'absent').length;
  
  const assignedWorkers = new Set([
    ...assignments.map(a => a.driver?.id).filter(Boolean),
    ...assignments.map(a => a.sprayer?.id).filter(Boolean),
  ]).size;
  
  return {
    totalWorkers: attendance.length,
    presentWorkers,
    lateWorkers,
    absentWorkers,
    activeTrucks: assignments.length,
    unassignedWorkers: presentWorkers + lateWorkers - assignedWorkers,
    unassignedTrucks: mockTrucks.length - assignments.length,
  };
};

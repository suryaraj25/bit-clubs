export type Role = 'super_admin' | 'club_admin' | 'student';

export interface User {
  id: string;
  username: string; // roll number for students
  name: string;
  role: Role;
  department?: string;
  batch?: string;
  phone?: string; // Added phone number
  clubId?: string; // For club admins
  joinedClubIds?: string[]; // For students
  points?: number;
  badges?: string[];
}

export interface Club {
  id: string;
  name: string;
  username: string;
  category: string;
  description: string;
  vision: string;
  mission: string;
  logoUrl: string;
  foundedYear?: string;
  memberCount?: number;
  facultyCoordinators: Coordinator[];
  studentBearers: StudentBearer[];
}

export interface Coordinator {
  name: string;
  role: string;
  dept: string;
  image: string;
}

export interface StudentBearer {
  name: string;
  role: string;
  dept: string;
}

export interface Event {
  id: string;
  clubId: string;
  name: string;
  date: string;
  endDate?: string;
  time?: string;
  venue: string;
  description: string;
  objectives: string[];
  rounds?: string[];
  status: 'Upcoming' | 'Live' | 'Completed';
  otp?: string; // For attendance
  otpExpiry?: number; // Timestamp for when OTP expires
  posterUrl: string;
  registeredCount: number;
}

export interface Registration {
  eventId: string;
  studentId: string;
  status: 'Registered' | 'Attended' | 'Missed';
  otpEntered?: boolean;
  registeredAt: string;
}

export interface Report {
  id: string;
  eventId: string;
  clubId: string;
  clubName: string;
  eventName: string;
  date: string;
  summary: string;
  outcome: string;
  status: 'Submitted' | 'Approved' | 'Rejected';
  feedback?: string; // Admin feedback on report
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  target: 'all' | 'students' | 'admins';
  author: string;
}

export interface Feedback {
  id: string;
  eventId: string;
  studentId: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Reward {
  id: string;
  name: string;
  description: string;
  pointsCost: number;
  imageUrl: string;
}

export interface UserReward {
  userId: string;
  rewardId: string;
  redeemedAt: string;
}

export interface MemberProgress {
  userId: string;
  clubId: string;
  points: number;
  badges: string[];
  rank?: number;
}

export interface ActionPlan {
  id: string;
  clubId: string;
  title: string;
  description: string;
  semester: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  submittedAt: string;
}

export interface Budget {
  id: string;
  clubId: string;
  eventId?: string;
  title: string;
  amount: number;
  description: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  submittedAt: string;
}

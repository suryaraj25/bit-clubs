import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Club, Event, Registration, Report, Announcement, Feedback, Reward, UserReward, MemberProgress } from './types';

const API_BASE = window.location.hostname === 'localhost' ? 'http://localhost:5000/api' : '/api';

// Global View Types to handle navigation from Sidebar
export type DashboardView = 'dashboard' | 'events' | 'directory' | 'reports' | 'achievements' | 'schedule' | 'clubs' | 'members' | 'settings' | 'announcements' | 'users' | 'rewards';

export interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'error' | 'info';
}

interface AppState {
  currentUser: User | null;
  users: User[];
  clubs: Club[];
  events: Event[];
  registrations: Registration[];
  reports: Report[];
  announcements: Announcement[];
  feedbacks: Feedback[];
  rewards: Reward[];
  userRewards: UserReward[];
  memberProgress: MemberProgress[];
  currentView: DashboardView;
  recruitmentOpen: boolean;
  toasts: ToastMessage[];
  token: string | null;
  loading: boolean;
}

interface AppContextType extends AppState {
  login: (username: string, pass: string) => Promise<boolean>;
  logout: () => void;
  setCurrentView: (view: DashboardView) => void;
  registerForEvent: (eventId: string) => void;
  joinClub: (clubId: string) => void;
  markAttendance: (eventId: string, otp: string) => Promise<{ success: boolean; message: string }>;
  generateOtp: (eventId: string) => void;
  addEvent: (event: Event) => void;
  deleteEvent: (id: string) => void;
  updateClubProfile: (clubId: string, data: Partial<Club>) => void;
  submitReport: (report: Report) => void;
  updateReportStatus: (reportId: string, status: 'Approved' | 'Rejected', feedback?: string) => void;
  toggleRecruitment: (isOpen: boolean) => void;
  getClubStats: (clubId: string) => any;
  getEventRegistrations: (eventId: string) => User[];
  getClubMembers: (clubId: string) => User[];
  getMemberProgress: (userId: string, clubId: string) => MemberProgress | undefined;
  getClubLeaderboard: (clubId: string) => (MemberProgress & { userName: string })[];
  addUser: (user: User) => void;
  updateUser: (userId: string, data: Partial<User>) => void;
  deleteUser: (userId: string) => void;
  addClub: (club: Club) => void;
  deleteClub: (clubId: string) => void;
  addAnnouncement: (announcement: Announcement) => void;
  deleteAnnouncement: (id: string) => void;
  submitFeedback: (feedback: Feedback) => void;
  redeemReward: (rewardId: string) => { success: boolean; message: string };
  showToast: (text: string, type?: 'success' | 'error' | 'info') => void;
  hideToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Helper for authenticated API calls
const apiFetch = async (url: string, options: RequestInit = {}, token?: string | null) => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  const res = await fetch(`${API_BASE}${url}`, { ...options, headers });
  return res;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(localStorage.getItem('bit_token'));
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [clubs, setClubs] = useState<Club[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [userRewards, setUserRewards] = useState<UserReward[]>([]);
  const [memberProgress, setMemberProgress] = useState<MemberProgress[]>([]);
  const [currentView, setCurrentView] = useState<DashboardView>('dashboard');
  const [recruitmentOpen, setRecruitmentOpen] = useState(true);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [loading, setLoading] = useState(false);

  // Load all data when token changes (after login)
  const loadData = async (authToken: string, user: User) => {
    try {
      const [clubsRes, eventsRes, announcementsRes, rewardsRes] = await Promise.all([
        apiFetch('/clubs', {}, authToken),
        apiFetch('/events', {}, authToken),
        apiFetch('/announcements', {}, authToken),
        apiFetch('/rewards', {}, authToken),
      ]);

      const clubsData = await clubsRes.json();
      const eventsData = await eventsRes.json();
      const announcementsData = await announcementsRes.json();
      const rewardsData = await rewardsRes.json();

      setClubs(clubsData);
      setEvents(eventsData);
      setAnnouncements(announcementsData);
      setRewards(rewardsData);

      // Load role-specific data
      if (user.role === 'super_admin' || user.role === 'club_admin') {
        const [usersRes, reportsRes, feedbackRes] = await Promise.all([
          apiFetch('/users', {}, authToken),
          apiFetch('/reports', {}, authToken),
          apiFetch('/feedback', {}, authToken),
        ]);
        setUsers(await usersRes.json());
        setReports(await reportsRes.json());
        setFeedbacks(await feedbackRes.json());
      }

      if (user.role === 'student') {
        // Load registrations for the student
        const regsRes = await apiFetch('/events/registrations/mine', {}, authToken);
        if (regsRes.ok) {
          setRegistrations(await regsRes.json());
        }
        // Load member progress
        const progressRes = await apiFetch(`/stats/member-progress?userId=${user.id}`, {}, authToken);
        if (progressRes.ok) {
          setMemberProgress(await progressRes.json());
        }
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  // Try to restore session on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('bit_token');
    const savedUser = localStorage.getItem('bit_user');
    if (savedToken && savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setToken(savedToken);
        setCurrentUser(user);
        loadData(savedToken, user);
      } catch {
        localStorage.removeItem('bit_token');
        localStorage.removeItem('bit_user');
      }
    }
  }, []);

  const showToast = (text: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, text, type }]);
    setTimeout(() => hideToast(id), 3000);
  };

  const hideToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const login = async (username: string, pass: string): Promise<boolean> => {
    try {
      const res = await apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password: pass }),
      });

      if (!res.ok) return false;

      const data = await res.json();
      const authToken = data.token;
      const user = data.user;

      setToken(authToken);
      setCurrentUser(user);
      setCurrentView('dashboard');

      localStorage.setItem('bit_token', authToken);
      localStorage.setItem('bit_user', JSON.stringify(user));

      await loadData(authToken, user);
      return true;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setToken(null);
    setCurrentView('dashboard');
    setUsers([]);
    setClubs([]);
    setEvents([]);
    setRegistrations([]);
    setReports([]);
    setAnnouncements([]);
    setFeedbacks([]);
    setRewards([]);
    setUserRewards([]);
    setMemberProgress([]);
    localStorage.removeItem('bit_token');
    localStorage.removeItem('bit_user');
  };

  const registerForEvent = async (eventId: string) => {
    if (!currentUser || !token) return;
    try {
      const res = await apiFetch(`/events/${eventId}/register`, { method: 'POST' }, token);
      if (res.ok) {
        const reg = await res.json();
        setRegistrations([...registrations, reg]);
        setEvents(events.map(e => e.id === eventId ? { ...e, registeredCount: e.registeredCount + 1 } : e));
      }
    } catch (error) {
      console.error('Registration error:', error);
    }
  };

  const joinClub = async (clubId: string) => {
    if (!currentUser || !token) return;
    try {
      const res = await apiFetch(`/clubs/${clubId}/join`, { method: 'POST' }, token);
      if (res.ok) {
        const updatedUser = await res.json();
        setCurrentUser(updatedUser);
        localStorage.setItem('bit_user', JSON.stringify(updatedUser));
        setUsers(users.map(u => u.id === currentUser.id ? updatedUser : u));
        setClubs(clubs.map(c => c.id === clubId ? { ...c, memberCount: (c.memberCount || 0) + 1 } : c));
      }
    } catch (error) {
      console.error('Join club error:', error);
    }
  };

  const generateOtp = async (eventId: string) => {
    if (!token) return;
    try {
      const res = await apiFetch(`/events/${eventId}/otp`, { method: 'POST' }, token);
      if (res.ok) {
        const data = await res.json();
        setEvents(events.map(e => e.id === eventId ? { ...e, otp: data.otp, otpExpiry: data.otpExpiry } : e));
      }
    } catch (error) {
      console.error('OTP generation error:', error);
    }
  };

  const markAttendance = async (eventId: string, otpInput: string): Promise<{ success: boolean; message: string }> => {
    if (!currentUser || !token) return { success: false, message: "Not logged in" };
    try {
      const res = await apiFetch(`/events/${eventId}/attendance`, {
        method: 'POST',
        body: JSON.stringify({ otp: otpInput }),
      }, token);
      const data = await res.json();

      if (data.success && data.user) {
        setCurrentUser(data.user);
        localStorage.setItem('bit_user', JSON.stringify(data.user));
        setUsers(users.map(u => u.id === currentUser.id ? data.user : u));
        setRegistrations(registrations.map(r =>
          (r.eventId === eventId && r.studentId === currentUser.id)
            ? { ...r, status: 'Attended', otpEntered: true }
            : r
        ));
      }
      return { success: data.success, message: data.message };
    } catch (error) {
      return { success: false, message: 'Server error' };
    }
  };

  const addEvent = async (event: Event) => {
    if (!token) return;
    try {
      const res = await apiFetch('/events', {
        method: 'POST',
        body: JSON.stringify(event),
      }, token);
      if (res.ok) {
        const newEvent = await res.json();
        setEvents([...events, newEvent]);
      }
    } catch (error) {
      console.error('Add event error:', error);
    }
  };

  const deleteEvent = async (id: string) => {
    if (!token) return;
    try {
      await apiFetch(`/events/${id}`, { method: 'DELETE' }, token);
      setEvents(events.filter(e => e.id !== id));
    } catch (error) {
      console.error('Delete event error:', error);
    }
  };

  const updateClubProfile = async (clubId: string, data: Partial<Club>) => {
    if (!token) return;
    try {
      const res = await apiFetch(`/clubs/${clubId}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }, token);
      if (res.ok) {
        const updated = await res.json();
        setClubs(clubs.map(c => c.id === clubId ? updated : c));
      }
    } catch (error) {
      console.error('Update club error:', error);
    }
  };

  const submitReport = async (report: Report) => {
    if (!token) return;
    try {
      const res = await apiFetch('/reports', {
        method: 'POST',
        body: JSON.stringify(report),
      }, token);
      if (res.ok) {
        const newReport = await res.json();
        setReports([...reports, newReport]);
      }
    } catch (error) {
      console.error('Submit report error:', error);
    }
  };

  const updateReportStatus = async (reportId: string, status: 'Approved' | 'Rejected', feedback?: string) => {
    if (!token) return;
    try {
      const res = await apiFetch(`/reports/${reportId}/status`, {
        method: 'PUT',
        body: JSON.stringify({ status, feedback }),
      }, token);
      if (res.ok) {
        const updated = await res.json();
        setReports(reports.map(r => r.id === reportId ? updated : r));
      }
    } catch (error) {
      console.error('Update report status error:', error);
    }
  };

  const toggleRecruitment = (isOpen: boolean) => {
    setRecruitmentOpen(isOpen);
  };

  const getClubStats = (clubId: string) => {
    const clubEvents = events.filter(e => e.clubId === clubId);
    const totalParticipants = clubEvents.reduce((acc, curr) => acc + curr.registeredCount, 0);
    const club = clubs.find(c => c.id === clubId);
    return {
      eventCount: clubEvents.length,
      totalParticipants,
      upcoming: clubEvents.filter(e => e.status === 'Upcoming').length,
      members: club?.memberCount || 0
    };
  };

  const getEventRegistrations = (eventId: string) => {
    const regs = registrations.filter(r => r.eventId === eventId);
    const studentIds = regs.map(r => r.studentId);
    return users.filter(u => studentIds.includes(u.id));
  };

  const getClubMembers = (clubId: string) => {
    return users.filter(u => u.role === 'student' && u.joinedClubIds?.includes(clubId));
  };

  const getMemberProgress = (userId: string, clubId: string) => {
    return memberProgress.find(p => p.userId === userId && p.clubId === clubId);
  };

  const getClubLeaderboard = (clubId: string) => {
    return memberProgress
      .filter(p => p.clubId === clubId)
      .map(p => ({
        ...p,
        userName: users.find(u => u.id === p.userId)?.name || 'Unknown'
      }))
      .sort((a, b) => b.points - a.points)
      .map((p, index) => ({ ...p, rank: index + 1 }));
  };

  // User management
  const addUser = async (user: User) => {
    if (!token) return;
    try {
      const res = await apiFetch('/users', {
        method: 'POST',
        body: JSON.stringify(user),
      }, token);
      if (res.ok) {
        const newUser = await res.json();
        setUsers([...users, newUser]);
      }
    } catch (error) {
      console.error('Add user error:', error);
    }
  };

  const updateUser = async (userId: string, data: Partial<User>) => {
    if (!token) return;
    try {
      const res = await apiFetch(`/users/${userId}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }, token);
      if (res.ok) {
        const updated = await res.json();
        setUsers(users.map(u => u.id === userId ? updated : u));
      }
    } catch (error) {
      console.error('Update user error:', error);
    }
  };

  const deleteUser = async (userId: string) => {
    if (!token) return;
    try {
      await apiFetch(`/users/${userId}`, { method: 'DELETE' }, token);
      setUsers(users.filter(u => u.id !== userId));
    } catch (error) {
      console.error('Delete user error:', error);
    }
  };

  const addClub = async (club: Club) => {
    if (!token) return;
    try {
      const res = await apiFetch('/clubs', {
        method: 'POST',
        body: JSON.stringify(club),
      }, token);
      if (res.ok) {
        const newClub = await res.json();
        setClubs([...clubs, newClub]);
      }
    } catch (error) {
      console.error('Add club error:', error);
    }
  };

  const deleteClub = async (clubId: string) => {
    if (!token) return;
    try {
      await apiFetch(`/clubs/${clubId}`, { method: 'DELETE' }, token);
      setClubs(clubs.filter(c => c.id !== clubId));
    } catch (error) {
      console.error('Delete club error:', error);
    }
  };

  const addAnnouncement = async (announcement: Announcement) => {
    if (!token) return;
    try {
      const res = await apiFetch('/announcements', {
        method: 'POST',
        body: JSON.stringify(announcement),
      }, token);
      if (res.ok) {
        const newAnnouncement = await res.json();
        setAnnouncements([newAnnouncement, ...announcements]);
      }
    } catch (error) {
      console.error('Add announcement error:', error);
    }
  };

  const deleteAnnouncement = async (id: string) => {
    if (!token) return;
    try {
      await apiFetch(`/announcements/${id}`, { method: 'DELETE' }, token);
      setAnnouncements(announcements.filter(a => a.id !== id));
    } catch (error) {
      console.error('Delete announcement error:', error);
    }
  };

  const submitFeedback = async (feedback: Feedback) => {
    if (!token) return;
    try {
      const res = await apiFetch('/feedback', {
        method: 'POST',
        body: JSON.stringify(feedback),
      }, token);
      if (res.ok) {
        const newFeedback = await res.json();
        setFeedbacks([...feedbacks, newFeedback]);
      }
    } catch (error) {
      console.error('Submit feedback error:', error);
    }
  };

  const redeemReward = (rewardId: string) => {
    // Synchronous wrapper that triggers async call
    if (!currentUser || currentUser.role !== 'student') return { success: false, message: "Only students can redeem rewards" };
    const reward = rewards.find(r => r.id === rewardId);
    if (!reward) return { success: false, message: "Reward not found" };
    if ((currentUser.points || 0) < reward.pointsCost) return { success: false, message: "Insufficient points" };

    // Fire async call
    (async () => {
      try {
        const res = await apiFetch(`/rewards/${rewardId}/redeem`, { method: 'POST' }, token);
        const data = await res.json();
        if (data.success && data.user) {
          setCurrentUser(data.user);
          localStorage.setItem('bit_user', JSON.stringify(data.user));
          setUsers(users.map(u => u.id === currentUser.id ? data.user : u));
          setUserRewards([...userRewards, { userId: currentUser.id, rewardId, redeemedAt: new Date().toISOString() }]);
        }
      } catch (error) {
        console.error('Redeem error:', error);
      }
    })();

    // Optimistic update
    const updatedUser = { ...currentUser, points: (currentUser.points || 0) - reward.pointsCost };
    setCurrentUser(updatedUser);
    return { success: true, message: `Successfully redeemed ${reward.name}!` };
  };

  return (
    <AppContext.Provider value={{
      currentUser, users, clubs, events, registrations, reports, announcements, feedbacks, rewards, userRewards, memberProgress, currentView, recruitmentOpen, toasts, token, loading,
      login, logout, setCurrentView, registerForEvent, joinClub, markAttendance,
      generateOtp, addEvent, deleteEvent, updateClubProfile, submitReport, updateReportStatus, toggleRecruitment,
      getClubStats, getEventRegistrations, getClubMembers, getMemberProgress, getClubLeaderboard,
      addUser, updateUser, deleteUser, addClub, deleteClub, addAnnouncement, deleteAnnouncement, submitFeedback, redeemReward,
      showToast, hideToast
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

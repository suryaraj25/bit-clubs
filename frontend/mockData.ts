import { Club, Event, User, Registration, Report, Announcement, Reward, MemberProgress, ActionPlan, Budget, Feedback } from './types';

// ... existing MOCK_ANNOUNCEMENTS, MOCK_REWARDS ...

// Member Progress
export const MOCK_MEMBER_PROGRESS: MemberProgress[] = [
  { userId: 'u3', clubId: 'c1', points: 150, badges: ['Bytestart Survivor', 'Quiz Master'] },
  { userId: 'u5', clubId: 'c1', points: 120, badges: ['Code Ninja'] },
  { userId: 'u6', clubId: 'c1', points: 90, badges: ['Bug Hunter'] },
  { userId: 'u3', clubId: 'c3', points: 50, badges: ['Social Warrior'] },
];

// ... existing MOCK_USERS, MOCK_CLUBS, MOCK_EVENTS, MOCK_REGISTRATIONS, MOCK_REPORTS ...

// Announcements
export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'a1',
    title: 'Annual Club Recruitment 2025',
    content: 'The recruitment drive for all technical and cultural clubs is now open. Students can apply through their dashboards.',
    date: '2025-03-01',
    target: 'students',
    author: 'Super Admin'
  },
  {
    id: 'a2',
    title: 'New Report Submission Guidelines',
    content: 'All club admins are requested to follow the new template for event reports starting this month.',
    date: '2025-03-05',
    target: 'admins',
    author: 'Super Admin'
  }
];

// Rewards
export const MOCK_REWARDS: Reward[] = [
  {
    id: 'rew1',
    name: 'BIT Sathy Hoodie',
    description: 'Exclusive BIT Sathy branded hoodie for top performers.',
    pointsCost: 500,
    imageUrl: 'https://picsum.photos/id/1059/200/200'
  },
  {
    id: 'rew2',
    name: 'Tech Workshop Voucher',
    description: 'Free entry to any upcoming paid technical workshop.',
    pointsCost: 200,
    imageUrl: 'https://picsum.photos/id/1073/200/200'
  },
  {
    id: 'rew3',
    name: 'Cafeteria Coupon',
    description: '₹100 voucher for the main cafeteria.',
    pointsCost: 100,
    imageUrl: 'https://picsum.photos/id/1080/200/200'
  }
];

// Users
export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    username: 'parimala',
    name: 'Dr. M. Parimala',
    role: 'super_admin',
  },
  {
    id: 'u2',
    username: 'Code Circle',
    name: 'Code Circle Admin',
    role: 'club_admin',
    clubId: 'c1',
  },
  {
    id: 'u3',
    username: '7376221CS001',
    name: 'Harish Kumar',
    role: 'student',
    department: 'CSE',
    batch: '2022-2026',
    phone: '9876543210',
    points: 150,
    joinedClubIds: ['c1'],
    badges: ['Bytestart Survivor', 'Quiz Master'],
  },
  {
    id: 'u4',
    username: 'Rotaract',
    name: 'Rotaract Admin',
    role: 'club_admin',
    clubId: 'c3',
  },
  // Adding more dummy students for lists
  { id: 'u5', username: '7376221IT002', name: 'Deepa S', role: 'student', department: 'IT', batch: '2022-2026', phone: '9988776655', joinedClubIds: ['c1'], points: 50 },
  { id: 'u6', username: '7376221EC003', name: 'Karthik R', role: 'student', department: 'ECE', batch: '2022-2026', phone: '9123456789', joinedClubIds: ['c1'], points: 20 },
  { id: 'u7', username: '7376221ME004', name: 'Suresh K', role: 'student', department: 'MECH', batch: '2022-2026', phone: '9000000001', joinedClubIds: [], points: 0 },
];

const facultyCoords = [
  { name: 'Dr. Dhanasekar R', role: 'AP Level III', dept: 'EIE', image: '' },
  { name: 'Dr. Nandhini K M', role: 'AP Level III', dept: 'EIE', image: '' }
];

// 24 Clubs Mock Data
export const MOCK_CLUBS: Club[] = [
  {
    id: 'c1',
    name: 'Code Circle',
    username: 'Code Circle',
    category: 'Technical',
    logoUrl: 'https://cdn-icons-png.flaticon.com/512/1005/1005141.png',
    description: 'Ignite Your Passion for Coding. The official hub for budding developers at Bannari Amman Institute of Technology.',
    vision: 'To improve the art of competitive programming skills among the students.',
    mission: 'To create a supportive environment to develop coding skills, analytical thinking, and problem-solving skills together.',
    foundedYear: '2018',
    memberCount: 450,
    facultyCoordinators: facultyCoords,
    studentBearers: [
      { name: 'Hima Shree K', role: 'President', dept: 'AIML' },
      { name: 'Surya Raj S', role: 'Secretary', dept: 'AIML' },
      { name: 'Deepa S', role: 'Vice President', dept: 'IT' },
      { name: 'Karthik R', role: 'Joint Secretary', dept: 'ECE' },
    ],
  },
  { id: 'c2', name: 'Leo Club', username: 'Leo', category: 'Social Service', logoUrl: 'https://cdn-icons-png.flaticon.com/512/1946/1946429.png', description: 'Leadership, Experience, Opportunity.', vision: 'Serve the world.', mission: 'Community service.', foundedYear: '2010', memberCount: 300, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Arjun V', role: 'President', dept: 'MECH' }] },
  { id: 'c3', name: 'Rotaract Club', username: 'Rotaract', category: 'Social Service', logoUrl: 'https://cdn-icons-png.flaticon.com/512/4121/4121044.png', description: 'Fellowship through service.', vision: 'Leadership development.', mission: 'Service above self.', foundedYear: '2005', memberCount: 600, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Priya M', role: 'Secretary', dept: 'CSE' }] },
  { id: 'c4', name: 'Tamil Mandram', username: 'Tamil', category: 'Cultural', logoUrl: 'https://cdn-icons-png.flaticon.com/512/3665/3665968.png', description: 'Celebrating Tamil heritage.', vision: 'Preserve culture.', mission: 'Promote arts.', foundedYear: '1998', memberCount: 800, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Senthil K', role: 'President', dept: 'AGRI' }] },
  { id: 'c5', name: 'Robotics Club', username: 'Robotics', category: 'Technical', logoUrl: 'https://cdn-icons-png.flaticon.com/512/2040/2040946.png', description: 'Building the future.', vision: 'Automation for all.', mission: 'Hands-on learning.', foundedYear: '2015', memberCount: 200, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Vikram S', role: 'Lead', dept: 'MCT' }] },
  { id: 'c6', name: 'English Literary Society', username: 'ELS', category: 'Literary', logoUrl: 'https://cdn-icons-png.flaticon.com/512/3976/3976625.png', description: 'For the love of words.', vision: 'Eloquence.', mission: 'Communication skills.', foundedYear: '2000', memberCount: 350, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Sneha R', role: 'President', dept: 'ENG' }] },
  { id: 'c7', name: 'Fine Arts Club', username: 'FineArts', category: 'Cultural', logoUrl: 'https://cdn-icons-png.flaticon.com/512/10334/10334065.png', description: 'Unleashing creativity.', vision: 'Artistic excellence.', mission: 'Workshops & Expos.', foundedYear: '2012', memberCount: 150, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Rahul G', role: 'Secretary', dept: 'FT' }] },
  { id: 'c8', name: 'Qubate Club', username: 'Qubate', category: 'Literary', logoUrl: 'https://cdn-icons-png.flaticon.com/512/2452/2452206.png', description: 'Quizzing and Debating.', vision: 'Knowledge is power.', mission: 'Intellectual growth.', foundedYear: '2014', memberCount: 180, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Ananya S', role: 'President', dept: 'IT' }] },
  { id: 'c9', name: 'IEEE Student Branch', username: 'IEEE', category: 'Technical', logoUrl: 'https://cdn-icons-png.flaticon.com/512/6062/6062646.png', description: 'Advancing technology.', vision: 'Global standards.', mission: 'Technical excellence.', foundedYear: '2008', memberCount: 400, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Manoj B', role: 'Chair', dept: 'EEE' }] },
  { id: 'c10', name: 'ISTE Chapter', username: 'ISTE', category: 'Technical', logoUrl: 'https://cdn-icons-png.flaticon.com/512/2933/2933190.png', description: 'Technical education.', vision: 'Career development.', mission: 'Staff & Student growth.', foundedYear: '2009', memberCount: 500, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Kavya L', role: 'Secretary', dept: 'CIVIL' }] },
  { id: 'c11', name: 'NSS', username: 'NSS', category: 'Social Service', logoUrl: 'https://cdn-icons-png.flaticon.com/512/9472/9472147.png', description: 'Not Me But You.', vision: 'National service.', mission: 'Social welfare.', foundedYear: '1996', memberCount: 1000, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Suresh M', role: 'Volunteer Lead', dept: 'IT' }] },
  { id: 'c12', name: 'NCC', username: 'NCC', category: 'Social Service', logoUrl: 'https://cdn-icons-png.flaticon.com/512/921/921356.png', description: 'Unity and Discipline.', vision: 'Nation building.', mission: 'Youth development.', foundedYear: '1996', memberCount: 100, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Karthik S', role: 'SUO', dept: 'MECH' }] },
  { id: 'c13', name: 'Music Club', username: 'Music', category: 'Cultural', logoUrl: 'https://cdn-icons-png.flaticon.com/512/3075/3075908.png', description: 'Rhythm and Beats.', vision: 'Musical harmony.', mission: 'Talent hunt.', foundedYear: '2010', memberCount: 120, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Swetha K', role: 'Lead', dept: 'FT' }] },
  { id: 'c14', name: 'Dance Club', username: 'Dance', category: 'Cultural', logoUrl: 'https://cdn-icons-png.flaticon.com/512/3079/3079087.png', description: 'Express through movement.', vision: 'Dance forms.', mission: 'Stage shows.', foundedYear: '2011', memberCount: 200, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Divya P', role: 'Choreographer', dept: 'CSE' }] },
  { id: 'c15', name: 'Photography Club', username: 'Photo', category: 'Cultural', logoUrl: 'https://cdn-icons-png.flaticon.com/512/2985/2985530.png', description: 'Capturing moments.', vision: 'Visual arts.', mission: 'Coverage & Competitions.', foundedYear: '2013', memberCount: 80, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Nitin J', role: 'President', dept: 'ECE' }] },
  { id: 'c16', name: 'Eco Club', username: 'Eco', category: 'Social Service', logoUrl: 'https://cdn-icons-png.flaticon.com/512/2913/2913520.png', description: 'Green Campus.', vision: 'Sustainability.', mission: 'Planting trees.', foundedYear: '2014', memberCount: 150, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Meera R', role: 'Lead', dept: 'AGRI' }] },
  { id: 'c17', name: 'Science Club', username: 'Science', category: 'Technical', logoUrl: 'https://cdn-icons-png.flaticon.com/512/2022/2022299.png', description: 'Explaining the unknown.', vision: 'Scientific temper.', mission: 'Research.', foundedYear: '2016', memberCount: 100, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Arun T', role: 'Secretary', dept: 'BT' }] },
  { id: 'c18', name: 'Maths Club', username: 'Maths', category: 'Technical', logoUrl: 'https://cdn-icons-png.flaticon.com/512/3771/3771278.png', description: 'Calculus and beyond.', vision: 'Analytical skills.', mission: 'Puzzle solving.', foundedYear: '2017', memberCount: 90, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Sanjay V', role: 'President', dept: 'CSE' }] },
  { id: 'c19', name: 'Gender Equity Club', username: 'Gender', category: 'Social Service', logoUrl: 'https://cdn-icons-png.flaticon.com/512/2420/2420063.png', description: 'Equality for all.', vision: 'Safe environment.', mission: 'Awareness.', foundedYear: '2019', memberCount: 200, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Lakshmi N', role: 'President', dept: 'IT' }] },
  { id: 'c20', name: 'Entrepreneurship Dev Cell', username: 'EDC', category: 'Technical', logoUrl: 'https://cdn-icons-png.flaticon.com/512/2405/2405295.png', description: 'Innovate and Lead.', vision: 'Startups.', mission: 'Incubation.', foundedYear: '2008', memberCount: 300, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Harish R', role: 'CEO', dept: 'MBA' }] },
  { id: 'c21', name: 'Aero Club', username: 'Aero', category: 'Technical', logoUrl: 'https://cdn-icons-png.flaticon.com/512/1063/1063376.png', description: 'Sky is the limit.', vision: 'Aeromodelling.', mission: 'Drone tech.', foundedYear: '2015', memberCount: 60, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Akash S', role: 'Lead', dept: 'AERO' }] },
  { id: 'c22', name: 'Auto Club', username: 'Auto', category: 'Technical', logoUrl: 'https://cdn-icons-png.flaticon.com/512/2316/2316499.png', description: 'Engine enthusiasts.', vision: 'Automotive design.', mission: 'Racing events.', foundedYear: '2012', memberCount: 100, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Gokul P', role: 'Lead', dept: 'AUTO' }] },
  { id: 'c23', name: 'Yoga Club', username: 'Yoga', category: 'Social Service', logoUrl: 'https://cdn-icons-png.flaticon.com/512/2647/2647575.png', description: 'Mind and Body.', vision: 'Wellness.', mission: 'Daily practice.', foundedYear: '2015', memberCount: 150, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Anjali D', role: 'Lead', dept: 'BME' }] },
  { id: 'c24', name: 'Radio Club', username: 'Radio', category: 'Technical', logoUrl: 'https://cdn-icons-png.flaticon.com/512/3135/3135764.png', description: 'BIT FM.', vision: 'Broadcasting.', mission: 'Campus news.', foundedYear: '2018', memberCount: 40, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'RJ Varun', role: 'Lead', dept: 'IT' }] },
];

// Events
export const MOCK_EVENTS: Event[] = [
  {
    id: 'e1',
    clubId: 'c1',
    name: "BYTESTART'25",
    date: '2025-01-10',
    time: '09:00 AM',
    venue: 'Main Auditorium',
    description: 'Inauguration of the new club year. A warm welcome to the freshers with an introduction to competitive programming.',
    objectives: ['Welcome new members', 'Outline year plan'],
    status: 'Completed',
    otp: '123456',
    posterUrl: 'https://picsum.photos/id/48/800/400',
    registeredCount: 400,
  },
  {
    id: 'e2',
    clubId: 'c1',
    name: 'CODE WITH CURIOUS',
    date: '2025-02-07',
    endDate: '2025-02-20',
    time: '04:30 PM',
    venue: 'FRC (Fashion Resource Centre)',
    description: 'A 10-day structured competition featuring progressive coding challenges in Python, MySQL, and web development.',
    objectives: ['Enhance problem-solving', 'Team collaboration', 'Real-world coding'],
    rounds: ['Elimination', 'Wildcard', 'Grand Finale'],
    status: 'Live',
    posterUrl: 'https://picsum.photos/id/60/800/400',
    registeredCount: 150,
  },
  {
    id: 'e3',
    clubId: 'c1',
    name: 'FRONTEND FRENZY 3.0',
    date: '2025-03-15',
    time: '09:00 AM',
    venue: 'Lab 1',
    description: '2-Day Frontend + Hackathon using React and Tailwind.',
    objectives: ['Master UI/UX', 'Build responsive apps'],
    status: 'Upcoming',
    posterUrl: 'https://picsum.photos/id/180/800/400',
    registeredCount: 120,
  },
  {
    id: 'e4',
    clubId: 'c2',
    name: 'Blood Donation Camp',
    date: '2025-02-25',
    time: '10:00 AM',
    venue: 'Health Centre',
    description: 'Annual blood donation drive in association with GH Erode.',
    objectives: ['Social Welfare', 'Health Awareness'],
    status: 'Upcoming',
    posterUrl: 'https://picsum.photos/id/338/800/400',
    registeredCount: 50,
  },
  {
    id: 'e5',
    clubId: 'c4',
    name: 'Pongal Vizha',
    date: '2025-01-14',
    time: '08:00 AM',
    venue: 'Playground',
    description: 'Traditional celebration with rural sports and cultural performances.',
    objectives: ['Cultural Heritage'],
    status: 'Completed',
    posterUrl: 'https://picsum.photos/id/400/800/400',
    registeredCount: 1200,
  },
  {
    id: 'e6',
    clubId: 'c3',
    name: 'Marathon 2025',
    date: '2025-04-10',
    time: '06:00 AM',
    venue: 'Main Ground',
    description: 'Run for a cause - Cancer Awareness.',
    objectives: ['Fitness', 'Social Awareness'],
    status: 'Upcoming',
    posterUrl: 'https://picsum.photos/id/469/800/400',
    registeredCount: 300,
  }
];

// Registrations
export const MOCK_REGISTRATIONS: Registration[] = [
  {
    eventId: 'e1',
    studentId: 'u3',
    status: 'Attended',
    otpEntered: true,
    registeredAt: '2025-01-01',
  },
  {
    eventId: 'e2',
    studentId: 'u3',
    status: 'Registered',
    otpEntered: false,
    registeredAt: '2025-02-01',
  },
  { eventId: 'e2', studentId: 'u5', status: 'Registered', registeredAt: '2025-02-02' },
  { eventId: 'e2', studentId: 'u6', status: 'Registered', registeredAt: '2025-02-02' },
  { eventId: 'e3', studentId: 'u3', status: 'Registered', registeredAt: '2025-03-01' },
  { eventId: 'e4', studentId: 'u5', status: 'Registered', registeredAt: '2025-02-10' },
  { eventId: 'e5', studentId: 'u6', status: 'Attended', otpEntered: true, registeredAt: '2025-01-10' },
];

// Reports
export const MOCK_REPORTS: Report[] = [
  {
    id: 'r1',
    eventId: 'e1',
    clubId: 'c1',
    clubName: 'Code Circle',
    eventName: "BYTESTART'25",
    date: '2025-01-10',
    summary: 'The event inaugurated the club activities for the year. Over 400 students participated.',
    outcome: 'Successfully introduced 1st years to the coding culture.',
    status: 'Approved'
  },
  {
    id: 'r2',
    eventId: 'e5',
    clubId: 'c4',
    clubName: 'Tamil Mandram',
    eventName: 'Pongal Vizha',
    date: '2025-01-14',
    summary: 'A grand celebration of Pongal with traditional games and food.',
    outcome: 'Promoted cultural heritage among students.',
    status: 'Submitted'
  }
];

// Feedbacks
export const MOCK_FEEDBACKS: Feedback[] = [
  {
    id: 'f1',
    eventId: 'e1',
    studentId: 'u3',
    rating: 5,
    comment: 'Great event! Really enjoyed the introductory session.',
    date: '2025-01-11'
  },
  {
    id: 'f2',
    eventId: 'e1',
    studentId: 'u5',
    rating: 4,
    comment: 'Good content, but the venue was a bit crowded.',
    date: '2025-01-12'
  },
  {
    id: 'f3',
    eventId: 'e5',
    studentId: 'u6',
    rating: 5,
    comment: 'Amazing cultural experience!',
    date: '2025-01-15'
  }
];

export const MOCK_ACTION_PLANS: ActionPlan[] = [
  {
    id: 'ap1',
    clubId: 'c1',
    title: 'Fall 2026 Tech Initiatives',
    description: 'Plan to host 3 hackathons, weekly coding sessions, and a guest lecture series on AI.',
    semester: 'Fall 2026',
    status: 'Approved',
    submittedAt: '2026-03-01'
  },
  {
    id: 'ap2',
    clubId: 'c2',
    title: 'Spring 2026 Debate Tournaments',
    description: 'Organize inter-college debate competition and weekly mock UN sessions.',
    semester: 'Spring 2026',
    status: 'Pending',
    submittedAt: '2026-03-25'
  },
  {
    id: 'ap3',
    clubId: 'c4',
    title: 'Cultural Fest 2026',
    description: 'Organize the annual cultural fest with 20+ events and guest performances.',
    semester: 'Spring 2026',
    status: 'Approved',
    submittedAt: '2026-01-10'
  }
];

export const MOCK_BUDGETS: Budget[] = [
  {
    id: 'b1',
    clubId: 'c1',
    eventId: 'e1',
    title: 'Hackathon Prizes & Catering',
    amount: 15000,
    description: 'Prizes for top 3 teams (10k) and catering for 100 participants (5k).',
    status: 'Approved',
    submittedAt: '2026-03-05'
  },
  {
    id: 'b2',
    clubId: 'c1',
    title: 'Annual Cloud Subscription',
    amount: 5000,
    description: 'AWS credits for hosting club projects and student learning.',
    status: 'Pending',
    submittedAt: '2026-03-28'
  },
  {
    id: 'b3',
    clubId: 'c4',
    title: 'Pongal Event Expenses',
    amount: 25000,
    description: 'Decorations, food, and prizes for traditional games.',
    eventId: 'e5',
    status: 'Approved',
    submittedAt: '2024-12-10'
  }
];

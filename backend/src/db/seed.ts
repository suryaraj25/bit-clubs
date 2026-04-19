import bcrypt from 'bcryptjs';
import User from '../models/User';
import Club from '../models/Club';
import Event from '../models/Event';
import Registration from '../models/Registration';
import Report from '../models/Report';
import Announcement from '../models/Announcement';
import Feedback from '../models/Feedback';
import Reward from '../models/Reward';
import MemberProgress from '../models/MemberProgress';

const facultyCoords = [
  { name: 'Dr. Dhanasekar R', role: 'AP Level III', dept: 'EIE', image: '' },
  { name: 'Dr. Nandhini K M', role: 'AP Level III', dept: 'EIE', image: '' },
];

export async function seedDatabase() {
  // Check if already seeded
  const existingClubs = await Club.countDocuments();
  if (existingClubs > 0) {
    console.log('📦 Database already seeded, skipping...');
    return;
  }

  console.log('🌱 Seeding database...');

  // ===== CLUBS =====
  const clubsData = [
    { name: 'Code Circle', username: 'Code Circle', category: 'Technical', logoUrl: 'https://cdn-icons-png.flaticon.com/512/1005/1005141.png', description: 'Ignite Your Passion for Coding. The official hub for budding developers at Bannari Amman Institute of Technology.', vision: 'To improve the art of competitive programming skills among the students.', mission: 'To create a supportive environment to develop coding skills, analytical thinking, and problem-solving skills together.', foundedYear: '2018', memberCount: 450, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Hima Shree K', role: 'President', dept: 'AIML' }, { name: 'Surya Raj S', role: 'Secretary', dept: 'AIML' }, { name: 'Deepa S', role: 'Vice President', dept: 'IT' }, { name: 'Karthik R', role: 'Joint Secretary', dept: 'ECE' }] },
    { name: 'Leo Club', username: 'Leo', category: 'Social Service', logoUrl: 'https://cdn-icons-png.flaticon.com/512/1946/1946429.png', description: 'Leadership, Experience, Opportunity.', vision: 'Serve the world.', mission: 'Community service.', foundedYear: '2010', memberCount: 300, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Arjun V', role: 'President', dept: 'MECH' }] },
    { name: 'Rotaract Club', username: 'Rotaract', category: 'Social Service', logoUrl: 'https://cdn-icons-png.flaticon.com/512/4121/4121044.png', description: 'Fellowship through service.', vision: 'Leadership development.', mission: 'Service above self.', foundedYear: '2005', memberCount: 600, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Priya M', role: 'Secretary', dept: 'CSE' }] },
    { name: 'Tamil Mandram', username: 'Tamil', category: 'Cultural', logoUrl: 'https://cdn-icons-png.flaticon.com/512/3665/3665968.png', description: 'Celebrating Tamil heritage.', vision: 'Preserve culture.', mission: 'Promote arts.', foundedYear: '1998', memberCount: 800, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Senthil K', role: 'President', dept: 'AGRI' }] },
    { name: 'Robotics Club', username: 'Robotics', category: 'Technical', logoUrl: 'https://cdn-icons-png.flaticon.com/512/2040/2040946.png', description: 'Building the future.', vision: 'Automation for all.', mission: 'Hands-on learning.', foundedYear: '2015', memberCount: 200, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Vikram S', role: 'Lead', dept: 'MCT' }] },
    { name: 'English Literary Society', username: 'ELS', category: 'Literary', logoUrl: 'https://cdn-icons-png.flaticon.com/512/3976/3976625.png', description: 'For the love of words.', vision: 'Eloquence.', mission: 'Communication skills.', foundedYear: '2000', memberCount: 350, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Sneha R', role: 'President', dept: 'ENG' }] },
    { name: 'Fine Arts Club', username: 'FineArts', category: 'Cultural', logoUrl: 'https://cdn-icons-png.flaticon.com/512/10334/10334065.png', description: 'Unleashing creativity.', vision: 'Artistic excellence.', mission: 'Workshops & Expos.', foundedYear: '2012', memberCount: 150, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Rahul G', role: 'Secretary', dept: 'FT' }] },
    { name: 'Qubate Club', username: 'Qubate', category: 'Literary', logoUrl: 'https://cdn-icons-png.flaticon.com/512/2452/2452206.png', description: 'Quizzing and Debating.', vision: 'Knowledge is power.', mission: 'Intellectual growth.', foundedYear: '2014', memberCount: 180, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Ananya S', role: 'President', dept: 'IT' }] },
    { name: 'IEEE Student Branch', username: 'IEEE', category: 'Technical', logoUrl: 'https://cdn-icons-png.flaticon.com/512/6062/6062646.png', description: 'Advancing technology.', vision: 'Global standards.', mission: 'Technical excellence.', foundedYear: '2008', memberCount: 400, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Manoj B', role: 'Chair', dept: 'EEE' }] },
    { name: 'ISTE Chapter', username: 'ISTE', category: 'Technical', logoUrl: 'https://cdn-icons-png.flaticon.com/512/2933/2933190.png', description: 'Technical education.', vision: 'Career development.', mission: 'Staff & Student growth.', foundedYear: '2009', memberCount: 500, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Kavya L', role: 'Secretary', dept: 'CIVIL' }] },
    { name: 'NSS', username: 'NSS', category: 'Social Service', logoUrl: 'https://cdn-icons-png.flaticon.com/512/9472/9472147.png', description: 'Not Me But You.', vision: 'National service.', mission: 'Social welfare.', foundedYear: '1996', memberCount: 1000, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Suresh M', role: 'Volunteer Lead', dept: 'IT' }] },
    { name: 'NCC', username: 'NCC', category: 'Social Service', logoUrl: 'https://cdn-icons-png.flaticon.com/512/921/921356.png', description: 'Unity and Discipline.', vision: 'Nation building.', mission: 'Youth development.', foundedYear: '1996', memberCount: 100, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Karthik S', role: 'SUO', dept: 'MECH' }] },
    { name: 'Music Club', username: 'Music', category: 'Cultural', logoUrl: 'https://cdn-icons-png.flaticon.com/512/3075/3075908.png', description: 'Rhythm and Beats.', vision: 'Musical harmony.', mission: 'Talent hunt.', foundedYear: '2010', memberCount: 120, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Swetha K', role: 'Lead', dept: 'FT' }] },
    { name: 'Dance Club', username: 'Dance', category: 'Cultural', logoUrl: 'https://cdn-icons-png.flaticon.com/512/3079/3079087.png', description: 'Express through movement.', vision: 'Dance forms.', mission: 'Stage shows.', foundedYear: '2011', memberCount: 200, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Divya P', role: 'Choreographer', dept: 'CSE' }] },
    { name: 'Photography Club', username: 'Photo', category: 'Cultural', logoUrl: 'https://cdn-icons-png.flaticon.com/512/2985/2985530.png', description: 'Capturing moments.', vision: 'Visual arts.', mission: 'Coverage & Competitions.', foundedYear: '2013', memberCount: 80, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Nitin J', role: 'President', dept: 'ECE' }] },
    { name: 'Eco Club', username: 'Eco', category: 'Social Service', logoUrl: 'https://cdn-icons-png.flaticon.com/512/2913/2913520.png', description: 'Green Campus.', vision: 'Sustainability.', mission: 'Planting trees.', foundedYear: '2014', memberCount: 150, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Meera R', role: 'Lead', dept: 'AGRI' }] },
    { name: 'Science Club', username: 'Science', category: 'Technical', logoUrl: 'https://cdn-icons-png.flaticon.com/512/2022/2022299.png', description: 'Explaining the unknown.', vision: 'Scientific temper.', mission: 'Research.', foundedYear: '2016', memberCount: 100, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Arun T', role: 'Secretary', dept: 'BT' }] },
    { name: 'Maths Club', username: 'Maths', category: 'Technical', logoUrl: 'https://cdn-icons-png.flaticon.com/512/3771/3771278.png', description: 'Calculus and beyond.', vision: 'Analytical skills.', mission: 'Puzzle solving.', foundedYear: '2017', memberCount: 90, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Sanjay V', role: 'President', dept: 'CSE' }] },
    { name: 'Gender Equity Club', username: 'Gender', category: 'Social Service', logoUrl: 'https://cdn-icons-png.flaticon.com/512/2420/2420063.png', description: 'Equality for all.', vision: 'Safe environment.', mission: 'Awareness.', foundedYear: '2019', memberCount: 200, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Lakshmi N', role: 'President', dept: 'IT' }] },
    { name: 'Entrepreneurship Dev Cell', username: 'EDC', category: 'Technical', logoUrl: 'https://cdn-icons-png.flaticon.com/512/2405/2405295.png', description: 'Innovate and Lead.', vision: 'Startups.', mission: 'Incubation.', foundedYear: '2008', memberCount: 300, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Harish R', role: 'CEO', dept: 'MBA' }] },
    { name: 'Aero Club', username: 'Aero', category: 'Technical', logoUrl: 'https://cdn-icons-png.flaticon.com/512/1063/1063376.png', description: 'Sky is the limit.', vision: 'Aeromodelling.', mission: 'Drone tech.', foundedYear: '2015', memberCount: 60, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Akash S', role: 'Lead', dept: 'AERO' }] },
    { name: 'Auto Club', username: 'Auto', category: 'Technical', logoUrl: 'https://cdn-icons-png.flaticon.com/512/2316/2316499.png', description: 'Engine enthusiasts.', vision: 'Automotive design.', mission: 'Racing events.', foundedYear: '2012', memberCount: 100, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Gokul P', role: 'Lead', dept: 'AUTO' }] },
    { name: 'Yoga Club', username: 'Yoga', category: 'Social Service', logoUrl: 'https://cdn-icons-png.flaticon.com/512/2647/2647575.png', description: 'Mind and Body.', vision: 'Wellness.', mission: 'Daily practice.', foundedYear: '2015', memberCount: 150, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'Anjali D', role: 'Lead', dept: 'BME' }] },
    { name: 'Radio Club', username: 'Radio', category: 'Technical', logoUrl: 'https://cdn-icons-png.flaticon.com/512/3135/3135764.png', description: 'BIT FM.', vision: 'Broadcasting.', mission: 'Campus news.', foundedYear: '2018', memberCount: 40, facultyCoordinators: facultyCoords, studentBearers: [{ name: 'RJ Varun', role: 'Lead', dept: 'IT' }] },
  ];

  const clubs = await Club.insertMany(clubsData);
  console.log(`  ✅ Seeded ${clubs.length} clubs`);

  const clubMap: Record<string, string> = {};
  clubs.forEach(c => { clubMap[c.name] = c._id.toString(); });

  // ===== USERS =====
  const superAdminPassword = await bcrypt.hash('clubs2026', 10);
  const clubAdminPassword = await bcrypt.hash('BIT2026', 10);
  const studentPassword = await bcrypt.hash('student123', 10);

  const usersData = [
    { username: 'parimala', name: 'Dr. M. Parimala', password: superAdminPassword, role: 'super_admin' as const },
    { username: 'Code Circle', name: 'Code Circle Admin', password: clubAdminPassword, role: 'club_admin' as const, clubId: clubMap['Code Circle'] },
    { username: '7376221CS001', name: 'Harish Kumar', password: studentPassword, role: 'student' as const, department: 'CSE', batch: '2022-2026', phone: '9876543210', points: 150, joinedClubIds: [clubMap['Code Circle']], badges: ['Bytestart Survivor', 'Quiz Master'] },
    { username: 'Rotaract', name: 'Rotaract Admin', password: clubAdminPassword, role: 'club_admin' as const, clubId: clubMap['Rotaract Club'] },
    { username: '7376221IT002', name: 'Deepa S', password: studentPassword, role: 'student' as const, department: 'IT', batch: '2022-2026', phone: '9988776655', joinedClubIds: [clubMap['Code Circle']], points: 50 },
    { username: '7376221EC003', name: 'Karthik R', password: studentPassword, role: 'student' as const, department: 'ECE', batch: '2022-2026', phone: '9123456789', joinedClubIds: [clubMap['Code Circle']], points: 20 },
    { username: '7376221ME004', name: 'Suresh K', password: studentPassword, role: 'student' as const, department: 'MECH', batch: '2022-2026', phone: '9000000001', joinedClubIds: [] as string[], points: 0 },
  ];

  const users = await User.insertMany(usersData);
  console.log(`  ✅ Seeded ${users.length} users`);

  const userMap: Record<string, string> = {};
  users.forEach(u => { userMap[u.username] = u._id.toString(); });

  // ===== EVENTS =====
  const eventsData = [
    { clubId: clubMap['Code Circle'], name: "BYTESTART'25", date: '2025-01-10', time: '09:00 AM', venue: 'Main Auditorium', description: 'Inauguration of the new club year. A warm welcome to the freshers with an introduction to competitive programming.', objectives: ['Welcome new members', 'Outline year plan'], status: 'Completed' as const, otp: '123456', posterUrl: 'https://picsum.photos/id/48/800/400', registeredCount: 400 },
    { clubId: clubMap['Code Circle'], name: 'CODE WITH CURIOUS', date: '2025-02-07', endDate: '2025-02-20', time: '04:30 PM', venue: 'FRC (Fashion Resource Centre)', description: 'A 10-day structured competition featuring progressive coding challenges in Python, MySQL, and web development.', objectives: ['Enhance problem-solving', 'Team collaboration', 'Real-world coding'], rounds: ['Elimination', 'Wildcard', 'Grand Finale'], status: 'Live' as const, posterUrl: 'https://picsum.photos/id/60/800/400', registeredCount: 150 },
    { clubId: clubMap['Code Circle'], name: 'FRONTEND FRENZY 3.0', date: '2025-03-15', time: '09:00 AM', venue: 'Lab 1', description: '2-Day Frontend + Hackathon using React and Tailwind.', objectives: ['Master UI/UX', 'Build responsive apps'], status: 'Upcoming' as const, posterUrl: 'https://picsum.photos/id/180/800/400', registeredCount: 120 },
    { clubId: clubMap['Leo Club'], name: 'Blood Donation Camp', date: '2025-02-25', time: '10:00 AM', venue: 'Health Centre', description: 'Annual blood donation drive in association with GH Erode.', objectives: ['Social Welfare', 'Health Awareness'], status: 'Upcoming' as const, posterUrl: 'https://picsum.photos/id/338/800/400', registeredCount: 50 },
    { clubId: clubMap['Tamil Mandram'], name: 'Pongal Vizha', date: '2025-01-14', time: '08:00 AM', venue: 'Playground', description: 'Traditional celebration with rural sports and cultural performances.', objectives: ['Cultural Heritage'], status: 'Completed' as const, posterUrl: 'https://picsum.photos/id/400/800/400', registeredCount: 1200 },
    { clubId: clubMap['Rotaract Club'], name: 'Marathon 2025', date: '2025-04-10', time: '06:00 AM', venue: 'Main Ground', description: 'Run for a cause - Cancer Awareness.', objectives: ['Fitness', 'Social Awareness'], status: 'Upcoming' as const, posterUrl: 'https://picsum.photos/id/469/800/400', registeredCount: 300 },
  ];

  const events = await Event.insertMany(eventsData);
  console.log(`  ✅ Seeded ${events.length} events`);

  const eventMap: Record<string, string> = {};
  events.forEach(e => { eventMap[e.name] = e._id.toString(); });

  // ===== REGISTRATIONS =====
  const registrationsData = [
    { eventId: eventMap["BYTESTART'25"], studentId: userMap['7376221CS001'], status: 'Attended' as const, otpEntered: true, registeredAt: '2025-01-01' },
    { eventId: eventMap['CODE WITH CURIOUS'], studentId: userMap['7376221CS001'], status: 'Registered' as const, otpEntered: false, registeredAt: '2025-02-01' },
    { eventId: eventMap['CODE WITH CURIOUS'], studentId: userMap['7376221IT002'], status: 'Registered' as const, registeredAt: '2025-02-02' },
    { eventId: eventMap['CODE WITH CURIOUS'], studentId: userMap['7376221EC003'], status: 'Registered' as const, registeredAt: '2025-02-02' },
    { eventId: eventMap['FRONTEND FRENZY 3.0'], studentId: userMap['7376221CS001'], status: 'Registered' as const, registeredAt: '2025-03-01' },
    { eventId: eventMap['Blood Donation Camp'], studentId: userMap['7376221IT002'], status: 'Registered' as const, registeredAt: '2025-02-10' },
    { eventId: eventMap['Pongal Vizha'], studentId: userMap['7376221EC003'], status: 'Attended' as const, otpEntered: true, registeredAt: '2025-01-10' },
  ];

  await Registration.insertMany(registrationsData);
  console.log(`  ✅ Seeded ${registrationsData.length} registrations`);

  // ===== REPORTS =====
  await Report.insertMany([
    { eventId: eventMap["BYTESTART'25"], clubId: clubMap['Code Circle'], clubName: 'Code Circle', eventName: "BYTESTART'25", date: '2025-01-10', summary: 'The event inaugurated the club activities for the year. Over 400 students participated.', outcome: 'Successfully introduced 1st years to the coding culture.', status: 'Approved' as const },
    { eventId: eventMap['Pongal Vizha'], clubId: clubMap['Tamil Mandram'], clubName: 'Tamil Mandram', eventName: 'Pongal Vizha', date: '2025-01-14', summary: 'A grand celebration of Pongal with traditional games and food.', outcome: 'Promoted cultural heritage among students.', status: 'Submitted' as const },
  ]);
  console.log(`  ✅ Seeded 2 reports`);

  // ===== ANNOUNCEMENTS =====
  await Announcement.insertMany([
    { title: 'Annual Club Recruitment 2025', content: 'The recruitment drive for all technical and cultural clubs is now open. Students can apply through their dashboards.', date: '2025-03-01', target: 'students' as const, author: 'Super Admin' },
    { title: 'New Report Submission Guidelines', content: 'All club admins are requested to follow the new template for event reports starting this month.', date: '2025-03-05', target: 'admins' as const, author: 'Super Admin' },
  ]);
  console.log(`  ✅ Seeded 2 announcements`);

  // ===== FEEDBACK =====
  await Feedback.insertMany([
    { eventId: eventMap["BYTESTART'25"], studentId: userMap['7376221CS001'], rating: 5, comment: 'Great event! Really enjoyed the introductory session.', date: '2025-01-11' },
    { eventId: eventMap["BYTESTART'25"], studentId: userMap['7376221IT002'], rating: 4, comment: 'Good content, but the venue was a bit crowded.', date: '2025-01-12' },
    { eventId: eventMap['Pongal Vizha'], studentId: userMap['7376221EC003'], rating: 5, comment: 'Amazing cultural experience!', date: '2025-01-15' },
  ]);
  console.log(`  ✅ Seeded 3 feedbacks`);

  // ===== REWARDS =====
  await Reward.insertMany([
    { name: 'BIT Sathy Hoodie', description: 'Exclusive BIT Sathy branded hoodie for top performers.', pointsCost: 500, imageUrl: 'https://picsum.photos/id/1059/200/200' },
    { name: 'Tech Workshop Voucher', description: 'Free entry to any upcoming paid technical workshop.', pointsCost: 200, imageUrl: 'https://picsum.photos/id/1073/200/200' },
    { name: 'Cafeteria Coupon', description: '₹100 voucher for the main cafeteria.', pointsCost: 100, imageUrl: 'https://picsum.photos/id/1080/200/200' },
  ]);
  console.log(`  ✅ Seeded 3 rewards`);

  // ===== MEMBER PROGRESS =====
  await MemberProgress.insertMany([
    { userId: userMap['7376221CS001'], clubId: clubMap['Code Circle'], points: 150, badges: ['Bytestart Survivor', 'Quiz Master'] },
    { userId: userMap['7376221IT002'], clubId: clubMap['Code Circle'], points: 120, badges: ['Code Ninja'] },
    { userId: userMap['7376221EC003'], clubId: clubMap['Code Circle'], points: 90, badges: ['Bug Hunter'] },
    { userId: userMap['7376221CS001'], clubId: clubMap['Rotaract Club'], points: 50, badges: ['Social Warrior'] },
  ]);
  console.log(`  ✅ Seeded 4 member progress records`);

  console.log('\n🎉 Database seeded successfully!');
  console.log('\n📋 Login Credentials:');
  console.log('   Super Admin: parimala / clubs2026');
  console.log('   Club Admin:  Code Circle / BIT2026');
  console.log('   Student:     7376221CS001 / student123');
}

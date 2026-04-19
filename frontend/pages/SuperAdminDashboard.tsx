import React from 'react';
import { useApp } from '../store';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, Calendar, ClipboardCheck, TrendingUp, AlertCircle, Eye, Download, ToggleLeft, ToggleRight, UserPlus, Trash2, Shield, Megaphone, Check, X as CloseIcon, Plus } from 'lucide-react';

const AddUserModal = ({ onClose, onAdd }: any) => {
  const [name, setName] = React.useState('');
  const [username, setUsername] = React.useState('');
  const [role, setRole] = React.useState<'student' | 'club_admin'>('student');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-900">Add New User</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><CloseIcon size={24} /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input value={name} onChange={e => setName(e.target.value)} className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-violet-500 outline-none" placeholder="e.g. John Doe" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Username / Roll No</label>
            <input value={username} onChange={e => setUsername(e.target.value)} className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-violet-500 outline-none" placeholder="e.g. 7376221CS001" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <select value={role} onChange={e => setRole(e.target.value as any)} className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-violet-500 outline-none">
              <option value="student">Student</option>
              <option value="club_admin">Club Admin</option>
            </select>
          </div>
          <button 
            onClick={() => {
              onAdd({ id: Math.random().toString(36).substr(2, 9), name, username, role, points: 0, joinedClubIds: [] });
              onClose();
            }}
            className="w-full bg-violet-600 text-white py-3 rounded-xl font-bold hover:bg-violet-700 transition-colors"
          >
            Create User
          </button>
        </div>
      </div>
    </div>
  );
};

const AddClubModal = ({ onClose, onAdd }: any) => {
  const [name, setName] = React.useState('');
  const [category, setCategory] = React.useState('Technical');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-900">Register New Club</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><CloseIcon size={24} /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Club Name</label>
            <input value={name} onChange={e => setName(e.target.value)} className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-violet-500 outline-none" placeholder="e.g. AI Club" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select value={category} onChange={e => setCategory(e.target.value)} className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-violet-500 outline-none">
              <option value="Technical">Technical</option>
              <option value="Cultural">Cultural</option>
              <option value="Social Service">Social Service</option>
              <option value="Literary">Literary</option>
            </select>
          </div>
          <button 
            onClick={() => {
              onAdd({ 
                id: 'c' + (Math.random() * 1000).toFixed(0), 
                name, 
                username: name.replace(/\s/g, ''), 
                category, 
                logoUrl: 'https://picsum.photos/seed/club/200/200',
                description: '', vision: '', mission: '', facultyCoordinators: [], studentBearers: []
              });
              onClose();
            }}
            className="w-full bg-violet-600 text-white py-3 rounded-xl font-bold hover:bg-violet-700 transition-colors"
          >
            Register Club
          </button>
        </div>
      </div>
    </div>
  );
};

const AddAnnouncementModal = ({ onClose, onAdd }: any) => {
  const [title, setTitle] = React.useState('');
  const [content, setContent] = React.useState('');
  const [target, setTarget] = React.useState<'all' | 'students' | 'admins'>('all');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-900">New Announcement</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><CloseIcon size={24} /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input value={title} onChange={e => setTitle(e.target.value)} className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-violet-500 outline-none" placeholder="e.g. Holiday Notice" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
            <textarea value={content} onChange={e => setContent(e.target.value)} className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-violet-500 outline-none h-24" placeholder="Announcement details..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Target Audience</label>
            <select value={target} onChange={e => setTarget(e.target.value as any)} className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-violet-500 outline-none">
              <option value="all">All Users</option>
              <option value="students">Students Only</option>
              <option value="admins">Club Admins Only</option>
            </select>
          </div>
          <button 
            onClick={() => {
              onAdd({ id: Date.now().toString(), title, content, target, date: new Date().toISOString().split('T')[0], author: 'Super Admin' });
              onClose();
            }}
            className="w-full bg-violet-600 text-white py-3 rounded-xl font-bold hover:bg-violet-700 transition-colors"
          >
            Post Announcement
          </button>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, color }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
    <div className={`p-4 rounded-xl ${color} bg-opacity-10 text-white`}>
       <div className={`${color.replace('bg-', 'text-')}`}>{icon}</div>
    </div>
    <div>
      <p className="text-gray-500 text-sm font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
    </div>
  </div>
);

export const SuperAdminDashboard = () => {
  const { clubs, events, users, reports, currentView, recruitmentOpen, toggleRecruitment, addUser, deleteUser, addClub, deleteClub, updateReportStatus, announcements, addAnnouncement, deleteAnnouncement, showToast } = useApp();
  const [showAddUser, setShowAddUser] = React.useState(false);
  const [showAddClub, setShowAddClub] = React.useState(false);
  const [showAddAnnouncement, setShowAddAnnouncement] = React.useState(false);

  const totalEvents = events.length;
  const activeClubs = clubs.length;
  const totalStudents = users.filter(u => u.role === 'student').length; 
  const pendingReports = reports.filter(r => r.status === 'Submitted').length;

  const handleDownloadReport = () => {
      const csvContent = "data:text/csv;charset=utf-8," 
          + "Club Name,Event Name,Date,Summary,Status\n"
          + reports.map(r => `${r.clubName},${r.eventName},${r.date},"${r.summary}",${r.status}`).join("\n");
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", "global_reports_2025.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast("Report downloaded successfully.", 'success');
  };

  // Chart Data
  const data = [
    { name: 'Technical', value: clubs.filter(c => c.category === 'Technical').length },
    { name: 'Cultural', value: clubs.filter(c => c.category === 'Cultural').length },
    { name: 'Social', value: clubs.filter(c => c.category === 'Social Service').length },
    { name: 'Literary', value: clubs.filter(c => c.category === 'Literary').length },
  ];
  const COLORS = ['#7c3aed', '#ec4899', '#f59e0b', '#10b981'];

  const participationData = [
    { name: 'Aug', events: 4 },
    { name: 'Sep', events: 10 },
    { name: 'Oct', events: 18 },
    { name: 'Nov', events: 12 },
    { name: 'Dec', events: 8 },
  ];

  if (currentView === 'users') {
      return (
          <div className="space-y-6">
              <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
                  <button onClick={() => setShowAddUser(true)} className="bg-violet-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-violet-700">
                      <UserPlus size={18} className="mr-2"/> Add User
                  </button>
              </div>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <table className="w-full text-left">
                      <thead className="bg-gray-50">
                          <tr>
                              <th className="p-4 text-xs uppercase text-gray-500">User</th>
                              <th className="p-4 text-xs uppercase text-gray-500">Role</th>
                              <th className="p-4 text-xs uppercase text-gray-500">Department</th>
                              <th className="p-4 text-xs uppercase text-gray-500">Actions</th>
                          </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                          {users.map(user => (
                              <tr key={user.id} className="hover:bg-gray-50">
                                  <td className="p-4">
                                      <div className="font-medium text-gray-900">{user.name}</div>
                                      <div className="text-xs text-gray-500">{user.username}</div>
                                  </td>
                                  <td className="p-4">
                                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                                          user.role === 'super_admin' ? 'bg-red-100 text-red-700' : 
                                          user.role === 'club_admin' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                                      }`}>
                                          {user.role.replace('_', ' ').toUpperCase()}
                                      </span>
                                  </td>
                                  <td className="p-4 text-gray-600">{user.department || 'N/A'}</td>
                                  <td className="p-4">
                                      <div className="flex space-x-2">
                                          <button onClick={() => deleteUser(user.id)} className="text-gray-400 hover:text-red-600"><Trash2 size={18} /></button>
                                      </div>
                                  </td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
              </div>
              {showAddUser && <AddUserModal onClose={() => setShowAddUser(false)} onAdd={addUser} />}
          </div>
      )
  }

  if (currentView === 'directory') {
      return (
          <div className="space-y-6">
              <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-900">Club Directory ({clubs.length})</h2>
                  <button onClick={() => setShowAddClub(true)} className="bg-violet-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-violet-700">
                      <Plus size={18} className="mr-2"/> Add Club
                  </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {clubs.map(club => (
                      <div key={club.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center relative group">
                          <button onClick={() => deleteClub(club.id)} className="absolute top-4 right-4 text-gray-300 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity">
                              <Trash2 size={18} />
                          </button>
                          <img src={club.logoUrl} className="w-20 h-20 rounded-full object-cover mb-4 bg-gray-50" alt={club.name} />
                          <h3 className="text-xl font-bold text-gray-800">{club.name}</h3>
                          <span className="px-3 py-1 bg-violet-100 text-violet-700 rounded-full text-xs font-medium mt-2">{club.category}</span>
                          <p className="text-gray-500 text-sm mt-3 line-clamp-3">{club.description}</p>
                          <div className="mt-4 pt-4 border-t w-full flex justify-between text-sm text-gray-600">
                              <span>Coord: {club.facultyCoordinators[0]?.name || 'N/A'}</span>
                              <span>Members: {club.memberCount || 0}</span>
                          </div>
                      </div>
                  ))}
              </div>
              {showAddClub && <AddClubModal onClose={() => setShowAddClub(false)} onAdd={addClub} />}
          </div>
      )
  }

  if (currentView === 'announcements') {
      return (
          <div className="space-y-6">
              <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-900">System Announcements</h2>
                  <button onClick={() => setShowAddAnnouncement(true)} className="bg-violet-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-violet-700">
                      <Megaphone size={18} className="mr-2"/> New Announcement
                  </button>
              </div>
              <div className="space-y-4">
                  {announcements.map(a => (
                      <div key={a.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-start">
                          <div>
                              <div className="flex items-center space-x-2 mb-1">
                                  <h3 className="font-bold text-lg text-gray-900">{a.title}</h3>
                                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-[10px] font-bold uppercase">{a.target}</span>
                              </div>
                              <p className="text-gray-600 text-sm">{a.content}</p>
                              <p className="text-xs text-gray-400 mt-2">{a.date} • By {a.author}</p>
                          </div>
                          <button onClick={() => deleteAnnouncement(a.id)} className="text-gray-400 hover:text-red-600"><Trash2 size={18} /></button>
                      </div>
                  ))}
              </div>
              {showAddAnnouncement && <AddAnnouncementModal onClose={() => setShowAddAnnouncement(false)} onAdd={addAnnouncement} />}
          </div>
      )
  }

  if (currentView === 'members') {
      const students = users.filter(u => u.role === 'student');
      return (
          <div className="space-y-6">
              <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-900">Student Directory ({students.length})</h2>
                  <button 
                    onClick={() => {
                        const csvContent = "data:text/csv;charset=utf-8," 
                            + "Roll No,Name,Department,Clubs Joined,Points\n"
                            + students.map(s => {
                                const joinedClubs = s.joinedClubIds?.map(cid => clubs.find(c => c.id === cid)?.name).filter(Boolean).join('; ') || 'None';
                                return `${s.username},${s.name},${s.department},"${joinedClubs}",${s.points || 0}`;
                            }).join("\n");
                        const encodedUri = encodeURI(csvContent);
                        const link = document.createElement("a");
                        link.setAttribute("href", encodedUri);
                        link.setAttribute("download", "all_students.csv");
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                    }}
                    className="bg-violet-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-violet-700"
                  >
                      <Download size={18} className="mr-2"/> Export Students
                  </button>
              </div>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <table className="w-full text-left">
                      <thead className="bg-gray-50">
                          <tr>
                              <th className="p-4 text-xs uppercase text-gray-500">Name</th>
                              <th className="p-4 text-xs uppercase text-gray-500">Roll No</th>
                              <th className="p-4 text-xs uppercase text-gray-500">Department</th>
                              <th className="p-4 text-xs uppercase text-gray-500">Clubs Joined</th>
                              <th className="p-4 text-xs uppercase text-gray-500">Points</th>
                          </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                          {students.map(student => (
                              <tr key={student.id} className="hover:bg-gray-50">
                                  <td className="p-4 font-medium">{student.name}</td>
                                  <td className="p-4 font-mono text-sm">{student.username}</td>
                                  <td className="p-4 text-gray-600">{student.department}</td>
                                  <td className="p-4">
                                      <div className="flex flex-wrap gap-1">
                                          {student.joinedClubIds?.map(cid => {
                                              const club = clubs.find(c => c.id === cid);
                                              return <span key={cid} className="px-2 py-0.5 bg-violet-50 text-violet-600 rounded text-[10px] font-bold">{club?.name}</span>
                                          })}
                                          {(!student.joinedClubIds || student.joinedClubIds.length === 0) && <span className="text-gray-400 text-xs">None</span>}
                                      </div>
                                  </td>
                                  <td className="p-4 font-bold text-violet-600">{student.points || 0}</td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
              </div>
          </div>
      )
  }

  if (currentView === 'reports') {
      return (
          <div className="space-y-6">
              <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-900">Global Event Reports</h2>
                  <button 
                      onClick={handleDownloadReport}
                      className="bg-gray-900 text-white px-4 py-2 rounded-lg flex items-center hover:bg-gray-800"
                  >
                      <Download size={18} className="mr-2"/> Download CSV
                  </button>
              </div>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <table className="w-full text-left">
                      <thead className="bg-gray-50">
                          <tr>
                              <th className="p-4 text-xs uppercase text-gray-500">Club</th>
                              <th className="p-4 text-xs uppercase text-gray-500">Event</th>
                              <th className="p-4 text-xs uppercase text-gray-500">Date</th>
                              <th className="p-4 text-xs uppercase text-gray-500">Status</th>
                              <th className="p-4 text-xs uppercase text-gray-500">Action</th>
                          </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                          {reports.map(report => (
                              <tr key={report.id} className="hover:bg-gray-50">
                                  <td className="p-4 font-medium">{report.clubName}</td>
                                  <td className="p-4">{report.eventName}</td>
                                  <td className="p-4 text-gray-500">{report.date}</td>
                                  <td className="p-4">
                                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                          report.status === 'Approved' ? 'bg-green-100 text-green-700' : 
                                          report.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                                      }`}>
                                          {report.status}
                                      </span>
                                  </td>
                                  <td className="p-4">
                                      <div className="flex space-x-2">
                                          {report.status === 'Submitted' && (
                                              <>
                                                  <button onClick={() => updateReportStatus(report.id, 'Approved')} className="text-green-600 hover:bg-green-50 p-1 rounded"><Check size={18} /></button>
                                                  <button onClick={() => updateReportStatus(report.id, 'Rejected')} className="text-red-600 hover:bg-red-50 p-1 rounded"><CloseIcon size={18} /></button>
                                              </>
                                          )}
                                          <button className="text-gray-400 hover:text-violet-600"><Eye size={18} /></button>
                                      </div>
                                  </td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
                  {reports.length === 0 && <div className="p-8 text-center text-gray-500">No reports submitted yet.</div>}
              </div>
          </div>
      )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
           <h1 className="text-2xl font-bold text-gray-900">Welcome, Dr. Parimala</h1>
           <p className="text-gray-500">Super Admin Overview • Academic Year 2025-2026</p>
        </div>
        <div className="flex space-x-4">
            <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 flex items-center space-x-3">
                <span className="text-sm font-bold text-gray-600">Recruitment Drive:</span>
                <button 
                  onClick={() => toggleRecruitment(!recruitmentOpen)}
                  className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-bold ${recruitmentOpen ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
                >
                    {recruitmentOpen ? <ToggleRight size={24}/> : <ToggleLeft size={24}/>}
                    <span>{recruitmentOpen ? 'OPEN' : 'CLOSED'}</span>
                </button>
            </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Active Clubs" value={activeClubs} icon={<Users size={24} />} color="bg-violet-600" />
        <StatCard title="Total Events" value={totalEvents} icon={<Calendar size={24} />} color="bg-pink-500" />
        <StatCard title="Total Students" value={totalStudents} icon={<TrendingUp size={24} />} color="bg-emerald-500" />
        <StatCard title="Pending Reports" value={pendingReports} icon={<AlertCircle size={24} />} color="bg-amber-500" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-6">Club Category Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center space-x-4 mt-4 flex-wrap gap-2">
              {data.map((entry, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                  <span className="text-sm text-gray-600">{entry.name}</span>
                </div>
              ))}
            </div>
         </div>

         <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-6">Event Frequency (2025)</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={participationData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip cursor={{fill: '#f5f3ff'}} />
                  <Bar dataKey="events" fill="#7c3aed" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
         </div>
      </div>
    </div>
  );
};

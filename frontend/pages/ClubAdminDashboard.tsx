import React, { useState, useEffect } from 'react';
import { useApp } from '../store';
import { Plus, Users, QrCode, FileText, CheckCircle, Clock, Timer, RefreshCw, Settings, ChevronLeft, Download, Star, DollarSign, Image as ImageIcon, Award } from 'lucide-react';
import { Event, Report, Club } from '../types';

export const ClubAdminDashboard = () => {
  const { currentUser, events, clubs, users, registrations, addEvent, getClubStats, currentView, setCurrentView, generateOtp, submitReport, reports, updateClubProfile, getEventRegistrations, showToast } = useApp();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState<Event | null>(null);
  const [showOtpModal, setShowOtpModal] = useState<Event | null>(null);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  const myEvents = events.filter(e => e.clubId === currentUser?.clubId);
  const myReports = reports.filter(r => r.clubId === currentUser?.clubId);
  const currentClub = clubs.find(c => c.id === currentUser?.clubId);
  const stats = getClubStats(currentUser?.clubId || '');
  
  // Get members who have joined this club
  const myMembers = users.filter(u => u.role === 'student' && u.joinedClubIds?.includes(currentUser?.clubId || ''));

  // Detailed Event View
  if (selectedEventId) {
      const event = events.find(e => e.id === selectedEventId);
      const participants = getEventRegistrations(selectedEventId);
      
      return (
          <div className="space-y-6 animate-in slide-in-from-right">
              <button onClick={() => setSelectedEventId(null)} className="flex items-center text-gray-500 hover:text-violet-600 font-medium">
                  <ChevronLeft size={20} className="mr-1"/> Back to Events
              </button>
              
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
                  <div className="flex justify-between items-start mb-6">
                      <div>
                          <h1 className="text-3xl font-bold text-gray-900">{event?.name}</h1>
                          <p className="text-gray-500 mt-1">{event?.date} • {event?.venue}</p>
                      </div>
                      <div className="flex space-x-3">
                          <button 
                            onClick={() => setShowOtpModal(event!)}
                            className="bg-violet-100 text-violet-700 px-4 py-2 rounded-lg font-medium hover:bg-violet-200 flex items-center"
                          >
                              <QrCode size={18} className="mr-2"/> Attendance
                          </button>
                          <button 
                            onClick={() => {
                                const csvContent = "data:text/csv;charset=utf-8," 
                                    + "Roll No,Name,Department,Phone,Status\n"
                                    + participants.map(p => `${p.username},${p.name},${p.department},${p.phone || 'N/A'},Registered`).join("\n");
                                const encodedUri = encodeURI(csvContent);
                                const link = document.createElement("a");
                                link.setAttribute("href", encodedUri);
                                link.setAttribute("download", `${event?.name}_registrations.csv`);
                                document.body.appendChild(link);
                                link.click();
                                document.body.removeChild(link);
                            }}
                            className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 flex items-center"
                          >
                              <Download size={18} className="mr-2"/> Export List
                          </button>
                      </div>
                  </div>

                  <h3 className="text-lg font-bold text-gray-800 mb-4">Registered Students ({participants.length})</h3>
                  <div className="overflow-x-auto border rounded-xl">
                      <table className="w-full text-left">
                          <thead className="bg-gray-50">
                              <tr>
                                  <th className="p-4 text-xs font-bold text-gray-500 uppercase">Roll No</th>
                                  <th className="p-4 text-xs font-bold text-gray-500 uppercase">Name</th>
                                  <th className="p-4 text-xs font-bold text-gray-500 uppercase">Department</th>
                                  <th className="p-4 text-xs font-bold text-gray-500 uppercase">Phone</th>
                                  <th className="p-4 text-xs font-bold text-gray-500 uppercase">Status</th>
                              </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100">
                              {participants.map(student => (
                                  <tr key={student.id}>
                                      <td className="p-4 font-mono text-sm">{student.username}</td>
                                      <td className="p-4 font-medium">{student.name}</td>
                                      <td className="p-4 text-gray-600">{student.department}</td>
                                      <td className="p-4 text-gray-600">{student.phone || 'N/A'}</td>
                                      <td className="p-4">
                                          <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Registered</span>
                                      </td>
                                  </tr>
                              ))}
                              {participants.length === 0 && (
                                  <tr>
                                      <td colSpan={5} className="p-8 text-center text-gray-500">No registrations yet.</td>
                                  </tr>
                              )}
                          </tbody>
                      </table>
                  </div>
              </div>
          </div>
      )
  }

  if (currentView === 'members') {
      const clubEvents = events.filter(e => e.clubId === currentUser?.clubId);
      const eventIds = clubEvents.map(e => e.id);
      const registrantsIds = registrations.filter(r => eventIds.includes(r.eventId)).map(r => r.studentId);
      const uniqueRegistrantsIds = Array.from(new Set(registrantsIds));
      const allInteractedStudents = users.filter(u => u.role === 'student' && (u.joinedClubIds?.includes(currentUser?.clubId || '') || uniqueRegistrantsIds.includes(u.id)));

      return (
          <div className="space-y-6">
              <div className="flex justify-between items-center">
                  <div>
                      <h2 className="text-2xl font-bold text-gray-900">Student Directory ({allInteractedStudents.length})</h2>
                      <p className="text-sm text-gray-500">Members and Event Registrants</p>
                  </div>
                  <button 
                    onClick={() => {
                        const csvContent = "data:text/csv;charset=utf-8," 
                            + "Roll No,Name,Department,Phone,Type,Points\n"
                            + allInteractedStudents.map(m => {
                                const isMember = m.joinedClubIds?.includes(currentUser?.clubId || '');
                                return `${m.username},${m.name},${m.department},${m.phone || 'N/A'},${isMember ? 'Member' : 'Registrant'},${m.points}`;
                            }).join("\n");
                        const encodedUri = encodeURI(csvContent);
                        const link = document.createElement("a");
                        link.setAttribute("href", encodedUri);
                        link.setAttribute("download", `${currentClub?.name}_students.csv`);
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                    }}
                    className="bg-violet-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-violet-700"
                  >
                      <Download size={18} className="mr-2"/> Export Directory
                  </button>
              </div>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <table className="w-full text-left">
                      <thead className="bg-gray-50">
                          <tr>
                              <th className="p-4 text-xs uppercase text-gray-500">Name</th>
                              <th className="p-4 text-xs uppercase text-gray-500">Roll No</th>
                              <th className="p-4 text-xs uppercase text-gray-500">Department</th>
                              <th className="p-4 text-xs uppercase text-gray-500">Type</th>
                              <th className="p-4 text-xs uppercase text-gray-500">Points</th>
                          </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                          {allInteractedStudents.map(member => {
                              const isMember = member.joinedClubIds?.includes(currentUser?.clubId || '');
                              return (
                                  <tr key={member.id} className="hover:bg-gray-50">
                                      <td className="p-4 font-medium">{member.name}</td>
                                      <td className="p-4 font-mono text-sm">{member.username}</td>
                                      <td className="p-4 text-gray-600">{member.department}</td>
                                      <td className="p-4">
                                          <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${isMember ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                                              {isMember ? 'MEMBER' : 'REGISTRANT'}
                                          </span>
                                      </td>
                                      <td className="p-4 font-bold text-violet-600">{member.points || 0}</td>
                                  </tr>
                              );
                          })}
                      </tbody>
                  </table>
                  {allInteractedStudents.length === 0 && <div className="p-8 text-center text-gray-500">No students have interacted with your club yet.</div>}
              </div>
          </div>
      )
  }

  if (currentView === 'reports') {
      return (
          <div className="space-y-6">
              <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-900">Submitted Reports</h2>
              </div>
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                  {myReports.length === 0 && <div className="p-8 text-center text-gray-500">No reports generated yet.</div>}
                  {myReports.map(report => (
                      <div key={report.id} className="p-6 border-b last:border-0 hover:bg-gray-50">
                          <div className="flex justify-between items-start">
                              <div>
                                  <h3 className="font-bold text-lg text-gray-800">{report.eventName}</h3>
                                  <p className="text-gray-500 text-sm">{report.date}</p>
                              </div>
                              <div className="flex items-center space-x-2">
                                  {report.feedback && <span className="text-xs text-red-500 italic">Admin Feedback: {report.feedback}</span>}
                                  <span className={`px-3 py-1 text-sm rounded-full ${
                                      report.status === 'Approved' ? 'bg-green-100 text-green-700' : 
                                      report.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                                  }`}>{report.status}</span>
                              </div>
                          </div>
                          <p className="mt-2 text-gray-600 text-sm">{report.summary}</p>
                      </div>
                  ))}
              </div>
          </div>
      )
  }

  if (currentView === 'achievements') { // Reusing achievements view for Feedback for Club Admins
      const { feedbacks } = useApp();
      const myFeedbacks = feedbacks.filter(f => events.find(e => e.id === f.eventId)?.clubId === currentUser?.clubId);

      return (
          <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">Event Feedback</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {myFeedbacks.map(f => {
                      const event = events.find(e => e.id === f.eventId);
                      const student = users.find(u => u.id === f.studentId);
                      return (
                          <div key={f.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                              <div className="flex justify-between items-start mb-4">
                                  <div>
                                      <h3 className="font-bold text-gray-900">{event?.name}</h3>
                                      <p className="text-xs text-gray-500">By {student?.name} on {f.date}</p>
                                  </div>
                                  <div className="flex text-yellow-400">
                                      {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < f.rating ? 'currentColor' : 'none'} />)}
                                  </div>
                              </div>
                              <p className="text-gray-600 text-sm italic">"{f.comment}"</p>
                          </div>
                      );
                  })}
                  {myFeedbacks.length === 0 && <div className="col-span-2 p-12 text-center text-gray-500 bg-white rounded-2xl border border-dashed">No feedback received yet.</div>}
              </div>
          </div>
      )
  }

  if (currentView === 'settings') {
      return (
          <div className="space-y-6 animate-in fade-in">
              <div className="flex items-center space-x-2 mb-4">
                  <Settings className="text-violet-600" size={24}/>
                  <h2 className="text-2xl font-bold text-gray-900">Web Page Profile</h2>
              </div>
              <div className="bg-white p-8 rounded-2xl border border-gray-200 max-w-2xl shadow-sm">
                  <p className="text-sm text-gray-500 mb-6 font-medium">Update your club's public profile information. These changes will be visible to students in the Club Directory.</p>
                  {currentClub && <ClubProfileForm club={currentClub} onUpdate={updateClubProfile} showToast={showToast} />}
              </div>
          </div>
      )
  }

  // Default Dashboard View
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white p-8 rounded-2xl shadow-lg border-l-8 border-violet-600 flex justify-between items-center">
        <div>
           <h1 className="text-3xl font-bold text-gray-900">{currentUser?.name} Dashboard</h1>
           <p className="text-gray-500 mt-2">Manage events, track attendance, and submit reports.</p>
        </div>
        <div className="flex space-x-4">
          <button 
            onClick={() => setShowCreateModal(true)}
            className="flex items-center space-x-2 bg-violet-600 text-white px-6 py-3 rounded-xl hover:bg-violet-700 transition shadow-lg shadow-violet-200"
          >
            <Plus size={20} />
            <span>Create Event</span>
          </button>
        </div>
      </div>

      {/* Tabs for Sub-Views inside Dashboard (Simplified for Single Page) */}
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
           <div className="flex justify-between items-start">
             <div>
               <p className="text-gray-500 text-sm">Total Events</p>
               <h3 className="text-3xl font-bold text-gray-800 mt-1">{stats.eventCount}</h3>
             </div>
             <div className="bg-blue-50 p-3 rounded-lg text-blue-600"><FileText /></div>
           </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
           <div className="flex justify-between items-start">
             <div>
               <p className="text-gray-500 text-sm">Members</p>
               <h3 className="text-3xl font-bold text-gray-800 mt-1">{myMembers.length}</h3>
             </div>
             <div className="bg-green-50 p-3 rounded-lg text-green-600"><Users /></div>
           </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
           <div className="flex justify-between items-start">
             <div>
               <p className="text-gray-500 text-sm">Upcoming</p>
               <h3 className="text-3xl font-bold text-gray-800 mt-1">{stats.upcoming}</h3>
             </div>
             <div className="bg-amber-50 p-3 rounded-lg text-amber-600"><Clock /></div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
              {/* Events List */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">My Events</h2>
                <div className="grid grid-cols-1 gap-4">
                  {myEvents.map(event => (
                    <div 
                        key={event.id} 
                        className="bg-white p-6 rounded-xl border border-gray-200 flex flex-col md:flex-row justify-between items-center hover:border-violet-300 transition-all cursor-pointer"
                        onClick={() => setSelectedEventId(event.id)}
                    >
                       <div className="flex-1">
                         <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-bold text-gray-800">{event.name}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              event.status === 'Live' ? 'bg-red-100 text-red-600 animate-pulse' : 
                              event.status === 'Completed' ? 'bg-gray-100 text-gray-600' : 'bg-blue-100 text-blue-600'
                            }`}>
                              {event.status}
                            </span>
                         </div>
                         <p className="text-gray-500 text-sm flex items-center space-x-4">
                           <span>📅 {event.date}</span>
                           <span>👥 {event.registeredCount} Registered</span>
                         </p>
                       </div>
                       
                       <div className="flex space-x-3 mt-4 md:mt-0" onClick={(e) => e.stopPropagation()}>
                          <button 
                            onClick={() => setShowOtpModal(event)}
                            className="text-gray-600 hover:text-violet-600 p-2 border rounded-lg flex items-center space-x-2"
                            title="Attendance OTP"
                          >
                              <QrCode size={18} />
                          </button>
                          {event.status === 'Completed' && (
                            <button 
                              onClick={() => setShowReportModal(event)}
                              className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-700"
                            >
                              Report
                            </button>
                          )}
                       </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Budget & Gallery Preview */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white p-6 rounded-2xl border border-gray-200">
                      <div className="flex items-center justify-between mb-4">
                          <h2 className="text-lg font-bold text-gray-900 flex items-center"><DollarSign size={20} className="mr-2 text-green-600"/> Budget Overview</h2>
                          <button onClick={() => showToast("Budget management coming soon!", 'info')} className="text-xs text-violet-600 font-bold">Manage</button>
                      </div>
                      <div className="space-y-4">
                          <div className="flex justify-between text-sm">
                              <span className="text-gray-500">Allocated</span>
                              <span className="font-bold text-gray-900">₹25,000</span>
                          </div>
                          <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                              <div className="bg-green-500 h-full w-3/4"></div>
                          </div>
                          <div className="flex justify-between text-sm">
                              <span className="text-gray-500">Spent</span>
                              <span className="font-bold text-gray-900">₹18,750</span>
                          </div>
                      </div>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-gray-200">
                      <div className="flex items-center justify-between mb-4">
                          <h2 className="text-lg font-bold text-gray-900 flex items-center"><ImageIcon size={20} className="mr-2 text-blue-600"/> Event Gallery</h2>
                          <button onClick={() => showToast("Gallery upload coming soon!", 'info')} className="text-xs text-violet-600 font-bold">Upload</button>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                          {[1,2,3,4,5,6].map(i => (
                              <img key={i} src={`https://picsum.photos/seed/club${i}/100/100`} className="rounded-lg w-full aspect-square object-cover" alt="Gallery" />
                          ))}
                      </div>
                  </div>
              </div>

              {/* Members List Preview */}
              <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-4">My Club Members</h2>
                  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                      <table className="w-full text-left">
                          <thead className="bg-gray-50">
                              <tr>
                                  <th className="p-4 text-xs font-bold text-gray-500 uppercase">Name</th>
                                  <th className="p-4 text-xs font-bold text-gray-500 uppercase">Roll No</th>
                                  <th className="p-4 text-xs font-bold text-gray-500 uppercase">Points</th>
                              </tr>
                          </thead>
                          <tbody>
                              {myMembers.slice(0, 5).map(member => (
                                  <tr key={member.id} className="border-b last:border-0">
                                      <td className="p-4 font-medium">{member.name}</td>
                                      <td className="p-4 text-gray-500">{member.username}</td>
                                      <td className="p-4 text-violet-600 font-bold">{member.points}</td>
                                  </tr>
                              ))}
                              {myMembers.length === 0 && <tr><td colSpan={3} className="p-4 text-center text-gray-500">No members joined yet.</td></tr>}
                          </tbody>
                      </table>
                      {myMembers.length > 5 && <div onClick={() => setCurrentView('members')} className="p-3 text-center text-sm text-violet-600 cursor-pointer hover:bg-violet-50">View All Members</div>}
                  </div>
              </div>
          </div>

          {/* Sidebar Area: Quick Stats or Info */}
          <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-violet-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg sticky top-4">
                  <h2 className="text-lg font-bold mb-4 flex items-center"><Award size={20} className="mr-2"/> Club Recognition</h2>
                  <p className="text-sm opacity-90 mb-6">Your club is currently ranked in the top 10% for student engagement this semester!</p>
                  <div className="space-y-4">
                      <div className="bg-white/10 p-3 rounded-xl">
                          <p className="text-xs opacity-70">Engagement Score</p>
                          <p className="text-xl font-bold">92/100</p>
                      </div>
                      <button 
                        onClick={() => setCurrentView('settings')}
                        className="w-full bg-white text-violet-700 py-2 rounded-xl font-bold text-sm hover:bg-violet-50 transition-colors"
                      >
                        Update Profile
                      </button>
                  </div>
              </div>
          </div>
      </div>

      {/* Modals */}
      {showOtpModal && <OtpManagerModal eventId={showOtpModal.id} onClose={() => setShowOtpModal(null)} generateOtp={generateOtp} />}
      {showReportModal && <ReportModal event={showReportModal} onClose={() => setShowReportModal(null)} onSubmit={submitReport} user={currentUser} showToast={showToast} />}
      {showCreateModal && <CreateEventModal onClose={() => setShowCreateModal(false)} clubId={currentUser?.clubId || ''} addEvent={addEvent} showToast={showToast} />}
    </div>
  );
};

// --- Sub Components ---

const ClubProfileForm = ({ club, onUpdate, showToast }: { club: Club, onUpdate: any, showToast: any }) => {
    const [formData, setFormData] = useState({
        description: club.description,
        vision: club.vision,
        mission: club.mission
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onUpdate(club.id, formData);
        showToast("Club Profile Updated Successfully!", 'success');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Description</label>
                <textarea 
                    className="w-full border rounded-lg p-2 text-sm mt-1 focus:ring-2 focus:ring-violet-500 outline-none" 
                    rows={3}
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                />
            </div>
            <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Vision</label>
                <textarea 
                    className="w-full border rounded-lg p-2 text-sm mt-1 focus:ring-2 focus:ring-violet-500 outline-none" 
                    rows={2}
                    value={formData.vision}
                    onChange={e => setFormData({...formData, vision: e.target.value})}
                />
            </div>
            <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Mission</label>
                <textarea 
                    className="w-full border rounded-lg p-2 text-sm mt-1 focus:ring-2 focus:ring-violet-500 outline-none" 
                    rows={2}
                    value={formData.mission}
                    onChange={e => setFormData({...formData, mission: e.target.value})}
                />
            </div>
            <button type="submit" className="w-full bg-violet-600 text-white py-2 rounded-lg font-bold hover:bg-violet-700">
                Save Changes
            </button>
        </form>
    )
}

const OtpManagerModal = ({ eventId, onClose, generateOtp }: any) => {
    const { events } = useApp();
    const event = events.find(e => e.id === eventId);
    const [timeLeft, setTimeLeft] = useState(0);

    useEffect(() => {
        if (event?.otpExpiry) {
            const remaining = Math.max(0, Math.ceil((event.otpExpiry - Date.now()) / 1000));
            setTimeLeft(remaining);
        }
    }, [event?.otpExpiry]);

    useEffect(() => {
        if (timeLeft <= 0) return;
        const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        return () => clearInterval(timer);
    }, [timeLeft]);

    const handleGenerate = () => {
        generateOtp(eventId);
        setTimeLeft(20);
    };

    if (!event) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-white w-full max-w-md rounded-2xl p-6 text-center shadow-2xl">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Attendance OTP</h3>
                <div className="bg-violet-50 rounded-xl p-8 mb-6 border border-violet-100">
                   {timeLeft > 0 ? (
                       <>
                           <div className="text-5xl font-mono font-bold text-violet-700 tracking-widest mb-4">{event.otp}</div>
                           <div className="flex items-center justify-center text-red-600 font-bold animate-pulse">
                               <Timer size={20} className="mr-2"/> Valid for {timeLeft}s
                           </div>
                       </>
                   ) : (
                       <div className="text-gray-400 font-medium py-4">OTP Expired</div>
                   )}
                </div>
                <div className="flex space-x-3">
                    <button onClick={handleGenerate} className={`flex-1 py-3 rounded-xl font-bold text-white ${timeLeft > 0 ? 'bg-gray-300' : 'bg-violet-600'}`} disabled={timeLeft > 0}>Generate OTP</button>
                    <button onClick={onClose} className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 font-bold">Close</button>
                </div>
            </div>
        </div>
    );
};

const ReportModal = ({ event, onClose, onSubmit, user, showToast }: any) => {
    const [summary, setSummary] = useState(event.description);
    const [outcome, setOutcome] = useState(`Successfully completed with ${event.registeredCount} attendees.`);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl p-8">
             <h2 className="text-2xl font-bold mb-6">Generate Report: {event.name}</h2>
             <div className="space-y-4">
                 <div>
                     <label className="block text-sm font-medium mb-1">Event Summary</label>
                     <textarea className="w-full border p-2 rounded-lg h-24" value={summary} onChange={e => setSummary(e.target.value)} />
                 </div>
                 <div>
                     <label className="block text-sm font-medium mb-1">Outcome</label>
                     <textarea className="w-full border p-2 rounded-lg h-24" value={outcome} onChange={e => setOutcome(e.target.value)} />
                 </div>
             </div>
             <div className="mt-6 flex justify-end space-x-3">
               <button onClick={onClose} className="px-4 py-2 text-gray-600">Cancel</button>
               <button className="px-6 py-2 bg-violet-600 text-white rounded-lg" onClick={() => {
                   onSubmit({
                       id: 'r' + Date.now(),
                       clubId: user?.clubId || '',
                       clubName: user?.name || '',
                       eventId: event.id,
                       eventName: event.name,
                       date: event.date,
                       summary,
                       outcome,
                       status: 'Submitted'
                   });
                   showToast('Report Submitted!', 'success'); 
                   onClose();
               }}>Submit</button>
             </div>
          </div>
        </div>
    )
}

const CreateEventModal = ({ onClose, clubId, addEvent, showToast }: any) => {
    const [formData, setFormData] = useState<Partial<Event>>({
        name: '',
        date: '',
        time: '',
        venue: '',
        description: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addEvent({
            id: 'e' + Date.now(),
            clubId,
            name: formData.name!,
            date: formData.date!,
            time: formData.time!,
            venue: formData.venue!,
            description: formData.description!,
            objectives: ['Learn', 'Grow'],
            status: 'Upcoming',
            posterUrl: 'https://picsum.photos/800/400',
            registeredCount: 0
        });
        showToast("Event Created Successfully!", 'success');
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white w-full max-w-lg rounded-2xl p-6">
                <h2 className="text-xl font-bold mb-4">Create New Event</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input className="w-full border p-3 rounded-xl" placeholder="Event Name" required onChange={e => setFormData({...formData, name: e.target.value})} />
                    <div className="grid grid-cols-2 gap-4">
                        <input className="w-full border p-3 rounded-xl" type="date" required onChange={e => setFormData({...formData, date: e.target.value})} />
                        <input className="w-full border p-3 rounded-xl" type="time" required onChange={e => setFormData({...formData, time: e.target.value})} />
                    </div>
                    <input className="w-full border p-3 rounded-xl" placeholder="Venue" required onChange={e => setFormData({...formData, venue: e.target.value})} />
                    <textarea className="w-full border p-3 rounded-xl h-24" placeholder="Description" required onChange={e => setFormData({...formData, description: e.target.value})} />
                    <div className="flex space-x-3 pt-2">
                        <button type="button" onClick={onClose} className="flex-1 text-gray-500 py-3 rounded-xl border border-gray-200">Cancel</button>
                        <button type="submit" className="flex-1 bg-violet-600 text-white py-3 rounded-xl font-bold">Publish Event</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

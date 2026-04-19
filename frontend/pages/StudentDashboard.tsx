import React, { useState } from 'react';
import { useApp } from '../store';
import { Calendar, MapPin, Award, CheckCircle, Clock, Search, ChevronRight, UserPlus, Trophy, ShoppingBag, Megaphone, Star, X as CloseIcon } from 'lucide-react';

const FeedbackModal = ({ event, onClose, onSubmit }: any) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-900">Event Feedback</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><CloseIcon size={24} /></button>
        </div>
        <p className="text-sm text-gray-500 mb-4">How was your experience at {event.name}?</p>
        <div className="flex justify-center space-x-2 mb-6">
          {[1, 2, 3, 4, 5].map((star) => (
            <button key={star} onClick={() => setRating(star)} className={`p-1 ${rating >= star ? 'text-yellow-400' : 'text-gray-300'}`}>
              <Star size={32} fill={rating >= star ? 'currentColor' : 'none'} />
            </button>
          ))}
        </div>
        <textarea 
          value={comment} 
          onChange={e => setComment(e.target.value)} 
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-violet-500 outline-none h-24 mb-6" 
          placeholder="Share your thoughts..."
        />
        <button 
          onClick={() => {
            onSubmit({ id: Date.now().toString(), eventId: event.id, rating, comment, date: new Date().toISOString().split('T')[0] });
            onClose();
          }}
          className="w-full bg-violet-600 text-white py-3 rounded-xl font-bold hover:bg-violet-700 transition-colors"
        >
          Submit Feedback
        </button>
      </div>
    </div>
  );
};

export const StudentDashboard = () => {
  const { currentUser, clubs, events, registrations, registerForEvent, markAttendance, currentView, joinClub, recruitmentOpen, users, announcements, rewards, redeemReward, submitFeedback, getMemberProgress, getClubLeaderboard, showToast } = useApp();
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [otpInput, setOtpInput] = useState('');
  const [selectedClubId, setSelectedClubId] = useState<string | null>(null);
  const [viewingProgressClubId, setViewingProgressClubId] = useState<string | null>(null);
  const [showFeedbackModal, setShowFeedbackModal] = useState<Event | null>(null);

  const myRegistrations = registrations.filter(r => r.studentId === currentUser?.id);
  const registeredEventIds = myRegistrations.map(r => r.eventId);

  const handleRegister = (eventId: string, eventName: string) => {
       registerForEvent(eventId);
       showToast("Registration Successful! Add to your calendar.", 'success');
  };

  const handleJoinClub = (clubId: string, clubName: string) => {
      if (!recruitmentOpen) {
          showToast("Recruitment is currently closed for this session.", 'error');
          return;
      }
      joinClub(clubId);
      showToast(`Welcome to ${clubName}!`, 'success');
  };

  const handleAttendance = async (eventId: string) => {
      const result = await markAttendance(eventId, otpInput);
      showToast(result.message, result.success ? 'success' : 'error');
      if(result.success) {
          setOtpInput('');
          setSelectedEventId(null);
      }
  };

  // Detailed Club View Logic
  if (currentView === 'clubs') {
      if (viewingProgressClubId) {
          const club = clubs.find(c => c.id === viewingProgressClubId);
          const progress = getMemberProgress(currentUser?.id || '', viewingProgressClubId);
          const leaderboard = getClubLeaderboard(viewingProgressClubId);
          const attendedEvents = registrations
              .filter(r => r.studentId === currentUser?.id && r.status === 'Attended')
              .map(r => events.find(e => e.id === r.eventId))
              .filter(e => e?.clubId === viewingProgressClubId);

          if (!club) return <div>Club not found</div>;

          return (
              <div className="space-y-8">
                  <button onClick={() => setViewingProgressClubId(null)} className="text-violet-600 font-medium flex items-center mb-4">
                      <ChevronRight className="rotate-180 mr-1" size={16}/> Back to Club Details
                  </button>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      {/* My Progress Stats */}
                      <div className="lg:col-span-2 space-y-8">
                          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                              <div className="flex items-center justify-between mb-8">
                                  <div>
                                      <h2 className="text-3xl font-black text-gray-900">My Club Progress</h2>
                                      <p className="text-gray-500 font-medium">{club.name}</p>
                                  </div>
                                  <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center text-violet-600">
                                      <Trophy size={32} />
                                  </div>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                  <div className="bg-violet-50 p-6 rounded-2xl border border-violet-100">
                                      <p className="text-[10px] text-violet-400 uppercase font-black tracking-widest mb-1">Points Earned</p>
                                      <p className="text-4xl font-black text-violet-600">{progress?.points || 0}</p>
                                  </div>
                                  <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                                      <p className="text-[10px] text-indigo-400 uppercase font-black tracking-widest mb-1">Badges</p>
                                      <p className="text-4xl font-black text-indigo-600">{progress?.badges.length || 0}</p>
                                  </div>
                                  <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                                      <p className="text-[10px] text-blue-400 uppercase font-black tracking-widest mb-1">Events Attended</p>
                                      <p className="text-4xl font-black text-blue-600">{attendedEvents.length}</p>
                                  </div>
                              </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                              {/* Badges Section */}
                              <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                                  <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center">
                                      <Award className="mr-2 text-yellow-500" size={24}/> Badges Collected
                                  </h3>
                                  <div className="grid grid-cols-2 gap-4">
                                      {progress?.badges.map((badge, i) => (
                                          <div key={i} className="bg-gray-50 p-4 rounded-2xl border border-gray-100 flex flex-col items-center text-center">
                                              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-yellow-500 mb-2 shadow-sm">
                                                  <Award size={24} />
                                              </div>
                                              <p className="text-xs font-black text-gray-900">{badge}</p>
                                          </div>
                                      ))}
                                      {(!progress?.badges || progress.badges.length === 0) && (
                                          <div className="col-span-2 py-8 text-center text-gray-400 text-sm font-medium">
                                              No badges earned yet.
                                          </div>
                                      )}
                                  </div>
                              </div>

                              {/* Attended Events Section */}
                              <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                                  <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center">
                                      <Calendar className="mr-2 text-blue-500" size={24}/> Recent Attendance
                                  </h3>
                                  <div className="space-y-4">
                                      {attendedEvents.map((event, i) => (
                                          <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 border border-gray-100">
                                              <div>
                                                  <p className="font-black text-gray-900 text-sm">{event?.name}</p>
                                                  <p className="text-[10px] text-gray-500 font-bold">{event?.date}</p>
                                              </div>
                                              <div className="bg-green-100 text-green-700 p-2 rounded-xl">
                                                  <CheckCircle size={16} />
                                              </div>
                                          </div>
                                      ))}
                                      {attendedEvents.length === 0 && (
                                          <div className="py-8 text-center text-gray-400 text-sm font-medium">
                                              No events attended yet.
                                          </div>
                                      )}
                                  </div>
                              </div>
                          </div>
                      </div>

                      {/* Club Leaderboard */}
                      <div className="lg:col-span-1">
                          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm sticky top-8">
                              <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center">
                                  <Trophy className="mr-2 text-yellow-500" size={24}/> Club Leaderboard
                              </h3>
                              <div className="space-y-4">
                                  {leaderboard.map((entry, i) => (
                                      <div 
                                        key={entry.userId} 
                                        className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${entry.userId === currentUser?.id ? 'bg-violet-600 border-violet-600 text-white shadow-lg shadow-violet-200' : 'bg-gray-50 border-gray-100 text-gray-900'}`}
                                      >
                                          <div className="flex items-center gap-3">
                                              <span className={`w-6 text-center font-black ${entry.userId === currentUser?.id ? 'text-white' : i < 3 ? 'text-yellow-600' : 'text-gray-400'}`}>
                                                  {entry.rank}
                                              </span>
                                              <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm ${entry.userId === currentUser?.id ? 'bg-white/20' : 'bg-white border border-gray-200'}`}>
                                                  {entry.userName[0]}
                                              </div>
                                              <div>
                                                  <p className="font-black text-sm truncate max-w-[100px]">{entry.userName}</p>
                                                  <p className={`text-[10px] font-bold ${entry.userId === currentUser?.id ? 'text-white/70' : 'text-gray-400'}`}>
                                                      {entry.badges.length} Badges
                                                  </p>
                                              </div>
                                          </div>
                                          <p className="font-black text-sm">{entry.points} pts</p>
                                      </div>
                                  ))}
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          );
      }

      if (selectedClubId) {
          const club = clubs.find(c => c.id === selectedClubId);
          const isMember = currentUser?.joinedClubIds?.includes(club?.id || '');

          if (!club) return <div>Club not found</div>;
          return (
              <div className="space-y-6">
                  <button onClick={() => setSelectedClubId(null)} className="text-violet-600 font-medium flex items-center mb-4">
                      <ChevronRight className="rotate-180 mr-1" size={16}/> Back to Directory
                  </button>
                  <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                      <div className="h-48 bg-gradient-to-r from-violet-600 to-indigo-600 relative">
                          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                          <div className="absolute -bottom-16 left-8">
                              <img src={club.logoUrl} className="w-32 h-32 rounded-3xl object-cover bg-white p-2 shadow-xl border-4 border-white" alt={club.name} />
                          </div>
                      </div>
                      <div className="pt-20 pb-8 px-8">
                          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                              <div>
                                  <h1 className="text-4xl font-black text-gray-900 tracking-tight">{club.name}</h1>
                                  <p className="text-violet-600 font-bold text-lg mt-1">{club.category} Club</p>
                              </div>
                              <div className="flex items-center gap-4">
                                  {isMember ? (
                                      <div className="flex items-center gap-3">
                                          <div className="bg-green-50 text-green-700 px-6 py-3 rounded-2xl font-black flex items-center border border-green-100">
                                              <CheckCircle size={20} className="mr-2"/> MEMBER
                                          </div>
                                          <button 
                                            onClick={() => setViewingProgressClubId(club.id)}
                                            className="bg-violet-50 text-violet-600 px-6 py-3 rounded-2xl font-black flex items-center border border-violet-100 hover:bg-violet-100 transition-all"
                                          >
                                              <Trophy size={20} className="mr-2"/> TRACK PROGRESS
                                          </button>
                                      </div>
                                  ) : (
                                      <button 
                                        onClick={() => handleJoinClub(club.id, club.name)}
                                        disabled={!recruitmentOpen}
                                        className={`px-8 py-3 rounded-2xl font-black text-white flex items-center shadow-lg transition-all transform hover:scale-105 active:scale-95 ${recruitmentOpen ? 'bg-violet-600 hover:bg-violet-700 shadow-violet-200' : 'bg-gray-400 cursor-not-allowed shadow-none'}`}
                                      >
                                          <UserPlus size={20} className="mr-2"/> 
                                          {recruitmentOpen ? 'JOIN CLUB' : 'RECRUITMENT CLOSED'}
                                      </button>
                                  )}
                              </div>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
                              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                                  <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mb-1">Members</p>
                                  <p className="text-2xl font-black text-gray-900">{club.memberCount}</p>
                              </div>
                              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                                  <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mb-1">Founded</p>
                                  <p className="text-2xl font-black text-gray-900">{club.foundedYear}</p>
                              </div>
                              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                                  <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mb-1">Category</p>
                                  <p className="text-2xl font-black text-gray-900">{club.category}</p>
                              </div>
                              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                                  <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mb-1">Recruitment</p>
                                  <p className={`text-2xl font-black ${recruitmentOpen ? 'text-green-600' : 'text-red-600'}`}>
                                      {recruitmentOpen ? 'OPEN' : 'CLOSED'}
                                  </p>
                              </div>
                          </div>

                          <div className="mt-10">
                              <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-4">About the Club</h3>
                              <p className="text-gray-600 leading-relaxed text-lg">{club.description}</p>
                          </div>
                      </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                          <h3 className="text-xl font-black text-gray-900 mb-6">Vision & Mission</h3>
                          <div className="space-y-6">
                              <div className="relative pl-6 border-l-4 border-violet-200">
                                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Our Vision</h4>
                                  <p className="text-gray-700 italic text-lg leading-relaxed">"{club.vision}"</p>
                              </div>
                              <div className="relative pl-6 border-l-4 border-indigo-200">
                                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Our Mission</h4>
                                  <p className="text-gray-700 italic text-lg leading-relaxed">"{club.mission}"</p>
                              </div>
                          </div>
                      </div>
                      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                           <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center">
                               <UserPlus className="mr-2 text-violet-600" size={24}/> Club Bearers
                           </h3>
                           <div className="space-y-8">
                               <div>
                                   <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Faculty Coordinators</h4>
                                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                       {club.facultyCoordinators.map((fc, i) => (
                                           <div key={i} className="flex items-center space-x-4 p-3 rounded-2xl bg-gray-50 border border-gray-100">
                                               <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center font-black text-gray-400 border border-gray-200 shadow-sm">{fc.name[0]}</div>
                                               <div>
                                                   <p className="font-black text-gray-900 text-sm">{fc.name}</p>
                                                   <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tight">{fc.role}</p>
                                                   <p className="text-[10px] text-violet-600 font-bold">{fc.dept}</p>
                                               </div>
                                           </div>
                                       ))}
                                   </div>
                               </div>
                               <div>
                                   <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Student Bearers</h4>
                                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                       {club.studentBearers.map((sb, i) => (
                                           <div key={i} className="flex items-center space-x-4 p-3 rounded-2xl bg-violet-50/50 border border-violet-100">
                                               <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center font-black text-violet-600 border border-violet-100 shadow-sm">{sb.name[0]}</div>
                                               <div>
                                                   <p className="font-black text-gray-900 text-sm">{sb.name}</p>
                                                   <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tight">{sb.role}</p>
                                                   <p className="text-[10px] text-violet-600 font-bold">{sb.dept}</p>
                                               </div>
                                           </div>
                                       ))}
                                   </div>
                               </div>
                           </div>
                      </div>
                  </div>
              </div>
          );
      }
      return (
          <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">Explore Clubs</h2>
              {!recruitmentOpen && (
                  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 text-yellow-700 text-sm">
                      Recruitment for clubs is currently closed. You can view details but cannot join.
                  </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {clubs.map(club => (
                      <div 
                         key={club.id} 
                         onClick={() => setSelectedClubId(club.id)}
                         className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                      >
                          <img src={club.logoUrl} className="w-20 h-20 rounded-full object-cover mb-4 bg-gray-50" alt={club.name} />
                          <h3 className="text-lg font-bold text-gray-800">{club.name}</h3>
                          <span className="text-xs text-gray-500 mb-4">{club.category}</span>
                          <div className="flex items-center space-x-3">
                              <button className="text-violet-600 text-sm font-medium flex items-center">View Details <ChevronRight size={14} /></button>
                              {!currentUser?.joinedClubIds?.includes(club.id) && recruitmentOpen && (
                                  <button 
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleJoinClub(club.id, club.name);
                                    }}
                                    className="bg-violet-50 text-violet-600 px-3 py-1 rounded-lg text-xs font-bold hover:bg-violet-100"
                                  >
                                      Join
                                  </button>
                              )}
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      )
  }

  // Schedule View
  if (currentView === 'schedule' || currentView === 'my_events' /* Fallback compatibility */) {
      return (
        <div className="space-y-6">
             <h2 className="text-2xl font-bold text-gray-900">My Event Schedule</h2>
             {myRegistrations.length === 0 && <p className="text-gray-500">No upcoming events scheduled.</p>}
             {myRegistrations.map(reg => {
                 const event = events.find(e => e.id === reg.eventId);
                 if(!event) return null;
                 return (
                     <div key={reg.eventId} className="bg-white p-6 rounded-2xl border border-gray-200 flex flex-col md:flex-row items-center justify-between">
                         <div className="flex-1">
                             <h3 className="text-lg font-bold text-gray-900">{event.name}</h3>
                             <div className="flex items-center space-x-3 text-sm text-gray-500 mt-1">
                                 <span className={`px-2 py-0.5 rounded text-xs ${reg.status === 'Attended' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{reg.status}</span>
                                 <span>{event.date}</span>
                                 <span>{event.venue}</span>
                             </div>
                         </div>
                         
                         <div className="mt-4 md:mt-0">
                             {reg.status === 'Registered' && !reg.otpEntered && (
                                 <div className="flex space-x-2">
                                     {selectedEventId === event.id ? (
                                         <div className="flex items-center space-x-2 animate-in fade-in slide-in-from-right">
                                             <input 
                                                type="text" 
                                                className="border border-violet-300 rounded-lg px-3 py-2 w-32 focus:outline-none focus:ring-2 focus:ring-violet-500"
                                                placeholder="Enter OTP"
                                                value={otpInput}
                                                onChange={(e) => setOtpInput(e.target.value)}
                                             />
                                             <button onClick={() => handleAttendance(event.id)} className="bg-violet-600 text-white px-4 py-2 rounded-lg text-sm">Submit</button>
                                         </div>
                                     ) : (
                                        <button 
                                          onClick={() => setSelectedEventId(event.id)}
                                          className="bg-gray-900 text-white px-6 py-2 rounded-lg text-sm hover:bg-gray-700 flex items-center"
                                        >
                                            <Clock size={16} className="mr-2"/> Mark Attendance
                                        </button>
                                     )}
                                 </div>
                             )}
                             {reg.status === 'Attended' && (
                                 <div className="text-green-600 flex items-center text-sm font-medium">
                                     <Award size={18} className="mr-1"/> Certificate Earned
                                     <button 
                                       onClick={() => setShowFeedbackModal(event)}
                                       className="ml-4 text-violet-600 hover:underline flex items-center"
                                     >
                                         <Star size={14} className="mr-1"/> Rate Event
                                     </button>
                                 </div>
                             )}
                         </div>
                     </div>
                 )
             })}
        </div>
      );
  }
  
  // Achievements View
  if (currentView === 'achievements') {
      const topStudents = [...users].filter(u => u.role === 'student').sort((a, b) => (b.points || 0) - (a.points || 0)).slice(0, 10);

      return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center"><Award size={24} className="mr-2 text-yellow-500"/> My Badges</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                       {currentUser?.badges?.map((badge, i) => (
                          <div key={i} className="bg-white p-6 rounded-xl border border-gray-200 flex flex-col items-center text-center hover:border-violet-300 transition-colors">
                             <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 mb-3">
                                <Award size={32} />
                             </div>
                             <span className="font-bold text-gray-800">{badge}</span>
                             <span className="text-xs text-gray-400 mt-1">Earned 2025</span>
                          </div>
                       ))}
                       {(!currentUser?.badges || currentUser.badges.length === 0) && <div className="col-span-3 p-12 text-center text-gray-500 bg-white rounded-2xl border border-dashed">No badges earned yet. Attend events to earn them!</div>}
                    </div>
                </div>
                <div className="lg:col-span-1 space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center"><Trophy size={24} className="mr-2 text-yellow-500"/> Leaderboard</h2>
                    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
                        {topStudents.map((s, i) => (
                            <div key={s.id} className={`p-4 flex items-center justify-between border-b last:border-0 ${s.id === currentUser?.id ? 'bg-violet-50' : ''}`}>
                                <div className="flex items-center space-x-3">
                                    <span className={`w-6 text-center font-bold ${i < 3 ? 'text-yellow-600' : 'text-gray-400'}`}>{i + 1}</span>
                                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold">{s.name[0]}</div>
                                    <span className={`text-sm font-medium ${s.id === currentUser?.id ? 'text-violet-700 font-bold' : 'text-gray-700'}`}>{s.name}</span>
                                </div>
                                <span className="text-sm font-bold text-violet-600">{s.points} pts</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
      );
  }

  if (currentView === 'rewards') {
      return (
          <div className="space-y-6">
              <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-900 flex items-center"><ShoppingBag size={24} className="mr-2 text-pink-500"/> Rewards Store</h2>
                  <div className="bg-violet-100 px-4 py-2 rounded-xl text-violet-700 font-bold">
                      Your Balance: {currentUser?.points || 0} pts
                  </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {rewards.map(r => (
                      <div key={r.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                          <img src={r.imageUrl} className="h-48 w-full object-cover" alt={r.name} />
                          <div className="p-6 flex-1 flex flex-col">
                              <h3 className="text-xl font-bold text-gray-900">{r.name}</h3>
                              <p className="text-gray-500 text-sm mt-2 flex-1">{r.description}</p>
                              <div className="mt-6 flex items-center justify-between">
                                  <span className="text-lg font-bold text-violet-600">{r.pointsCost} pts</span>
                                  <button 
                                    onClick={() => {
                                        const res = redeemReward(r.id);
                                        showToast(res.message, res.success ? 'success' : 'error');
                                    }}
                                    className="bg-violet-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-violet-700 transition-colors"
                                  >
                                      Redeem
                                  </button>
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      )
  }

  // Default Dashboard View
  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Hello, {currentUser?.name} 👋</h1>
          <p className="opacity-90">Roll No: {currentUser?.username} • {currentUser?.department} • Batch {currentUser?.batch}</p>
          <div className="mt-6 flex space-x-6">
             <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 min-w-[120px]">
                <div className="text-2xl font-bold">{currentUser?.points || 0}</div>
                <div className="text-xs opacity-80 uppercase tracking-wider">Points</div>
             </div>
             <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 min-w-[120px]">
                <div className="text-2xl font-bold">{myRegistrations.filter(r => r.status === 'Attended').length}</div>
                <div className="text-xs opacity-80 uppercase tracking-wider">Attended</div>
             </div>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10">
           <Award size={200} />
        </div>
      </div>

      {/* Announcements & Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
              <div className="flex justify-between items-center">
                 <h2 className="text-xl font-bold text-gray-900">Upcoming Events</h2>
                 <div className="relative">
                     <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                     <input className="pl-10 pr-4 py-2 bg-white border rounded-xl text-sm w-64 focus:outline-none focus:ring-2 focus:ring-violet-500" placeholder="Search events..." />
                 </div>
              </div>

              {/* Explore Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {events.filter(e => e.status !== 'Completed').map(event => {
                     const isRegistered = registeredEventIds.includes(event.id);
                     const club = clubs.find(c => c.id === event.clubId);
                     return (
                         <div key={event.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition group">
                            <div className="h-40 bg-gray-200 relative overflow-hidden">
                               <img src={event.posterUrl} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" alt={event.name} />
                               <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-violet-800">
                                   {club?.name}
                               </div>
                            </div>
                            <div className="p-6">
                               <div className="flex justify-between items-start mb-2">
                                  <h3 className="text-xl font-bold text-gray-900">{event.name}</h3>
                               </div>
                               <p className="text-gray-500 text-sm mb-4 line-clamp-2">{event.description}</p>
                               <div className="flex items-center space-x-4 text-sm text-gray-500 mb-6">
                                  <div className="flex items-center"><Calendar size={14} className="mr-1"/> {event.date}</div>
                                  <div className="flex items-center"><MapPin size={14} className="mr-1"/> {event.venue}</div>
                               </div>
                               {isRegistered ? (
                                   <button disabled className="w-full bg-green-100 text-green-700 font-bold py-2 rounded-xl flex items-center justify-center">
                                       <CheckCircle size={18} className="mr-2"/> Registered
                                   </button>
                               ) : (
                                   <button 
                                     onClick={() => handleRegister(event.id, event.name)}
                                     className="w-full bg-violet-600 text-white font-bold py-3 rounded-xl hover:bg-violet-700 transition"
                                   >
                                       Register Now
                                   </button>
                               )}
                            </div>
                         </div>
                     );
                 })}
              </div>
          </div>

          <div className="lg:col-span-1 space-y-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center"><Megaphone size={20} className="mr-2 text-violet-600"/> Announcements</h2>
              <div className="space-y-4">
                  {announcements.filter(a => a.target === 'all' || a.target === 'students').map(a => (
                      <div key={a.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:border-violet-200 transition-colors">
                          <h3 className="font-bold text-gray-900 text-sm mb-1">{a.title}</h3>
                          <p className="text-gray-500 text-xs line-clamp-2">{a.content}</p>
                          <div className="mt-3 flex justify-between items-center text-[10px] text-gray-400">
                              <span>{a.date}</span>
                              <span className="font-bold text-violet-600 uppercase">New</span>
                          </div>
                      </div>
                  ))}
              </div>

              <div className="bg-violet-600 rounded-2xl p-6 text-white shadow-lg shadow-violet-200">
                  <h3 className="font-bold text-lg mb-2">Need Help?</h3>
                  <p className="text-sm opacity-90 mb-4">Chat with our AI Assistant to learn more about clubs and events.</p>
                  <button onClick={() => showToast("Chatbot is available at the bottom right!", 'info')} className="w-full bg-white text-violet-600 py-2 rounded-xl font-bold text-sm">Open Chatbot</button>
              </div>
          </div>
      </div>
      {showFeedbackModal && <FeedbackModal event={showFeedbackModal} onClose={() => setShowFeedbackModal(null)} onSubmit={(f: any) => {
          submitFeedback({...f, studentId: currentUser?.id});
          showToast("Thank you for your feedback!", 'success');
      }} />}
    </div>
  );
};

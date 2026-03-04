/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Bell, 
  Search, 
  SlidersHorizontal, 
  Bookmark, 
  MapPin, 
  Plus, 
  Home, 
  Briefcase, 
  MessageSquare, 
  User as UserIcon, 
  ArrowLeft, 
  Share2, 
  Clock, 
  CheckCircle2, 
  Star, 
  ArrowRight,
  Settings,
  Send,
  FileText,
  GraduationCap,
  MoreVertical,
  ChevronLeft,
  Compass,
  CheckCircle,
  Eye,
  Megaphone,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CATEGORIES } from './constants';
import { Screen, Job, Notification as NotificationType, AppUser, Application } from './types';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [notifications, setNotifications] = useState<NotificationType[]>([]);
  const [user, setUser] = useState<AppUser | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({ type: '', workMode: '' });

  const fetchData = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams({
        search: searchQuery,
        type: filters.type,
        workMode: filters.workMode
      });
      const [jobsRes, notifsRes] = await Promise.all([
        fetch(`/api/jobs?${queryParams}`),
        fetch('/api/notifications')
      ]);
      const jobsData = await jobsRes.json();
      const notifsData = await notifsRes.json();
      setJobs(jobsData);
      setNotifications(notifsData);

      if (user) {
        const appsRes = await fetch(`/api/user/${user.id}/applications`);
        const appsData = await appsRes.json();
        setApplications(appsData);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, [searchQuery, filters, user]);

  const handleApply = async (jobId: string) => {
    if (!user) {
      setCurrentScreen('auth');
      return;
    }
    try {
      const res = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobId, userId: user.id })
      });
      if (res.ok) {
        const newApp = await res.json();
        setApplications(prev => [...prev, newApp]);
        alert('Ứng tuyển thành công!');
      }
    } catch (error) {
      console.error('Error applying:', error);
    }
  };

  const handleToggleBookmark = async (id: string) => {
    try {
      await fetch(`/api/jobs/${id}/bookmark`, { method: 'POST' });
      setJobs(prev => prev.map(j => j.id === id ? { ...j, isBookmarked: !j.isBookmarked } : j));
      if (selectedJob?.id === id) {
        setSelectedJob(prev => prev ? { ...prev, isBookmarked: !prev.isBookmarked } : null);
      }
    } catch (error) {
      console.error('Error toggling bookmark:', error);
    }
  };

  const handleMarkAsRead = async (id: string) => {
    try {
      await fetch(`/api/notifications/${id}/read`, { method: 'POST' });
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  const navigateToJob = (job: Job) => {
    setSelectedJob(job);
    setCurrentScreen('job-detail');
  };

  const renderScreen = () => {
    if (loading && jobs.length === 0) {
      return (
        <div className="flex-1 flex items-center justify-center bg-background-light">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      );
    }

    switch (currentScreen) {
      case 'home':
        return (
          <HomeScreen 
            jobs={jobs} 
            onJobClick={navigateToJob} 
            onNotificationClick={() => setCurrentScreen('notifications')} 
            onToggleBookmark={handleToggleBookmark}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            filters={filters}
            setFilters={setFilters}
          />
        );
      case 'job-detail':
        return (
          <JobDetailScreen 
            job={selectedJob} 
            onBack={() => setCurrentScreen('home')} 
            onToggleBookmark={handleToggleBookmark}
            onApply={handleApply}
            isApplied={applications.some(a => a.jobId === selectedJob?.id)}
          />
        );
      case 'profile':
        return (
          <ProfileScreen 
            user={user} 
            applications={applications}
            onBack={() => setCurrentScreen('home')} 
            onLoginClick={() => setCurrentScreen('auth')}
            onLogout={() => { setUser(null); setApplications([]); }}
          />
        );
      case 'notifications':
        return (
          <NotificationScreen 
            notifications={notifications} 
            onBack={() => setCurrentScreen('home')} 
            onMarkAsRead={handleMarkAsRead}
          />
        );
      case 'auth':
        return (
          <AuthScreen 
            onBack={() => setCurrentScreen('home')} 
            onSuccess={(u) => { setUser(u); setCurrentScreen('profile'); }}
          />
        );
      default:
        return (
          <HomeScreen 
            jobs={jobs} 
            onJobClick={navigateToJob} 
            onNotificationClick={() => setCurrentScreen('notifications')} 
            onToggleBookmark={handleToggleBookmark}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            filters={filters}
            setFilters={setFilters}
          />
        );
    }
  };

  return (
    <div className="relative flex min-h-screen w-full max-w-[430px] mx-auto flex-col bg-background-light overflow-x-hidden shadow-2xl font-sans">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          className="flex-1 flex flex-col"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-slate-200 px-4 pb-6 pt-2 flex justify-between items-center z-50">
        <button 
          onClick={() => setCurrentScreen('home')}
          className={`flex flex-col items-center gap-1 ${currentScreen === 'home' ? 'text-primary' : 'text-slate-400'}`}
        >
          <Home size={24} fill={currentScreen === 'home' ? 'currentColor' : 'none'} />
          <span className="text-[10px] font-bold">Trang chủ</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <Briefcase size={24} />
          <span className="text-[10px] font-medium">Việc làm</span>
        </button>
        <div className="relative -top-6">
          <button className="size-14 bg-primary text-white rounded-full shadow-lg shadow-primary/40 flex items-center justify-center border-4 border-background-light">
            <Plus size={32} />
          </button>
        </div>
        <button 
          onClick={() => setCurrentScreen('notifications')}
          className={`flex flex-col items-center gap-1 ${currentScreen === 'notifications' ? 'text-primary' : 'text-slate-400'}`}
        >
          <Bell size={24} fill={currentScreen === 'notifications' ? 'currentColor' : 'none'} />
          <span className="text-[10px] font-medium">Thông báo</span>
        </button>
        <button 
          onClick={() => setCurrentScreen('profile')}
          className={`flex flex-col items-center gap-1 ${currentScreen === 'profile' ? 'text-primary' : 'text-slate-400'}`}
        >
          <UserIcon size={24} fill={currentScreen === 'profile' ? 'currentColor' : 'none'} />
          <span className="text-[10px] font-medium">Hồ sơ</span>
        </button>
      </nav>
    </div>
  );
}

function HomeScreen({ 
  jobs, 
  onJobClick, 
  onNotificationClick, 
  onToggleBookmark,
  searchQuery,
  setSearchQuery,
  filters,
  setFilters
}: { 
  jobs: Job[], 
  onJobClick: (job: Job) => void, 
  onNotificationClick: () => void, 
  onToggleBookmark: (id: string) => void,
  searchQuery: string,
  setSearchQuery: (q: string) => void,
  filters: { type: string, workMode: string },
  setFilters: (f: any) => void
}) {
  const featuredJobs = jobs.filter(j => !j.isRecent);
  const recentlyViewedJobs = jobs.filter(j => j.isRecent);
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="flex-1 pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background-light/80 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border border-primary/20">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLMWLAo-8-5C-OyP-s0fgVguSk5CMgHjR8XPM4PsnizIl0A1IGgjSQzHqxtRVZjA2GKoYC2V8r3dt4uQDQvibGREoOSg3-ScLf9hfZT-uE24yfE-4ar20IDaRVT9Hk1ZXnlCrPVJVbl0gCFGx_9zkVU8xlBbJvQfpXmfsBfhAA6s6C_Z5sh1WjPSA9ugycUOPUIfoJgVaMiBri34rNIMtODfZwfg2fSJ4pfhjgkG6Y5YUe3AvxoozdwO4GUhvwto7xLK6XlM5v7rMg" 
              alt="User"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">Chào buổi sáng</p>
            <h1 className="text-base font-bold leading-tight">Chợ việc làm</h1>
          </div>
        </div>
        <button 
          onClick={onNotificationClick}
          className="relative size-10 flex items-center justify-center rounded-full bg-white shadow-sm border border-slate-200"
        >
          <Bell size={20} className="text-slate-600" />
          <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </header>

      {/* Hero Search */}
      <section className="px-4 pt-6 pb-4">
        <h2 className="text-2xl font-bold mb-4">Tìm công việc <span className="text-primary">mơ ước</span> của bạn</h2>
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search size={20} className="text-slate-400 group-focus-within:text-primary transition-colors" />
          </div>
          <input 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border-slate-200 rounded-xl py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm placeholder:text-slate-400 outline-none" 
            placeholder="Vị trí, công ty hoặc từ khóa..." 
            type="text"
          />
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`absolute inset-y-2 right-2 px-3 rounded-lg flex items-center justify-center transition-colors ${showFilters ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600'}`}
          >
            <SlidersHorizontal size={20} />
          </button>
        </div>

        {/* Advanced Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-4 space-y-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Hình thức</label>
                  <select 
                    value={filters.type}
                    onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-sm outline-none"
                  >
                    <option value="">Tất cả</option>
                    <option value="Toàn thời gian">Toàn thời gian</option>
                    <option value="Hợp đồng">Hợp đồng</option>
                    <option value="Bán thời gian">Bán thời gian</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Chế độ</label>
                  <select 
                    value={filters.workMode}
                    onChange={(e) => setFilters({ ...filters, workMode: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-sm outline-none"
                  >
                    <option value="">Tất cả</option>
                    <option value="On-site">On-site</option>
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
              </div>
              <button 
                onClick={() => setFilters({ type: '', workMode: '' })}
                className="w-full py-2 text-xs font-bold text-primary bg-primary/5 rounded-lg"
              >
                Đặt lại bộ lọc
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Categories */}
      <section className="py-4">
        <div className="flex items-center justify-between px-4 mb-4">
          <h3 className="text-lg font-bold">Ngành nghề phổ biến</h3>
          <button className="text-sm font-medium text-primary">Tất cả</button>
        </div>
        <div className="flex gap-4 overflow-x-auto px-4 hide-scrollbar">
          {CATEGORIES.map((cat, idx) => (
            <div key={idx} className="flex-shrink-0 flex flex-col items-center gap-2 group cursor-pointer">
              <div className="size-20 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center transition-transform group-active:scale-95 overflow-hidden relative">
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <img 
                  className="w-12 h-12" 
                  src={cat.icon} 
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-[13px] font-semibold">{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Recently Viewed Jobs */}
      {recentlyViewedJobs.length > 0 && (
        <section className="py-4">
          <div className="flex items-center justify-between px-4 mb-4">
            <h3 className="text-lg font-bold">Việc làm vừa xem</h3>
            <button className="text-sm font-medium text-primary">Xóa tất cả</button>
          </div>
          <div className="flex gap-4 overflow-x-auto px-4 hide-scrollbar">
            {recentlyViewedJobs.map((job) => (
              <div 
                key={job.id} 
                onClick={() => onJobClick(job)}
                className="flex-shrink-0 w-64 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-3 cursor-pointer hover:border-primary/30 transition-colors"
              >
                <div className="flex gap-3 items-center">
                  <div className="size-10 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center p-1.5">
                    <img className="w-full h-full object-contain" src={job.logo} alt={job.company} referrerPolicy="no-referrer" />
                  </div>
                  <div className="overflow-hidden">
                    <h4 className="font-bold text-sm truncate">{job.title}</h4>
                    <p className="text-[10px] text-slate-500 font-medium truncate">{job.company}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-slate-500">
                    <MapPin size={12} />
                    <span className="text-[10px] font-medium truncate">{job.location}</span>
                  </div>
                  <p className="text-primary font-bold text-xs">{job.salary}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Featured Jobs */}
      <section className="px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">Việc làm nổi bật</h3>
          <button className="text-sm font-medium text-primary">Xem thêm</button>
        </div>
        <div className="space-y-4">
          {featuredJobs.map((job) => (
            <div 
              key={job.id} 
              onClick={() => onJobClick(job)}
              className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-4 cursor-pointer hover:border-primary/30 transition-colors"
            >
              <div className="flex justify-between items-start">
                <div className="flex gap-3">
                  <div className="size-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-2">
                    <img className="w-full h-full object-contain" src={job.logo} alt={job.company} referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="font-bold text-base">{job.title}</h4>
                    <p className="text-xs text-slate-500 font-medium">{job.company}</p>
                  </div>
                </div>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleBookmark(job.id);
                  }}
                  className={job.isBookmarked ? "text-primary" : "text-slate-400"}
                >
                  <Bookmark size={20} fill={job.isBookmarked ? "currentColor" : "none"} />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-md uppercase">{job.type}</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-md uppercase">{job.workMode}</span>
              </div>
              <div className="flex items-center justify-between mt-1 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-1 text-slate-500">
                  <MapPin size={14} />
                  <span className="text-xs font-medium">{job.location}</span>
                </div>
                <p className="text-primary font-bold text-sm">{job.salary}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function JobDetailScreen({ 
  job, 
  onBack, 
  onToggleBookmark,
  onApply,
  isApplied
}: { 
  job: Job | null, 
  onBack: () => void, 
  onToggleBookmark: (id: string) => void,
  onApply: (id: string) => void,
  isApplied: boolean
}) {
  if (!job) return null;

  return (
    <div className="flex-1 bg-white pb-24">
      {/* Top Bar */}
      <div className="sticky top-0 z-10 flex items-center bg-white/80 backdrop-blur-md p-4 justify-between border-b border-slate-100">
        <button onClick={onBack} className="text-slate-900 flex size-10 items-center justify-center cursor-pointer">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-slate-900 text-lg font-bold flex-1 text-center">Chi tiết công việc</h2>
        <div className="flex w-10 items-center justify-end text-slate-900">
          <Share2 size={24} />
        </div>
      </div>

      {/* Header Info */}
      <div className="flex flex-col items-center p-6 text-center">
        <div className="size-24 rounded-xl shadow-sm border border-slate-100 overflow-hidden mb-4">
          <img className="w-full h-full object-contain p-4" src={job.logo} alt={job.company} referrerPolicy="no-referrer" />
        </div>
        <h3 className="text-xl font-bold text-slate-900">{job.company}</h3>
        <p className="text-slate-500 text-sm font-medium mt-1">{job.location}</p>
        <div className="flex items-center gap-2 mt-3">
          <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-semibold rounded">100-500 nhân viên</span>
          <span className="px-2 py-1 bg-slate-100 text-slate-500 text-xs font-semibold rounded">Công nghệ cao</span>
        </div>
      </div>

      <div className="px-6 space-y-2 text-center">
        <h1 className="text-slate-900 text-2xl font-bold leading-tight">{job.title}</h1>
        <p className="text-primary text-xl font-bold">{job.salary}</p>
      </div>

      {/* Quick Info Tags */}
      <div className="flex gap-3 px-6 mt-6 overflow-x-auto pb-2 hide-scrollbar">
        <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl shrink-0">
          <Clock size={18} className="text-primary" />
          <span className="text-sm font-medium">{job.type}</span>
        </div>
        <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl shrink-0">
          <Briefcase size={18} className="text-primary" />
          <span className="text-sm font-medium">3+ năm kinh nghiệm</span>
        </div>
      </div>

      {/* Description */}
      <div className="px-6 pt-8 space-y-4">
        <h3 className="text-slate-900 text-lg font-bold">Mô tả công việc</h3>
        <div className="text-slate-600 text-base leading-relaxed space-y-3">
          <p>Chúng tôi đang tìm kiếm một Senior Graphic Designer tài năng để dẫn dắt các dự án sáng tạo của công ty. Bạn sẽ chịu trách nhiệm chính trong việc thiết kế các ấn phẩm truyền thông, bộ nhận diện thương hiệu và UI cho các sản phẩm số.</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Lên ý tưởng và thực hiện các thiết kế cho chiến dịch Marketing.</li>
            <li>Phối hợp với bộ phận Product để tối ưu hóa trải nghiệm người dùng.</li>
            <li>Giám sát chất lượng thiết kế của các thành viên Junior trong nhóm.</li>
          </ul>
        </div>
      </div>

      {/* Requirements */}
      <div className="px-6 pt-8 space-y-4">
        <h3 className="text-slate-900 text-lg font-bold">Yêu cầu công việc</h3>
        <div className="text-slate-600 text-base space-y-3">
          {[
            "Sử dụng thành thạo Adobe Creative Suite (Photoshop, Illustrator, InDesign, Figma).",
            "Tư duy thẩm mỹ hiện đại, am hiểu về Typography và Layout.",
            "Khả năng quản lý thời gian và làm việc dưới áp lực cao.",
            "Có Portfolio ấn tượng minh chứng cho kinh nghiệm thực tế."
          ].map((req, i) => (
            <div key={i} className="flex gap-3">
              <CheckCircle2 size={20} className="text-primary shrink-0" />
              <p>{req}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits */}
      <div className="px-6 pt-8 space-y-4">
        <h3 className="text-slate-900 text-lg font-bold">Quyền lợi</h3>
        <div className="text-slate-600 text-base space-y-3">
          {[
            "Lương tháng 13 và thưởng KPI hấp dẫn theo hiệu quả công việc.",
            "Bảo hiểm sức khỏe cao cấp cho nhân viên và người thân.",
            "Môi trường làm việc trẻ trung, năng động, trà cafe miễn phí.",
            "Teambuilding hàng năm và các hoạt động nội bộ thường xuyên."
          ].map((ben, i) => (
            <div key={i} className="flex gap-3">
              <Star size={20} className="text-primary shrink-0" />
              <p>{ben}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Map */}
      <div className="px-6 pt-8 pb-12 space-y-4">
        <h3 className="text-slate-900 text-lg font-bold">Địa điểm làm việc</h3>
        <div className="w-full h-40 rounded-xl overflow-hidden relative border border-slate-100">
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzmi0elTuHWqDgJptae9h3ZaYeH0lsREK-AY4nws3RYsJ5k6a2jTT03y2Ac5mLmmpyYQOpowp-7ozii6GsoS_IQc92c1clqWICCo2JhwLmIIhtH_MnqLCHJqNmxGBgD8Mt2KgiznOocmKfrHXOoSQOa5S8uEZOLZuYrhxCxNHomHJJd3PSrdnrRMR-x1B51RsB5PipzJS_m3LHnPQXzQ5NZJ10ilpuHBu5dka1wmCKa2_I2ZOi8PlBuMJgaqUXKR-7nTYR4GfatD2V" 
            alt="Map"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white p-2 rounded-full shadow-lg border-2 border-primary">
              <MapPin size={24} className="text-primary" />
            </div>
          </div>
        </div>
        <p className="text-slate-500 text-sm">Lầu 12, Tòa nhà Bitexco, 2 Hải Triều, Bến Nghé, Quận 1, HCM</p>
      </div>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white/90 backdrop-blur-lg border-t border-slate-100 p-4 flex gap-4 items-center z-50">
        <button 
          onClick={() => onToggleBookmark(job.id)}
          className="flex items-center justify-center w-14 h-14 rounded-xl border-2 border-slate-100 hover:bg-slate-50 transition-colors"
        >
          <Bookmark size={24} className={job.isBookmarked ? "text-primary fill-primary" : "text-slate-400"} />
        </button>
        <button 
          disabled={isApplied}
          onClick={() => onApply(job.id)}
          className={`flex-1 font-bold h-14 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 ${isApplied ? 'bg-slate-200 text-slate-500 cursor-not-allowed' : 'bg-primary hover:bg-primary/90 text-white shadow-primary/20'}`}
        >
          <span>{isApplied ? 'Đã ứng tuyển' : 'Ứng tuyển ngay'}</span>
          {!isApplied && <ArrowRight size={20} />}
        </button>
      </div>
    </div>
  );
}

function ProfileScreen({ 
  user, 
  applications, 
  onBack, 
  onLoginClick,
  onLogout
}: { 
  user: AppUser | null, 
  applications: Application[], 
  onBack: () => void, 
  onLoginClick: () => void,
  onLogout: () => void
}) {
  const [activeTab, setActiveTab] = useState<'info' | 'applications'>('info');

  if (!user) {
    return (
      <div className="flex-1 bg-white flex flex-col items-center justify-center p-8 text-center">
        <div className="size-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
          <UserIcon size={48} className="text-slate-400" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Bạn chưa đăng nhập</h2>
        <p className="text-slate-500 mb-8">Đăng nhập để xem hồ sơ và quản lý các công việc đã ứng tuyển.</p>
        <button 
          onClick={onLoginClick}
          className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20"
        >
          Đăng nhập ngay
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center bg-white px-4 py-3 justify-between border-b border-slate-100">
        <button onClick={onBack} className="flex size-10 items-center justify-center rounded-full hover:bg-slate-100">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold flex-1 text-center">Hồ sơ cá nhân</h1>
        <button onClick={onLogout} className="flex size-10 items-center justify-end text-red-500">
          <LogOut size={20} />
        </button>
      </header>

      {/* User Info */}
      <div className="p-6 flex flex-col items-center border-b border-slate-100">
        <div className="size-24 rounded-full border-4 border-primary/10 p-1 mb-4">
          <img 
            className="w-full h-full rounded-full object-cover" 
            src={user.avatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuCLMWLAo-8-5C-OyP-s0fgVguSk5CMgHjR8XPM4PsnizIl0A1IGgjSQzHqxtRVZjA2GKoYC2V8r3dt4uQDQvibGREoOSg3-ScLf9hfZT-uE24yfE-4ar20IDaRVT9Hk1ZXnlCrPVJVbl0gCFGx_9zkVU8xlBbJvQfpXmfsBfhAA6s6C_Z5sh1WjPSA9ugycUOPUIfoJgVaMiBri34rNIMtODfZwfg2fSJ4pfhjgkG6Y5YUe3AvxoozdwO4GUhvwto7xLK6XlM5v7rMg"} 
            alt={user.name}
            referrerPolicy="no-referrer"
          />
        </div>
        <h2 className="text-xl font-bold">{user.name}</h2>
        <p className="text-slate-500 text-sm font-medium">{user.email}</p>
        <button className="mt-4 px-6 py-2 border border-slate-200 rounded-full text-sm font-bold text-slate-600">Chỉnh sửa hồ sơ</button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-100 px-4 gap-8">
        <button 
          onClick={() => setActiveTab('info')}
          className={`flex flex-col items-center justify-center border-b-[3px] pb-3 pt-4 ${activeTab === 'info' ? 'border-primary text-primary' : 'border-transparent text-slate-500'}`}
        >
          <p className="text-sm font-bold tracking-tight">Thông tin</p>
        </button>
        <button 
          onClick={() => setActiveTab('applications')}
          className={`flex flex-col items-center justify-center border-b-[3px] pb-3 pt-4 ${activeTab === 'applications' ? 'border-primary text-primary' : 'border-transparent text-slate-500'}`}
        >
          <p className="text-sm font-bold tracking-tight">Đã ứng tuyển ({applications.length})</p>
        </button>
      </div>

      {/* Tab Content */}
      <div className="p-4">
        {activeTab === 'info' ? (
          <div className="space-y-6">
            <section>
              <h3 className="text-lg font-bold mb-3">Kinh nghiệm làm việc</h3>
              <div className="space-y-4">
                {[
                  { role: 'Senior UI Designer', company: 'Tech Solutions', period: '2021 - Hiện tại' },
                  { role: 'Junior Designer', company: 'Creative Agency', period: '2019 - 2021' }
                ].map((exp, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="size-10 bg-slate-100 rounded-lg shrink-0 flex items-center justify-center">
                      <Briefcase size={20} className="text-slate-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{exp.role}</h4>
                      <p className="text-xs text-slate-500">{exp.company} • {exp.period}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
            <section>
              <h3 className="text-lg font-bold mb-3">Kỹ năng</h3>
              <div className="flex flex-wrap gap-2">
                {['UI Design', 'UX Research', 'Figma', 'Prototyping', 'Adobe Suite'].map((skill, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full">{skill}</span>
                ))}
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-slate-400 italic">Bạn chưa ứng tuyển công việc nào.</p>
              </div>
            ) : (
              applications.map((app) => (
                <div key={app.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex gap-4 items-center">
                  <div className="size-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-2 shrink-0">
                    <img className="w-full h-full object-contain" src={app.logo} alt={app.company} referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm truncate">{app.title}</h4>
                    <p className="text-xs text-slate-500">{app.company}</p>
                    <p className="text-[10px] text-slate-400 mt-1">Ngày ứng tuyển: {new Date(app.appliedAt).toLocaleDateString('vi-VN')}</p>
                  </div>
                  <div className="px-3 py-1 bg-yellow-100 text-yellow-700 text-[10px] font-bold rounded-full uppercase">
                    {app.status}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function NotificationScreen({ notifications, onBack, onMarkAsRead }: { notifications: NotificationType[], onBack: () => void, onMarkAsRead: (id: string) => void }) {
  const [activeTab, setActiveTab] = useState<'update' | 'new-job'>('update');

  return (
    <div className="flex-1 bg-white pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center bg-white px-4 py-3 justify-between border-b border-slate-100">
        <button onClick={onBack} className="flex size-10 items-center justify-center rounded-full hover:bg-slate-100">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold flex-1 text-center">Thông báo</h1>
        <button className="flex size-10 items-center justify-end">
          <CheckCircle size={24} className="text-slate-900" />
        </button>
      </header>

      {/* Tabs */}
      <div className="flex border-b border-slate-100 px-4 gap-8">
        <button 
          onClick={() => setActiveTab('update')}
          className={`flex flex-col items-center justify-center border-b-[3px] pb-3 pt-4 ${activeTab === 'update' ? 'border-primary text-primary' : 'border-transparent text-slate-500'}`}
        >
          <p className="text-sm font-bold tracking-tight">Cập nhật</p>
        </button>
        <button 
          onClick={() => setActiveTab('new-job')}
          className={`flex flex-col items-center justify-center border-b-[3px] pb-3 pt-4 ${activeTab === 'new-job' ? 'border-primary text-primary' : 'border-transparent text-slate-500'}`}
        >
          <p className="text-sm font-bold tracking-tight">Việc làm mới</p>
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {['Hôm nay', 'Hôm qua'].map((group) => (
          <React.Fragment key={group}>
            <div className="px-4 py-3 bg-slate-50/50">
              <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider">{group}</h3>
            </div>
            {notifications.filter(n => n.dateGroup === group).map((notif) => (
              <div 
                key={notif.id} 
                onClick={() => onMarkAsRead(notif.id)}
                className={`flex items-start gap-4 px-4 py-4 border-b border-slate-50 relative cursor-pointer ${notif.isRead ? 'bg-slate-50/30' : 'bg-white'}`}
              >
                {!notif.isRead && <div className="absolute left-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-primary rounded-full"></div>}
                <div className={`flex items-center justify-center rounded-xl shrink-0 size-12 ${notif.isRead ? 'bg-slate-100 text-slate-500' : 'bg-primary/10 text-primary'}`}>
                  {renderNotifIcon(notif.type)}
                </div>
                <div className="flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-0.5">
                    <p className={`text-sm leading-snug ${notif.isRead ? 'text-slate-700 font-semibold' : 'text-slate-900 font-bold'}`}>{notif.title}</p>
                    <p className="text-slate-400 text-[11px] font-medium shrink-0 ml-2">{notif.time}</p>
                  </div>
                  <p className={`text-sm leading-normal line-clamp-2 ${notif.isRead ? 'text-slate-500' : 'text-slate-600'}`}>{notif.content}</p>
                </div>
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function renderNotifIcon(type: NotificationType['type']) {
  switch (type) {
    case 'success': return <CheckCircle2 size={24} fill="currentColor" className="text-primary/20" />;
    case 'work': return <Briefcase size={24} />;
    case 'alert': return <Bell size={24} />;
    case 'view': return <Eye size={24} />;
    case 'news': return <Megaphone size={24} />;
    default: return <Bell size={24} />;
  }
}

function AuthScreen({ onBack, onSuccess }: { onBack: () => void, onSuccess: (user: AppUser) => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const endpoint = isLogin ? '/api/login' : '/api/register';
    const body = isLogin ? { email, password } : { name, email, password };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      if (res.ok) {
        onSuccess(data);
      } else {
        setError(data.error || 'Có lỗi xảy ra');
      }
    } catch (err) {
      setError('Lỗi kết nối');
    }
  };

  return (
    <div className="flex-1 bg-white p-8 flex flex-col">
      <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full bg-slate-100 mb-8">
        <ChevronLeft size={24} />
      </button>

      <h2 className="text-3xl font-bold mb-2">{isLogin ? 'Chào mừng trở lại' : 'Tạo tài khoản mới'}</h2>
      <p className="text-slate-500 mb-8">{isLogin ? 'Đăng nhập để tiếp tục tìm kiếm việc làm' : 'Bắt đầu hành trình sự nghiệp của bạn ngay hôm nay'}</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Họ và tên</label>
            <input 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-primary" 
              placeholder="Nguyễn Văn A"
            />
          </div>
        )}
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700">Email</label>
          <input 
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-primary" 
            placeholder="example@gmail.com"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700">Mật khẩu</label>
          <input 
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-primary" 
            placeholder="••••••••"
          />
        </div>

        {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

        <button className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 mt-4">
          {isLogin ? 'Đăng nhập' : 'Đăng ký'}
        </button>
      </form>

      <div className="mt-auto pt-8 text-center">
        <p className="text-slate-500 text-sm">
          {isLogin ? 'Chưa có tài khoản?' : 'Đã có tài khoản?'}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="ml-2 text-primary font-bold"
          >
            {isLogin ? 'Đăng ký ngay' : 'Đăng nhập ngay'}
          </button>
        </p>
      </div>
    </div>
  );
}

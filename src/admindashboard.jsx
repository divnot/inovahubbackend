import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Briefcase, 
  Rss, 
  CalendarDays, 
  CheckCircle, 
  Users, 
  TrendingUp, 
  DollarSign,
  Menu,
  Bell,
  Search
} from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Mock Data for Quick Overview Metrics
  const stats = [
    { title: 'Total Users', value: '12,480', change: '+12%', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Active Internships', value: '84', change: '+5 new today', icon: Briefcase, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'Pending Bookings', value: '42', change: '12 urgent', icon: CalendarDays, color: 'text-amber-600', bg: 'bg-amber-50' },
    { title: 'Premium Revenue', value: '₹1,42,300', change: '+18%', icon: DollarSign, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex text-slate-800 font-sans">
      
      {/* --- SIDEBAR NAVIGATION --- */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-slate-200 transition-all duration-300 flex flex-col justify-between fixed h-full z-30`}>
        <div>
          {/* Header/Logo */}
          <div className="h-16 flex items-center px-6 border-b border-slate-100 gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
              IH
            </div>
            {sidebarOpen && (
              <span className="font-bold text-lg bg-gradient-to-r align-middle from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                InovaHub Admin
              </span>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            <SidebarLink icon={LayoutDashboard} label="Overview" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} sidebarOpen={sidebarOpen} />
            <SidebarLink icon={Briefcase} label="Internships" active={activeTab === 'internships'} onClick={() => setActiveTab('internships')} sidebarOpen={sidebarOpen} />
            <SidebarLink icon={Rss} label="Social Feed" active={activeTab === 'feed'} onClick={() => setActiveTab('feed')} sidebarOpen={sidebarOpen} />
            <SidebarLink icon={CalendarDays} label="Bookings" active={activeTab === 'bookings'} onClick={() => setActiveTab('bookings')} sidebarOpen={sidebarOpen} />
            <SidebarLink icon={CheckCircle} label="Profile Verification" active={activeTab === 'ticks'} onClick={() => setActiveTab('ticks')} sidebarOpen={sidebarOpen} />
          </nav>
        </div>

        {/* Footer/User Info */}
        <div className="p-4 border-t border-slate-100 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-slate-200 flex-shrink-0" />
          {sidebarOpen && (
            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate">Admin Team</p>
              <p className="text-xs text-slate-500 truncate">admin@inovahub.com</p>
            </div>
          )}
        </div>
      </aside>

      {/* --- MAIN CONTENT WRAPPER --- */}
      {/* Added 'flex flex-col justify-between min-h-screen' to this container */}
      <div className={`flex-1 flex flex-col justify-between min-h-screen transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
        
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors">
              <Menu size={20} />
            </button>
            <div className="relative hidden sm:block w-64">
              <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
              <input type="text" placeholder="Search anything..." className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 transition-colors" />
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-full text-slate-500 hover:bg-slate-100 relative">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
          </div>
        </header>

        {/* Dynamic View Panel */}
        <main className="p-6 max-w-7xl w-full mx-auto space-y-6 flex-grow">
          {activeTab === 'dashboard' && (
            <>
              {/* Key Platform Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-slate-500">{stat.title}</p>
                      <h3 className="text-2xl font-bold tracking-tight">{stat.value}</h3>
                      <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md inline-flex items-center gap-0.5">
                        <TrendingUp size={12} /> {stat.change}
                      </span>
                    </div>
                    <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
                      <stat.icon size={24} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Sample Sub-view Components */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-base mb-4">Recent Internship Applications</h3>
                  <div className="divide-y divide-slate-100">
                    <TableRow title="Frontend Developer Intern" subtitle="MetaTech Solutions" status="Pending Approval" statusColor="bg-amber-100 text-amber-800" />
                    <TableRow title="UI/UX Designer" subtitle="Inova Labs" status="Active" statusColor="bg-emerald-100 text-emerald-800" />
                    <TableRow title="MERN Stack Developer" subtitle="SaaSify Inc" status="Draft" statusColor="bg-slate-100 text-slate-600" />
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-base mb-4">Verification Actions</h3>
                  <div className="space-y-4">
                    <VerificationItem name="Alex Rivera" role="Creator • 45k followers" />
                    <VerificationItem name="Sarah Jenkins" role="Startup Founder" />
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'internships' && <PlaceholderSection title="Internship Openings Management" description="Post, approve, review, or archive global user & startup internships here." />}
          {activeTab === 'feed' && <PlaceholderSection title="Social Feed Moderation" description="Monitor updates, stories, flag community posts, and handle reporting feeds." />}
          {activeTab === 'bookings' && <PlaceholderSection title="Service Bookings Logs" description="Keep track of instant professional consultation bookings and payments status." />}
          {activeTab === 'ticks' && <PlaceholderSection title="Premium Profile Tick Setup" description="Manage premium creator tiers, subscription verifications, and blue-tick requests." />}
        </main>

        {/* --- PLACED GLOBAL FOOTER HERE --- */}
        {/* It is now safely locked into the right side column layout */}
        <Footer />

      </div>
    </div>
  );
}

/* --- MOCK FOOTER COMPONENT (Replace with your actual import if needed) --- */
function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 w-full p-8 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h4 className="font-bold text-blue-600 mb-3">INOVAHUB</h4>
          <p className="text-sm text-slate-500">Creator & Startup Community Platform</p>
        </div>
        <div>
          <h4 className="font-semibold text-slate-800 mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm text-slate-600">
            <li><a href="#" className="hover:text-blue-600">Home</a></li>
            <li><a href="#" className="hover:text-blue-600">Explore Platform</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-slate-800 mb-3">Services</h4>
          <ul className="space-y-2 text-sm text-slate-600">
            {/* Wrapped items in <li> to fix the squeezed look from the original screenshot */}
            <li><a href="#" className="hover:text-blue-600">Internship Opportunities</a></li>
            <li><a href="#" className="hover:text-blue-600">Creator Competitions</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

/* --- REUSABLE SUB-COMPONENTS --- */
function SidebarLink({ icon: Icon, label, active, onClick, sidebarOpen }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
        active 
          ? 'bg-blue-50 text-blue-600' 
          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
      }`}
    >
      <Icon size={20} className={active ? 'text-blue-600' : 'text-slate-400'} />
      {sidebarOpen && <span className="truncate">{label}</span>}
    </button>
  );
}

function TableRow({ title, subtitle, status, statusColor }) {
  return (
    <div className="py-3 flex items-center justify-between text-sm">
      <div>
        <p className="font-semibold text-slate-800">{title}</p>
        <p className="text-xs text-slate-500">{subtitle}</p>
      </div>
      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColor}`}>
        {status}
      </span>
    </div>
  );
}

function VerificationItem({ name, role }) {
  return (
    <div className="p-3 border border-slate-100 rounded-xl flex items-center justify-between text-sm">
      <div>
        <p className="font-semibold">{name}</p>
        <p className="text-xs text-slate-500">{role}</p>
      </div>
      <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 transition-colors text-white rounded-lg text-xs font-medium">
        Review
      </button>
    </div>
  );
}

function PlaceholderSection({ title, description }) {
  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center max-w-2xl mx-auto my-12">
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-slate-500 text-sm mb-6">{description}</p>
      <button className="px-4 py-2 bg-slate-900 text-white font-medium text-sm rounded-xl hover:bg-slate-800 transition-colors">
        Configure Module
      </button>
    </div>
  );
}
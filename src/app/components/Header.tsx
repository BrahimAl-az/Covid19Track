import { Bell, Search, User, Calendar, ShieldCheck, Menu } from 'lucide-react';
import { NavLink } from 'react-router';

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Get active session
  const session = localStorage.getItem('active_session');
  const user = session ? JSON.parse(session) : { name: 'Guest User', role: 'Visitor Access' };

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 lg:px-8 py-4 sticky top-0 z-30">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 lg:gap-6">
          <button
            onClick={onMenuClick}
            className="p-2 -ml-2 hover:bg-slate-100 rounded-xl lg:hidden text-slate-600"
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="hidden lg:flex items-center gap-2 text-slate-500">
            <Calendar className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-tight">{currentDate}</span>
          </div>
          <div className="hidden lg:block h-4 w-px bg-slate-200"></div>
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-red-50 text-red-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-red-100">
            <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
            Security Level: High
          </div>
        </div>

        <div className="flex items-center gap-2 lg:gap-6">
          <div className="relative group hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-red-500 transition-colors" />
            <input
              type="text"
              placeholder="Search..."
              className="w-40 lg:w-64 pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-red-500/10 focus:border-red-500/50 transition-all"
            />
          </div>

          {/* Mobile Search Icon */}
          <button className="sm:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-50">
            <Search className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <button className="relative p-2.5 hover:bg-slate-50 rounded-2xl transition-all border border-transparent hover:border-slate-100">
              <Bell className="w-5 h-5 text-slate-600" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>

          <div className="h-8 w-px bg-slate-100 mx-2 hidden sm:block"></div>

          <NavLink to="/profile" className="flex items-center gap-4 group cursor-pointer">
            <div className="text-right hidden sm:block">
              <div className="text-sm font-black text-slate-900 leading-tight">{user.name}</div>
              <div className="text-[10px] text-red-600 font-bold uppercase tracking-widest">{user.role}</div>
            </div>
            <div className="w-10 h-10 bg-slate-900 rounded-2xl flex items-center justify-center shadow-lg shadow-slate-200 group-hover:bg-red-600 transition-colors duration-300 overflow-hidden">
              {user.avatar ? (
                <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <User className="w-5 h-5 text-white" />
              )}
            </div>
          </NavLink>
        </div>
      </div>
    </header>
  );
}


import { NavLink } from 'react-router';
import {
  LayoutDashboard,
  TrendingUp,
  Map,
  BarChart3,
  AlertTriangle,
  Activity,
  ShieldCheck,
  Globe2,
  X
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Global Dashboard', icon: LayoutDashboard },
  { path: '/predictions', label: 'Predictions', icon: TrendingUp },
  { path: '/regional', label: 'Country Analysis', icon: Globe2 },
  { path: '/statistics', label: 'Impact Stats', icon: BarChart3 },
  { path: '/alerts', label: 'Red Alerts', icon: AlertTriangle },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        onClick={onClose}
      />

      {/* Sidebar Container */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0a0a0f] text-white flex flex-col border-r border-white/5 transform transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
        <div className="p-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-900/40">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-black text-xl tracking-tight">CovidTrack</h1>
              <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">Global Watch</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 -mr-2 text-slate-400 hover:text-white lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-4 overflow-y-auto">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => onClose()} // Close on navigation on mobile
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 ${isActive
                      ? 'bg-red-600 text-white shadow-xl shadow-red-900/20'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <item.icon className={`w-5 h-5 ${item.label === 'Red Alerts' ? 'text-red-400' : ''}`} />
                  <span className="font-bold text-sm">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-8">
          <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
            <div className="text-[10px] text-slate-500 font-bold uppercase mb-2">System Status</div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <span className="text-xs font-bold text-slate-300">Operational</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}


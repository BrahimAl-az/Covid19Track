import React, { useState } from 'react';
import {
    User,
    Mail,
    ShieldCheck,
    Lock,
    Bell,
    LogOut,
    Camera,
    CheckCircle,
    Clock,
    Globe2,
    ShieldAlert,
    Fingerprint,
    ChevronRight,
    Verified,
    Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { authDatabase } from '../services/authDatabase';

export default function Profile() {
    const [activeTab, setActiveTab] = useState('overview');
    const navigate = useNavigate();

    // Load initial user state
    const [user, setUser] = useState(() => {
        const session = localStorage.getItem('active_session');
        const defaultUser = {
            name: "Guest",
            email: "guest@covidtrack.gov",
            role: "Visitor",
            clearance: "Level 1",
            organization: "Public Access",
            location: "Unknown",
            avatar: null as string | null,
            sessions: []
        };
        return session ? { ...defaultUser, ...JSON.parse(session) } : defaultUser;
    });

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;

                // Update local state
                setUser({ ...user, avatar: base64String });

                // Update in database
                authDatabase.updateUser(user.email, { avatar: base64String });

                // Update current session
                const updatedUser = { ...user, avatar: base64String };
                localStorage.setItem('active_session', JSON.stringify(updatedUser));
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="space-y-8 pb-12 items-start">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                    <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight flex items-center gap-4">
                        Security Profile <Verified className="w-10 h-10 text-blue-600" />
                    </h1>
                    <p className="text-slate-500 mt-2 text-lg font-medium">Managing administrative credentials and security clearance.</p>
                </motion.div>

                <button
                    onClick={() => {
                        localStorage.removeItem('active_session');
                        navigate('/login');
                    }}
                    className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-600 rounded-2xl font-black text-xs uppercase tracking-widest border border-red-100 hover:bg-red-600 hover:text-white transition-all shadow-sm"
                >
                    <LogOut className="w-4 h-4" /> Terminate Session
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Left: Profile Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl relative overflow-hidden text-center">
                        <div className="relative mx-auto w-32 h-32 mb-6 group cursor-pointer">
                            <label htmlFor="avatar-upload" className="cursor-pointer block w-full h-full relative">
                                <div className="w-full h-full bg-slate-900 rounded-[2.5rem] flex items-center justify-center shadow-2xl group-hover:bg-blue-600 transition-colors duration-500 overflow-hidden">
                                    {user.avatar ? (
                                        <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
                                    ) : (
                                        <User className="w-12 h-12 text-white" />
                                    )}
                                </div>
                                <div className="absolute bottom-0 right-0 w-10 h-10 bg-white rounded-2xl shadow-lg border border-slate-100 flex items-center justify-center text-slate-600 group-hover:scale-110 transition-all z-10">
                                    <Camera className="w-5 h-5" />
                                </div>
                                <input
                                    id="avatar-upload"
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleImageUpload}
                                />
                            </label>
                        </div>

                        <h3 className="text-2xl font-black text-slate-900 tracking-tight">{user.name}</h3>
                        <p className="text-[10px] text-blue-600 font-black uppercase tracking-[0.2em] mt-1">{user.role}</p>

                        <div className="mt-8 pt-8 border-t border-slate-50 space-y-4">
                            <div className="flex items-center gap-3 text-slate-500 hover:text-slate-900 transition-colors group cursor-pointer">
                                <div className="p-2 bg-slate-50 rounded-xl group-hover:bg-blue-50 group-hover:text-blue-600">
                                    <Mail className="w-4 h-4" />
                                </div>
                                <span className="text-xs font-bold">{user.email}</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-500 hover:text-slate-900 transition-colors group cursor-pointer">
                                <div className="p-2 bg-slate-50 rounded-xl group-hover:bg-blue-50 group-hover:text-blue-600">
                                    <Globe2 className="w-4 h-4" />
                                </div>
                                <span className="text-xs font-bold">{user.location}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-950 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden border border-white/5">
                        <ShieldAlert className="w-12 h-12 text-red-500 mb-6 shadow-[0_0_20px_rgba(239,68,68,0.3)]" />
                        <h4 className="text-lg font-black tracking-tight mb-2">Clearance Protocol</h4>
                        <p className="text-[10px] text-red-500 font-black uppercase tracking-[0.3em] mb-4">Level 5 Security</p>
                        <p className="text-slate-500 text-xs font-medium leading-relaxed">You have full read/write access to global pathogenic datasets and emergency lockdown triggers.</p>
                        <div className="absolute top-[-20px] right-[-20px] opacity-10">
                            <Lock className="w-32 h-32" />
                        </div>
                    </div>
                </div>

                {/* Right: Detailed Tabs/Settings */}
                <div className="lg:col-span-3 space-y-8">
                    <div className="flex items-center gap-4 bg-white p-2 rounded-[2rem] border border-slate-100 shadow-sm w-fit">
                        {[
                            { id: 'overview', label: 'Surveillance Hub', icon: Globe2 },
                            { id: 'security', label: 'Credential Access', icon: Fingerprint },
                            { id: 'settings', label: 'Neural Settings', icon: Bell },
                        ].map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-8 py-3 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest flex items-center gap-3 transition-all ${activeTab === tab.id ? 'bg-blue-600 text-white shadow-xl shadow-blue-200' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                                    }`}
                            >
                                <tab.icon className="w-4 h-4" /> {tab.label}
                            </button>
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        {activeTab === 'overview' && (
                            <motion.div
                                key="overview"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="space-y-8"
                            >
                                <div className="bg-white rounded-[3.5rem] p-12 border border-slate-100 shadow-sm">
                                    <h4 className="text-2xl font-black text-slate-900 tracking-tighter mb-10 flex items-center gap-3">
                                        <Clock className="w-6 h-6 text-blue-600" /> Active Surveillance Nodes
                                    </h4>
                                    <div className="space-y-6">
                                        {user.sessions.map((session: any) => (
                                            <div key={session.id} className="flex items-center justify-between p-6 bg-slate-50/50 rounded-[2rem] border border-slate-100 group hover:bg-white hover:shadow-xl transition-all duration-300">
                                                <div className="flex items-center gap-6">
                                                    <div className={`p-4 rounded-2xl ${session.status === 'online' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-200 text-slate-500'}`}>
                                                        <ShieldCheck className="w-6 h-6" />
                                                    </div>
                                                    <div>
                                                        <div className="font-black text-slate-900 tracking-tight">{session.device}</div>
                                                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{session.location} • {session.time}</div>
                                                    </div>
                                                </div>
                                                <button className="px-6 py-2 bg-white rounded-xl border border-slate-200 text-[10px] font-black uppercase text-slate-400 hover:text-red-600 hover:border-red-100 transition-all">
                                                    Revoke Token
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="bg-blue-600 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group">
                                        <Zap className="w-64 h-64 absolute -bottom-20 -right-20 opacity-10 group-hover:rotate-12 transition-transform duration-700" />
                                        <h4 className="text-2xl font-black mb-4 tracking-tight">AI Access Token</h4>
                                        <p className="text-blue-100/70 text-sm font-medium leading-relaxed mb-8">Generated for the Neural Prediction Matrix. Valid for 24 hours.</p>
                                        <button className="px-8 py-3 bg-white text-blue-600 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:translate-x-2 transition-all">
                                            Refresh Protocol
                                        </button>
                                    </div>
                                    <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm flex flex-col justify-center">
                                        <div className="flex items-center gap-4 mb-2">
                                            <Verified className="w-8 h-8 text-emerald-500" />
                                            <h4 className="text-xl font-black text-slate-900 uppercase tracking-tighter">Verified Specialist</h4>
                                        </div>
                                        <p className="text-slate-400 text-xs font-bold leading-relaxed mb-6">Your credentials have been verified by the Global Health Board for data liaison and surge management.</p>
                                        <div className="flex items-center gap-2">
                                            {[1, 2, 3].map(i => <div key={i} className="w-10 h-10 bg-slate-50 rounded-xl border border-slate-100"></div>)}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'security' && (
                            <motion.div
                                key="security"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="bg-white rounded-[3.5rem] p-12 border border-slate-100 shadow-sm space-y-10"
                            >
                                <div>
                                    <h4 className="text-2xl font-black text-slate-900 tracking-tighter mb-2">Credential Management</h4>
                                    <p className="text-slate-500 font-medium">Update password and enable hardware-based authentication.</p>
                                </div>

                                <div className="space-y-8 max-w-2xl">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-4">Current Access Key</label>
                                        <div className="relative">
                                            <input type="password" value="••••••••••••" readOnly className="w-full px-8 py-5 bg-slate-50 border border-slate-100 rounded-[1.5rem] text-slate-900 font-black focus:outline-none" />
                                            <Lock className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-4">New Signal Pattern</label>
                                        <div className="relative">
                                            <input type="password" placeholder="Define new secure pattern..." className="w-full px-8 py-5 bg-white border border-slate-200 rounded-[1.5rem] text-slate-900 font-black focus:ring-4 focus:ring-blue-600/10 focus:border-blue-600 transition-all outline-none" />
                                            <Fingerprint className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                                        </div>
                                    </div>
                                    <button className="px-10 py-5 bg-slate-950 text-white rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest shadow-2xl hover:bg-blue-600 transition-all">
                                        Update Credentials
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}

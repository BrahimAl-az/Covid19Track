import React, { useState } from 'react';
import {
    ShieldCheck,
    Mail,
    Lock,
    ArrowRight,
    Activity,
    Globe2,
    Fingerprint,
    Loader2,
    ChevronRight,
    AlertCircle,
    CheckCircle,
    UserPlus,
    Key,
    ChevronLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { authDatabase } from '../services/authDatabase';

// Initialize the database on load
authDatabase.init();

type AuthMode = 'signin' | 'signup' | 'forgot' | 'verify' | 'reset';

export default function Login() {
    const [mode, setMode] = useState<AuthMode>('signin');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [name, setName] = useState('');
    const [inputCode, setInputCode] = useState('');
    const [generatedCode, setGeneratedCode] = useState('');
    const [isAuthenticating, setIsAuthenticating] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsAuthenticating(true);
        setError('');
        setSuccess('');

        // Simulate network delay for realism
        setTimeout(() => {
            if (mode === 'signin') {
                // Use the database to authenticate
                const user = authDatabase.authenticate(email, password);

                if (user) {
                    // Success - maybe store session token in future
                    localStorage.setItem('active_session', JSON.stringify(user));
                    navigate('/');
                } else {
                    setError('Authorization failed. Invalid credentials or insufficient clearance.');
                    setIsAuthenticating(false);
                }
            } else if (mode === 'signup') {
                if (!name || !email || !password) {
                    setError('All security fields are mandatory for node registration.');
                    setIsAuthenticating(false);
                    return;
                }

                try {
                    // Create user in the database
                    const newUser = authDatabase.createUser({
                        name,
                        email,
                        password,
                        role: 'Researcher Level 1',
                        avatar: `https://ui-avatars.com/api/?name=${name}&background=random`
                    });

                    // Auto-login for Ibrahim/special users or just success message
                    if (email === 'brahimalaz51@gmail.com') {
                        setSuccess('Identity recognized. Global Admin privilege detected. Bypassing approval...');
                        localStorage.setItem('active_session', JSON.stringify(newUser));
                        setTimeout(() => navigate('/'), 1500);
                    } else {
                        setSuccess('Account registered in secure database. Node active. Switching to Sign In...');
                        setIsAuthenticating(false);
                        setTimeout(() => setMode('signin'), 1500);
                    }
                } catch (err: any) {
                    setError(err.message || 'Registration failed.');
                    setIsAuthenticating(false);
                }
            } else if (mode === 'forgot') {
                if (!email) {
                    setError('Email is required to verify transmission target.');
                    setIsAuthenticating(false);
                    return;
                }

                const user = authDatabase.findUser(email);

                if (user) {
                    const code = Math.floor(100000 + Math.random() * 900000).toString();
                    setGeneratedCode(code);
                    setSuccess(`Security signal transmitted. Verification code [${code}] sent to neural link.`);
                    setIsAuthenticating(false);
                    setTimeout(() => setMode('verify'), 2000);
                } else {
                    setError('Identity not recognized in the Global Health Surveillance Network.');
                    setIsAuthenticating(false);
                }
            } else if (mode === 'verify') {
                if (inputCode === generatedCode) {
                    setSuccess('Biometric code verified. Neural link stabilized. Please establish a new access signature.');
                    setIsAuthenticating(false);
                    setTimeout(() => setMode('reset'), 1500);
                } else {
                    setError('Verification failed. Code mismatch.');
                    setIsAuthenticating(false);
                }
            } else if (mode === 'reset') {
                if (!newPassword || newPassword.length < 6) {
                    setError('New access signature must be at least 6 characters for high-level security.');
                    setIsAuthenticating(false);
                    return;
                }

                if (authDatabase.resetPassword(email, newPassword)) {
                    setSuccess('Security protocols updated. New access signature active in database. Returning to Sign In bridge.');
                    setIsAuthenticating(false);
                    setTimeout(() => setMode('signin'), 2000);
                } else {
                    setError('Database synchronization error. User not found.');
                    setIsAuthenticating(false);
                    setTimeout(() => setMode('forgot'), 2000);
                }
            }
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600 rounded-full blur-[150px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-red-600 rounded-full blur-[150px]"></div>
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
            </div>

            <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-5xl bg-white/5 backdrop-blur-2xl rounded-[3rem] border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row relative z-10"
            >
                {/* Left Side: Branding/Visuals */}
                <div className="md:w-1/2 p-12 bg-gradient-to-br from-slate-900 to-black relative flex flex-col justify-between overflow-hidden">
                    <div className="relative z-20">
                        <div className="flex items-center gap-3 mb-10">
                            <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-red-900/40">
                                <ShieldCheck className="w-7 h-7 text-white" />
                            </div>
                            <h1 className="text-3xl font-black text-white tracking-tighter">CovidTrack</h1>
                        </div>

                        <h2 className="text-5xl font-black text-white tracking-tighter leading-tight mb-6">
                            Global Health <span className="text-red-500">Security</span> Gateway
                        </h2>
                        <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-sm">
                            Advanced pathogenic surveillance and predictive intelligence protocols.
                        </p>
                    </div>

                    <div className="space-y-6 relative z-20">
                        <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-md">
                            <div className="p-3 bg-red-500/10 rounded-xl">
                                <Activity className="w-6 h-6 text-red-500" />
                            </div>
                            <div>
                                <div className="text-xs font-black text-white uppercase tracking-widest">Real-Time PPS</div>
                                <div className="text-sm text-slate-500 font-bold">84.2 Verified Integrity</div>
                            </div>
                        </div>
                        <div className="flex items-center justify-between text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">
                            <span>System v4.2.0</span>
                            <span className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                                Operational
                            </span>
                        </div>
                    </div>

                    {/* Animated Pulse Element */}
                    <div className="absolute top-1/2 right-[-20px] -translate-y-1/2 opacity-5 pointer-events-none">
                        <Globe2 className="w-96 h-96 text-white" />
                    </div>
                </div>

                {/* Right Side: Auth Form */}
                <div className="md:w-1/2 p-12 md:p-16 flex flex-col justify-center bg-slate-900/40">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={mode}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="mb-10 text-center md:text-left">
                                {mode === 'signin' && (
                                    <>
                                        <h3 className="text-3xl font-black text-white tracking-tight mb-2 uppercase italic">Access Sign In</h3>
                                        <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.3em]">Identity Verification Module</p>
                                    </>
                                )}
                                {mode === 'signup' && (
                                    <>
                                        <h3 className="text-3xl font-black text-white tracking-tight mb-2 uppercase italic">Create Account</h3>
                                        <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.3em]">New Researcher Enrollment</p>
                                    </>
                                )}
                                {mode === 'forgot' && (
                                    <>
                                        <h3 className="text-3xl font-black text-white tracking-tight mb-2 uppercase italic">Recovery Signal</h3>
                                        <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.3em]">Encrypted Data Restoration</p>
                                    </>
                                )}
                                {mode === 'reset' && (
                                    <>
                                        <h3 className="text-3xl font-black text-white tracking-tight mb-2 uppercase italic">Signature Override</h3>
                                        <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.3em]">Neural Protocol Re-calibration</p>
                                    </>
                                )}
                            </div>

                            <form onSubmit={handleAuth} className="space-y-6">
                                {mode === 'signup' && (
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Full Identity Name</label>
                                        <div className="relative group">
                                            <Fingerprint className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-red-500 transition-colors" />
                                            <input
                                                type="text"
                                                required
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                placeholder="Ibrahim"
                                                className="w-full pl-16 pr-8 py-5 bg-white/5 border border-white/10 rounded-3xl text-white font-bold outline-none focus:border-red-500/50 focus:ring-4 focus:ring-red-500/10 transition-all placeholder:text-slate-600"
                                            />
                                        </div>
                                    </div>
                                )}

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Surveillance ID (Email)</label>
                                    <div className="relative group">
                                        <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-red-500 transition-colors" />
                                        <input
                                            type="email"
                                            required
                                            disabled={mode === 'verify' || mode === 'reset'}
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="ibrahim@covidtrack.gov"
                                            className="w-full pl-16 pr-8 py-5 bg-white/5 border border-white/10 rounded-3xl text-white font-bold outline-none focus:border-red-500/50 focus:ring-4 focus:ring-red-500/10 transition-all placeholder:text-slate-600 disabled:opacity-50"
                                        />
                                    </div>
                                </div>

                                {mode === 'verify' && (
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Neural Code</label>
                                        <div className="relative group">
                                            <Key className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-red-500 transition-colors" />
                                            <input
                                                type="text"
                                                required
                                                value={inputCode}
                                                onChange={(e) => setInputCode(e.target.value)}
                                                placeholder="Enter 6-digit code"
                                                className="w-full pl-16 pr-8 py-5 bg-white/5 border border-white/10 rounded-3xl text-white font-bold outline-none focus:border-red-500/50 focus:ring-4 focus:ring-red-500/10 transition-all placeholder:text-slate-600"
                                            />
                                        </div>
                                    </div>
                                )}

                                {mode === 'reset' && (
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">New Access Signature</label>
                                        <div className="relative group">
                                            <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-red-500 transition-colors" />
                                            <input
                                                type="password"
                                                required
                                                value={newPassword}
                                                onChange={(e) => setNewPassword(e.target.value)}
                                                placeholder="Min 6 characters"
                                                className="w-full pl-16 pr-8 py-5 bg-white/5 border border-white/10 rounded-3xl text-white font-bold outline-none focus:border-red-500/50 focus:ring-4 focus:ring-red-500/10 transition-all placeholder:text-slate-600"
                                            />
                                        </div>
                                    </div>
                                )}

                                {mode !== 'forgot' && mode !== 'verify' && mode !== 'reset' && (
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Access Signature</label>
                                        <div className="relative group">
                                            <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-red-500 transition-colors" />
                                            <input
                                                type="password"
                                                required
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                placeholder="admin123 (Default Signature)"
                                                className="w-full pl-16 pr-8 py-5 bg-white/5 border border-white/10 rounded-3xl text-white font-bold outline-none focus:border-red-500/50 focus:ring-4 focus:ring-red-500/10 transition-all placeholder:text-slate-600"
                                            />
                                        </div>
                                    </div>
                                )}

                                {error && (
                                    <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-xs font-bold animate-shake">
                                        <AlertCircle className="w-4 h-4 shrink-0" />
                                        {error}
                                    </div>
                                )}

                                {success && (
                                    <div className="flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-400 text-xs font-bold">
                                        <CheckCircle className="w-4 h-4 shrink-0" />
                                        {success}
                                    </div>
                                )}

                                {mode === 'signin' && (
                                    <div className="flex items-center justify-between text-xs font-bold px-2">
                                        <button
                                            type="button"
                                            onClick={() => setMode('forgot')}
                                            className="text-slate-500 hover:text-red-500 transition-colors flex items-center gap-1"
                                        >
                                            <Key className="w-3 h-3" /> Recover Credentials?
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setMode('signup')}
                                            className="text-red-500 hover:text-red-400 transition-colors flex items-center gap-1"
                                        >
                                            <UserPlus className="w-3 h-3" /> Request Access
                                        </button>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={isAuthenticating}
                                    className="w-full py-5 bg-red-600 hover:bg-red-700 disabled:bg-slate-800 disabled:cursor-not-allowed transition-all rounded-3xl font-black text-[10px] uppercase tracking-[0.3em] text-white shadow-2xl shadow-red-900/20 flex items-center justify-center gap-3 scale-100 hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    {isAuthenticating ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Neural Syncing...
                                        </>
                                    ) : (
                                        <>
                                            {mode === 'signin' && 'Initiate Authorization'}
                                            {mode === 'signup' && 'Register Node'}
                                            {mode === 'forgot' && 'Transmit Reset Signal'}
                                            {mode === 'verify' && 'Confirm Neural Code'}
                                            {mode === 'reset' && 'Confirm New Signature'}
                                            <ArrowRight className="w-5 h-5" />
                                        </>
                                    )}
                                </button>

                                {mode !== 'signin' && (
                                    <button
                                        type="button"
                                        onClick={() => setMode('signin')}
                                        className="w-full flex items-center justify-center gap-2 text-slate-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest mt-4"
                                    >
                                        <ChevronLeft className="w-4 h-4" /> Back to Sign In
                                    </button>
                                )}
                            </form>
                        </motion.div>
                    </AnimatePresence>

                    <div className="mt-12 pt-12 border-t border-white/5 flex flex-col items-center gap-6">
                        <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                            <Fingerprint className="w-4 h-4" /> Secure Bio-Metric Passthrough
                        </div>
                        <div className="flex gap-4">
                            {[1, 2].map(i => (
                                <div key={i} className="w-12 h-12 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all cursor-pointer group">
                                    <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-red-500 transition-colors" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

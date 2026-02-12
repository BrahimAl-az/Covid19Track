import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  Bell,
  CheckCircle,
  ShieldAlert,
  Clock,
  MapPin,
  Zap,
  Filter,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  XCircle,
  AlertCircle,
  Loader2,
  TrendingUp,
  Skull
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { covidService, CountryStats } from '@/app/services/covidService';

interface GeneratedAlert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  region: string;
  time: string;
  active: boolean;
  risk: number;
}

export default function Alerts() {
  const [filter, setFilter] = useState('all');
  const [alerts, setAlerts] = useState<GeneratedAlert[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    generateRealTimeAlerts();
  }, []);

  const generateRealTimeAlerts = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('https://disease.sh/v3/covid-19/countries?sort=todayCases');
      const data = await response.json();

      const newAlerts: GeneratedAlert[] = [];

      // 1. Critical Alert for Top Surge Country
      if (data.length > 0) {
        const top = data[0];
        newAlerts.push({
          id: `crit-${top.countryInfo.iso2}`,
          type: 'critical',
          title: 'Extreme Pathogenic Surge',
          description: `${top.country} is reporting ${new Intl.NumberFormat().format(top.todayCases)} new cases in the last 24 hours. Highest global growth detected.`,
          region: top.country,
          time: 'Active Now',
          active: true,
          risk: 9.8
        });
      }

      // 2. Warning for High Mortality
      const mortalitySort = [...data].sort((a, b) => b.todayDeaths - a.todayDeaths);
      if (mortalitySort.length > 0) {
        const topDeath = mortalitySort[0];
        newAlerts.push({
          id: `warn-${topDeath.countryInfo.iso2}`,
          type: 'warning',
          title: 'Elevated Mortality Rate',
          description: `Critical alert for ${topDeath.country} with ${topDeath.todayDeaths} recorded fatalities today. Healthcare systems under strain.`,
          region: topDeath.country,
          time: 'Verified 45m ago',
          active: true,
          risk: 8.5
        });
      }

      // 3. Info for Recovery Success
      const recoverySort = [...data].sort((a, b) => b.todayRecovered - a.todayRecovered);
      if (recoverySort.length > 0) {
        const topRec = recoverySort[0];
        newAlerts.push({
          id: `info-${topRec.countryInfo.iso2}`,
          type: 'info',
          title: 'Resistance Breakthrough',
          description: `Significant recovery pulse in ${topRec.country} with ${new Intl.NumberFormat().format(topRec.todayRecovered)} citizens discharged.`,
          region: topRec.country,
          time: 'Reported 2h ago',
          active: false,
          risk: 2.1
        });
      }

      // 4. Add a few more significant surges
      data.slice(1, 4).forEach((c: any, i: number) => {
        newAlerts.push({
          id: `surge-${c.countryInfo.iso2}-${i}`,
          type: c.todayCases > 5000 ? 'critical' : 'warning',
          title: 'Localized Outbreak Cluster',
          description: `Anomalous data points detected in ${c.country}. Viral velocity increased by ${((c.todayCases / c.cases) * 100).toFixed(2)}%.`,
          region: c.country,
          time: `${i + 1} hour ago`,
          active: true,
          risk: parseFloat((7 + Math.random() * 2).toFixed(1))
        });
      });

      setAlerts(newAlerts);
    } catch (e) {
      console.error("Alert generation failed", e);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredAlerts = alerts.filter(a => {
    if (filter === 'all') return true;
    if (filter === 'critical') return a.type === 'critical';
    if (filter === 'active') return a.active;
    return true;
  });

  if (isLoading) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-12 h-12 text-red-600 animate-spin" />
        <p className="text-slate-500 font-bold animate-pulse text-lg tracking-widest uppercase">Scanning Global Biosignatures...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            Surveillance Alerts <AlertTriangle className="w-8 h-8 text-red-600" />
          </h1>
          <p className="text-slate-500 mt-2 text-lg">Real-time emergency monitoring and pathogenic surge detection.</p>
        </motion.div>

        <div className="flex items-center gap-3 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
          {['all', 'active', 'critical'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2 rounded-xl text-sm font-bold capitalize transition-all ${filter === f ? 'bg-red-600 text-white shadow-lg shadow-red-200' : 'text-slate-400 hover:text-slate-600'
                }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Alert List */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredAlerts.length > 0 ? (
              filteredAlerts.map((alert, i) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.1 }}
                  className={`p-8 rounded-[2rem] border transition-all ${alert.type === 'critical' ? 'bg-red-50/50 border-red-100' :
                      alert.type === 'warning' ? 'bg-orange-50/50 border-orange-100' : 'bg-white border-slate-100'
                    } flex flex-col md:flex-row gap-6 relative group cursor-pointer hover:shadow-xl`}
                >
                  <div className={`p-4 rounded-2xl h-fit w-fit shadow-lg ${alert.type === 'critical' ? 'bg-red-600 text-white shadow-red-200' :
                      alert.type === 'warning' ? 'bg-orange-500 text-white shadow-orange-100' : 'bg-slate-900 text-white shadow-slate-200'
                    }`}>
                    {alert.type === 'critical' ? <ShieldAlert className="w-6 h-6" /> :
                      alert.type === 'warning' ? <TrendingUp className="w-6 h-6" /> : <ShieldCheck className="w-6 h-6" />}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className={`text-xl font-bold tracking-tight ${alert.type === 'critical' ? 'text-red-900' :
                          alert.type === 'warning' ? 'text-orange-900' : 'text-slate-900'
                        }`}>{alert.title}</h3>
                      <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{alert.time}</span>
                    </div>
                    <p className={`text-sm mb-6 leading-relaxed font-medium ${alert.type === 'critical' ? 'text-red-700/80' :
                        alert.type === 'warning' ? 'text-orange-700/80' : 'text-slate-500'
                      }`}>
                      {alert.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4">
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-xl border border-slate-100 text-[10px] font-black text-slate-500 uppercase tracking-tighter">
                        <MapPin className="w-3 h-3 text-red-500" /> {alert.region}
                      </div>
                      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-tighter ${alert.risk > 8 ? 'bg-red-600 text-white shadow-md shadow-red-100' : 'bg-orange-500 text-white shadow-md shadow-orange-100'
                        }`}>
                        <Zap className="w-3 h-3" /> Risk Index: {alert.risk}
                      </div>
                      {alert.active && (
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-xl text-[10px] font-black uppercase tracking-tighter shadow-sm shadow-emerald-50">
                          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div> Active Vector
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col justify-center">
                    <div className="w-12 h-12 bg-white rounded-2xl border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-red-600 group-hover:border-red-100 transition-all shadow-sm group-hover:shadow-lg">
                      <ChevronRight className="w-6 h-6" />
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="p-20 text-center bg-slate-50 rounded-[3rem] border border-dashed border-slate-200">
                <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4 opacity-20" />
                <p className="text-slate-400 font-bold uppercase tracking-widest">No Active Threat Vectors Detected</p>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Sidebar */}
        <div className="space-y-6">
          <div className="bg-[#020617] rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden group border border-white/5">
            <Zap className="w-64 h-64 absolute -bottom-20 -right-20 opacity-10 group-hover:scale-110 transition-transform duration-700" />
            <h3 className="text-2xl font-black tracking-tight mb-4 relative z-10">Neural Lockdown</h3>
            <p className="text-slate-500 text-sm mb-10 relative z-10 font-bold leading-relaxed">Automated escalation engine. Initialize regional lockout for high-risk vectors.</p>

            <div className="space-y-4 relative z-10">
              <button className="w-full py-5 bg-red-600 hover:bg-red-700 transition-all rounded-3xl font-black text-[10px] uppercase tracking-[0.3em] shadow-[0_20px_40px_rgba(220,38,38,0.3)] border border-red-500 active:scale-95">
                Trigger Sector Isolation
              </button>
              <button className="w-full py-5 bg-white/5 hover:bg-white/10 transition-all rounded-3xl font-black text-[10px] uppercase tracking-[0.3em] border border-white/10">
                Neural Override
              </button>
            </div>
          </div>

          <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 bg-emerald-50 rounded-2xl shadow-inner">
                <ShieldCheck className="w-8 h-8 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight">Vanguard Status</h3>
                <p className="text-[10px] text-emerald-600 font-black uppercase tracking-widest">Global Sec-Layer 1</p>
              </div>
            </div>
            <div className="space-y-6">
              {[
                { label: 'Neural Guardian', status: 'Optimal', color: 'text-emerald-500' },
                { label: 'Signal Encryption', status: 'Quantum', color: 'text-blue-500' },
                { label: 'Endpoint Matrix', status: 'Secured', color: 'text-emerald-500' },
              ].map(s => (
                <div key={s.label} className="flex justify-between items-center border-b border-slate-50 pb-5 last:border-0 last:pb-0">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{s.label}</span>
                  <span className={`text-xs font-black ${s.color} uppercase`}>{s.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

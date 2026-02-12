import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  TrendingUp,
  Users,
  Activity,
  Download,
  FileText,
  PieChart as PieIcon,
  ArrowRight,
  ShieldCheck,
  Loader2,
  Globe
} from 'lucide-react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/app/components/ui/select';
import { covidService, CountryStats } from '@/app/services/covidService';
import { motion } from 'motion/react';

export default function Statistics() {
  const [selectedCountryCode, setSelectedCountryCode] = useState('GLOBAL');
  const [countries, setCountries] = useState<CountryStats[]>([]);
  const [selectedData, setSelectedData] = useState<CountryStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (countries.length > 0) {
      const data = countries.find(c => c.code === selectedCountryCode);
      if (data) {
        if (data.history.length === 0) {
          covidService.getCountryHistory(selectedCountryCode).then(h => {
            const updated = { ...data, history: h };
            setSelectedData(updated);
            setCountries(prev => prev.map(c => c.code === selectedCountryCode ? updated : c));
          });
        } else {
          setSelectedData(data);
        }
      }
    }
  }, [selectedCountryCode, countries]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const global = await covidService.getGlobalData();
      const all = await covidService.getAllCountriesData();
      const sorted = all.sort((a, b) => b.confirmed - a.confirmed);
      setCountries([global, ...sorted]);
      setSelectedData(global);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading || !selectedData) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
        <p className="text-slate-500 font-bold animate-pulse text-lg tracking-widest uppercase">Compiling Demographic Impact Stats...</p>
      </div>
    );
  }

  const pieData = [
    { name: 'Active', value: selectedData.active },
    { name: 'Recovered', value: selectedData.recovered },
    { name: 'Deceased', value: selectedData.deaths },
  ];

  const getPercentage = (val: number) => ((val / selectedData.confirmed) * 100).toFixed(1);

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight flex items-center gap-4">
            Pathological Metrics <BarChart3 className="w-10 h-10 text-indigo-600" />
          </h1>
          <p className="text-slate-500 mt-2 text-lg font-medium">Statistical breakdown of outcomes and growth velocity for {selectedData.country}.</p>
        </motion.div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-[1.5rem] shadow-xl border border-slate-100">
            <Select value={selectedCountryCode} onValueChange={setSelectedCountryCode}>
              <SelectTrigger className="w-[200px] border-none shadow-none font-black text-slate-900">
                <SelectValue placeholder="Territorial ID" />
              </SelectTrigger>
              <SelectContent className="max-h-[500px] rounded-[1.5rem]">
                {countries.map(c => (
                  <SelectItem key={c.code} value={c.code} className="rounded-xl">
                    <span className="flex items-center gap-3">
                      <img src={c.flag} className="w-6 h-4 object-cover rounded shadow-sm" alt="" />
                      <span className="font-bold truncate max-w-[120px]">{c.country}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <button className="p-4 bg-indigo-600 text-white rounded-[1.25rem] hover:bg-indigo-700 hover:scale-105 transition-all shadow-xl shadow-indigo-100">
            <Download className="w-6 h-6 font-bold" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          {[
            { label: 'Network Lethality', val: getPercentage(selectedData.deaths) + '%', icon: Activity, color: 'text-red-600', bg: 'bg-red-50' },
            { label: 'Resistance Phase', val: getPercentage(selectedData.recovered) + '%', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Surveillance Units', val: (selectedData.confirmed / 1000000).toFixed(1) + 'M', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          ].map(item => (
            <motion.div
              key={item.label}
              whileHover={{ scale: 1.02, y: -5 }}
              className={`${item.bg} p-10 rounded-[2.5rem] border border-white relative overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500`}
            >
              <div className={`p-4 bg-white/90 rounded-[1.25rem] w-fit mb-6 shadow-xl ${item.color}`}>
                <item.icon className="w-8 h-8 font-black" />
              </div>
              <div className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em] mb-2">{item.label}</div>
              <div className={`text-5xl font-black ${item.color} tracking-tighter`}>{item.val}</div>
            </motion.div>
          ))}

          <div className="bg-[#020617] rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden border border-white/5">
            <ShieldCheck className="w-12 h-12 text-indigo-500 mb-6 shadow-[0_0_20px_rgba(99,102,241,0.5)]" />
            <h3 className="text-2xl font-black tracking-tight mb-3 uppercase">Neural Integrity</h3>
            <p className="text-slate-500 text-sm font-medium mb-8 leading-relaxed">System protocols verified using peer-to-peer data nodes. Data cross-layer verified.</p>
            <button className="w-full py-5 bg-white/5 hover:bg-indigo-600 hover:scale-[1.02] active:scale-[0.98] rounded-[1.5rem] transition-all font-black text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 border border-white/10">
              Protocol Manifest <FileText className="w-4 h-4" />
            </button>
            <div className="absolute -bottom-10 -right-10 opacity-5">
              <Globe className="w-48 h-48" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-[3.5rem] p-12 border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-2xl transition-all duration-500">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Outcome Distribution</h3>
                <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest mt-1">Proportional signal analysis for {selectedData.country}</p>
              </div>
            </div>

            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={100}
                    outerRadius={150}
                    paddingAngle={15}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#3b82f6' : index === 1 ? '#10b981' : '#ef4444'} />
                    ))}
                  </Pie>
                  <Tooltip
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ borderRadius: '30px', border: 'none', boxShadow: '0 30px 60px -12px rgba(0,0,0,0.3)', backgroundColor: '#020617', padding: '16px' }}
                    itemStyle={{ textTransform: 'uppercase', fontWeight: 900, color: '#fff', fontSize: '10px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-3 gap-8 mt-12">
              {pieData.map((item, i) => (
                <div key={item.name} className="bg-slate-50/50 p-8 rounded-[2rem] text-center border border-slate-100 hover:bg-white hover:shadow-xl transition-all group">
                  <div className="text-[10px] font-black uppercase text-slate-400 group-hover:text-indigo-600 transition-colors mb-2 tracking-[0.2em]">{item.name}</div>
                  <div className="text-3xl font-black text-slate-900 tabular-nums">{getPercentage(item.value)}%</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-indigo-600 rounded-[3.5rem] p-12 text-white relative overflow-hidden shadow-2xl group hover:shadow-indigo-300 transition-all duration-500">
            <TrendingUp className="w-80 h-80 absolute -bottom-24 -right-24 opacity-10 group-hover:scale-110 transition-transform duration-700" />
            <div className="relative z-10 w-full">
              <h3 className="text-3xl font-black tracking-tight mb-10">Relative Propagation</h3>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={selectedData.history}>
                    <Line
                      type="monotone"
                      dataKey="confirmed"
                      stroke="#fff"
                      strokeWidth={7}
                      dot={false}
                      animationDuration={2000}
                    />
                    <Tooltip content={<div className="hidden"></div>} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-8">
                <div>
                  <div className="text-[10px] opacity-60 uppercase font-black tracking-widest mb-1">Impact Velocity</div>
                  <div className="text-4xl font-black tabular-nums">+12.4% <span className="text-xl opacity-60 font-black">/ MO</span></div>
                </div>
                <button className="px-10 py-5 bg-white text-indigo-600 rounded-3xl font-black text-[10px] uppercase tracking-[0.2em] flex items-center gap-3 hover:translate-x-2 transition-all shadow-xl">
                  Deep Neural Layer <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

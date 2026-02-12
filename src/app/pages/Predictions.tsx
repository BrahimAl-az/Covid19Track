import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  Brain,
  Target,
  Cpu,
  Zap,
  ChevronRight,
  Microscope,
  Globe2,
  Calendar,
  Loader2
} from 'lucide-react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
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

const modelMetrics = [
  { name: 'SEIR Pro+ Bio-model', accuracy: 98.2, level: 'P4 Surveillance', status: 'Optimal' },
  { name: 'Neural-LSTM v4', accuracy: 96.5, level: 'Trend Analysis', status: 'Optimal' },
  { name: 'DeepProphet Forecast', accuracy: 94.1, level: 'Seasonal Logic', status: 'Training' },
];

export default function Predictions() {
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
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
        <p className="text-slate-500 font-bold animate-pulse text-lg tracking-widest uppercase">Initializing Neural Prediction Matrix...</p>
      </div>
    );
  }

  // Generate mock prediction data based on selected country
  const predictionData = (selectedData.history || []).map((h, i) => ({
    ...h,
    predicted: h.confirmed + (Math.random() * (selectedData.confirmed * 0.01)),
    lower: h.confirmed - (selectedData.confirmed * 0.005),
    upper: h.confirmed + (selectedData.confirmed * 0.02)
  }));

  // Add future 3 days
  const lastConfirmed = selectedData.confirmed;
  const futureDates = ['Tomorrow', 'Day +2', 'Day +3'];
  futureDates.forEach((date, i) => {
    predictionData.push({
      date,
      confirmed: 0,
      deaths: 0,
      recovered: 0,
      predicted: lastConfirmed + (i + 1) * (lastConfirmed * 0.012),
      lower: lastConfirmed + (i + 1) * (lastConfirmed * 0.008),
      upper: lastConfirmed + (i + 1) * (lastConfirmed * 0.018),
    } as any);
  });

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            AI Outbreak Forecasting <Cpu className="w-8 h-8 text-blue-600" />
          </h1>
          <p className="text-slate-500 mt-2">Neural simulation of pathogenic spread for {selectedData.country}.</p>
        </motion.div>

        <div className="flex items-center gap-4 bg-white p-1 rounded-2xl shadow-sm border border-slate-200">
          <div className="pl-3"><Globe2 className="w-5 h-5 text-slate-400" /></div>
          <Select value={selectedCountryCode} onValueChange={setSelectedCountryCode}>
            <SelectTrigger className="w-[220px] border-none shadow-none font-bold">
              <SelectValue placeholder="Select Territory" />
            </SelectTrigger>
            <SelectContent className="max-h-[400px]">
              {countries.map(c => (
                <SelectItem key={c.code} value={c.code}>
                  <span className="flex items-center gap-2">
                    <img src={c.flag} className="w-6 h-4 object-cover rounded shadow-sm" alt="" />
                    <span className="truncate max-w-[140px]">{c.country}</span>
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-slate-950 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden border border-white/5">
          <div className="absolute top-0 right-0 p-10 opacity-5">
            <Brain className="w-64 h-64" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-3xl font-black tracking-tight">Predictive Propagation</h2>
                <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mt-1">Deep Learning Confidence Intervals</p>
              </div>
              <div className="px-5 py-2.5 bg-blue-600/20 text-blue-400 rounded-2xl border border-blue-500/20 font-black text-[10px] tracking-widest animate-pulse">
                PROCESSING SIGNAL
              </div>
            </div>

            <div className="h-[450px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={predictionData}>
                  <defs>
                    <linearGradient id="colorPredict" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                  <XAxis dataKey="date" stroke="#475569" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700 }} />
                  <YAxis
                    stroke="#475569"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10, fontWeight: 700 }}
                    tickFormatter={(v) => v >= 1000000 ? `${(v / 1000000).toFixed(1)}M` : `${(v / 1000).toFixed(0)}K`}
                  />
                  <Tooltip
                    contentStyle={{ borderRadius: '24px', backgroundColor: '#020617', border: '1px solid #1e293b', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}
                    itemStyle={{ color: '#3b82f6', fontWeight: 900, textTransform: 'uppercase', fontSize: '10px' }}
                  />
                  <Area type="monotone" dataKey="upper" stroke="none" fill="#3b82f6" fillOpacity={0.05} />
                  <Area type="monotone" dataKey="lower" stroke="none" fill="#020617" fillOpacity={1} />
                  <Area
                    type="monotone"
                    dataKey="predicted"
                    stroke="#3b82f6"
                    strokeWidth={5}
                    fill="url(#colorPredict)"
                  />
                  <Line
                    type="monotone"
                    dataKey="confirmed"
                    stroke="#ef4444"
                    strokeWidth={2}
                    strokeDasharray="8 8"
                    dot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm flex flex-col justify-between h-1/2 group hover:shadow-xl transition-all duration-500">
            <div>
              <Microscope className="w-12 h-12 text-blue-600 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Pathogenic Analysis</h3>
              <p className="text-slate-500 text-sm mt-3 leading-relaxed font-medium">Calculating potential R0 mutations and transmission vectors for the next cycle.</p>
            </div>
            <div className="mt-8 p-6 bg-slate-50 rounded-3xl border border-slate-100">
              <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">
                <span>Risk Vector</span>
                <span className="text-red-600">Active Alert</span>
              </div>
              <div className="text-4xl font-black text-slate-900">{((selectedData.confirmed / countries[0].confirmed) * 10).toFixed(1)} / 10</div>
            </div>
          </div>

          <div className="bg-blue-600 rounded-[2.5rem] p-10 text-white h-1/2 relative overflow-hidden group shadow-2xl shadow-blue-200">
            <Zap className="w-64 h-64 absolute -bottom-20 -right-20 opacity-10 group-hover:scale-110 transition-transform duration-700" />
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-6 tracking-tight">Neural Core Signal</h3>
              <div className="space-y-5">
                {modelMetrics.map(m => (
                  <div key={m.name} className="flex items-center justify-between border-b border-white/10 pb-4 last:border-0 last:pb-0">
                    <div>
                      <div className="text-sm font-black tracking-tight">{m.name}</div>
                      <div className="text-[10px] opacity-60 uppercase font-bold tracking-widest">{m.level}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-black text-emerald-300">{m.accuracy}%</div>
                      <div className="text-[10px] opacity-80 font-black uppercase tracking-tighter">{m.status}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] p-12 border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Projected Impact Loop</h2>
            <p className="text-slate-500 font-medium">Resource requirements and containment window projections.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { label: 'Expected Surge', val: '14 Days', icon: TrendingUp, color: 'text-red-600', bg: 'bg-red-50' },
            { label: 'Network Load', val: '74.2%', icon: Target, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Window Alpha', val: '92.4 PPS', icon: Calendar, color: 'text-purple-600', bg: 'bg-purple-50' },
            { label: 'Accuracy Grade', val: 'Optimal (A)', icon: Brain, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          ].map(item => (
            <div key={item.label} className={`${item.bg} p-10 rounded-[2.5rem] relative group cursor-pointer hover:translate-y-[-10px] transition-all duration-500`}>
              <item.icon className={`w-10 h-10 ${item.color} mb-6 shadow-sm`} />
              <div className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">{item.label}</div>
              <div className={`text-2xl font-black ${item.color}`}>{item.val}</div>
              <ChevronRight className="absolute bottom-10 right-10 w-6 h-6 opacity-10 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

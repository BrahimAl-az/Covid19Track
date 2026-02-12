import React, { useState, useEffect } from 'react';
import {
  Users,
  Activity,
  TrendingUp,
  AlertTriangle,
  ArrowUp,
  ArrowDown,
  Globe,
  Skull,
  HeartPulse,
  Calendar,
  Search,
  MapPin,
  RefreshCw,
  Loader2
} from 'lucide-react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar
} from 'recharts';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/app/components/ui/select';
import { covidService, CountryStats } from '@/app/services/covidService';
import { motion, AnimatePresence } from 'motion/react';

export default function Dashboard() {
  const [selectedCountryCode, setSelectedCountryCode] = useState<string>('GLOBAL');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [countries, setCountries] = useState<CountryStats[]>([]);
  const [selectedData, setSelectedData] = useState<CountryStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    if (countries.length > 0) {
      updateSelectedCountry(selectedCountryCode);
    }
  }, [selectedCountryCode, countries]);

  const loadInitialData = async () => {
    setIsLoading(true);
    try {
      const global = await covidService.getGlobalData();
      const allCountries = await covidService.getAllCountriesData();
      // Sort countries by confirmed cases for better UI
      const sortedCountries = allCountries.sort((a, b) => b.confirmed - a.confirmed);
      setCountries([global, ...sortedCountries]);
      setSelectedData(global);
    } catch (error) {
      console.error("Failed to load covid data", error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateSelectedCountry = async (code: string) => {
    const baseData = countries.find(c => c.code === code);
    if (!baseData) return;

    // Fetch history if not already there or if refreshing
    if (baseData.history.length === 0 || isRefreshing) {
      const history = await covidService.getCountryHistory(code);
      const updatedData = { ...baseData, history };
      setSelectedData(updatedData);
      // Update the countries list cache
      setCountries(prev => prev.map(c => c.code === code ? updatedData : c));
    } else {
      setSelectedData(baseData);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadInitialData();
    setIsRefreshing(false);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  if (isLoading || !selectedData) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-12 h-12 text-red-600 animate-spin" />
        <p className="text-slate-500 font-bold animate-pulse text-lg tracking-widest uppercase text-center">
          Synchronizing Global Pathogen Datastream...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 lg:space-y-8 pb-12">
      {/* Header Section */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 text-red-600 font-bold text-xs lg:text-sm uppercase tracking-wider mb-2">
            <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
            Red Level Surveillance Active
          </div>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            {selectedData.country} Health Intelligence
          </h1>
          <p className="text-slate-500 mt-2 flex items-center gap-2 text-sm lg:text-base">
            <Calendar className="w-4 h-4" />
            Last Verified Synchronicity: {selectedData.lastUpdated}
          </p>
        </motion.div>

        <div className="flex flex-wrap items-center gap-3 lg:gap-4">
          <div className="flex items-center gap-2 bg-white p-1 rounded-2xl shadow-md border border-slate-100 flex-1 sm:flex-none">
            <div className="pl-3">
              <Globe className="w-4 h-4 lg:w-5 lg:h-5 text-slate-400" />
            </div>
            <Select value={selectedCountryCode} onValueChange={setSelectedCountryCode}>
              <SelectTrigger className="w-full sm:w-[260px] border-none bg-transparent focus:ring-0 shadow-none font-black text-slate-900 text-sm lg:text-base">
                <SelectValue placeholder="Select Territory" />
              </SelectTrigger>
              <SelectContent className="max-h-[500px] rounded-2xl border-slate-200">
                {countries.map((c) => (
                  <SelectItem key={c.code} value={c.code} className="rounded-xl">
                    <span className="flex items-center gap-3">
                      <img src={c.flag} className="w-6 h-4 object-cover rounded shadow-sm border border-slate-100" alt="" />
                      <span className="truncate max-w-[160px] font-bold">{c.country}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <button
            onClick={handleRefresh}
            className={`p-2.5 lg:p-3 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all shadow-md group ${isRefreshing ? 'animate-spin' : ''}`}
          >
            <RefreshCw className={`w-4 h-4 lg:w-5 lg:h-5 text-slate-600 group-hover:text-red-600 transition-colors`} />
          </button>
        </div>
      </div>

      {/* Hero Statistics */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCountryCode}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6"
        >
          {/* Confirmed */}
          <div className="relative group overflow-hidden bg-white rounded-[2rem] p-6 lg:p-8 border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500">
            <div className="absolute top-0 right-0 w-24 h-24 lg:w-32 lg:h-32 -mr-8 -mt-8 lg:-mr-12 lg:-mt-12 bg-red-50 rounded-full group-hover:scale-125 transition-transform duration-700"></div>
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center justify-between mb-6 lg:mb-8">
                <div className="p-3 lg:p-4 bg-red-100 text-red-600 rounded-2xl shadow-lg shadow-red-100">
                  <Activity className="w-6 h-6 lg:w-8 lg:h-8" />
                </div>
                {selectedData.trend === 'up' && (
                  <span className="flex items-center gap-1 text-[10px] font-black bg-red-50 text-red-600 px-3 py-1 lg:px-4 lg:py-1.5 rounded-full border border-red-100 tracking-widest">
                    <ArrowUp className="w-3 h-3" /> CRITICAL
                  </span>
                )}
              </div>
              <p className="text-slate-400 font-black mb-1 uppercase text-[10px] tracking-widest">Confirmed Transmissions</p>
              <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-2 tracking-tighter">
                {formatNumber(selectedData.confirmed)}
              </h2>
              <div className="mt-auto pt-4 lg:pt-6 flex items-center gap-2">
                <div className="w-full bg-slate-50 rounded-full h-1.5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '85%' }}
                    className="bg-red-500 h-full rounded-full shadow-[0_0_12px_rgba(239,68,68,0.6)]"
                  ></motion.div>
                </div>
              </div>
            </div>
          </div>

          {/* Deaths */}
          <div className="relative group overflow-hidden bg-white rounded-[2rem] p-6 lg:p-8 border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500">
            <div className="absolute top-0 right-0 w-24 h-24 lg:w-32 lg:h-32 -mr-8 -mt-8 lg:-mr-12 lg:-mt-12 bg-slate-100 rounded-full group-hover:scale-125 transition-transform duration-700"></div>
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center justify-between mb-6 lg:mb-8">
                <div className="p-3 lg:p-4 bg-slate-950 text-white rounded-2xl shadow-lg shadow-slate-200">
                  <Skull className="w-6 h-6 lg:w-8 lg:h-8" />
                </div>
                <span className="flex items-center gap-1 text-[10px] font-black bg-slate-50 text-slate-600 px-3 py-1 lg:px-4 lg:py-1.5 rounded-full border border-slate-100 tracking-widest">
                  MONITORED
                </span>
              </div>
              <p className="text-slate-400 font-black mb-1 uppercase text-[10px] tracking-widest">Recorded Fatalities</p>
              <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-2 tracking-tighter">
                {formatNumber(selectedData.deaths)}
              </h2>
              <p className="text-sm font-black text-red-600 uppercase tracking-tighter">
                Lethality: {((selectedData.deaths / selectedData.confirmed) * 100).toFixed(2)}%
              </p>
            </div>
          </div>

          {/* Recoveries */}
          <div className="relative group overflow-hidden bg-white rounded-[2rem] p-6 lg:p-8 border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500">
            <div className="absolute top-0 right-0 w-24 h-24 lg:w-32 lg:h-32 -mr-8 -mt-8 lg:-mr-12 lg:-mt-12 bg-emerald-50 rounded-full group-hover:scale-125 transition-transform duration-700"></div>
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center justify-between mb-6 lg:mb-8">
                <div className="p-3 lg:p-4 bg-emerald-100 text-emerald-600 rounded-2xl shadow-lg shadow-emerald-100">
                  <HeartPulse className="w-6 h-6 lg:w-8 lg:h-8" />
                </div>
                <span className="flex items-center gap-1 text-[10px] font-black bg-emerald-50 text-emerald-600 px-3 py-1 lg:px-4 lg:py-1.5 rounded-full border border-emerald-100 tracking-widest">
                  <ArrowDown className="w-3 h-3" /> IMPROVING
                </span>
              </div>
              <p className="text-slate-400 font-black mb-1 uppercase text-[10px] tracking-widest">Clinical Recoveries</p>
              <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-2 tracking-tighter">
                {formatNumber(selectedData.recovered)}
              </h2>
              <p className="text-sm font-black text-emerald-600 uppercase tracking-tighter">
                Resistance: {((selectedData.recovered / selectedData.confirmed) * 100).toFixed(1)}%
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Trend Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-white rounded-[2rem] lg:rounded-[3rem] p-6 lg:p-10 border border-slate-100 shadow-sm"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 lg:mb-10 gap-4">
            <div>
              <h3 className="text-xl lg:text-3xl font-black text-slate-900 tracking-tight">Transmission Metadata</h3>
              <p className="text-slate-500 font-medium text-sm lg:text-base">Deep temporal analysis of pathogen velocity in {selectedData.country}</p>
            </div>
            <div className="flex gap-3">
              <div className="flex items-center gap-2 px-4 py-2 lg:px-5 lg:py-2.5 bg-red-50 text-red-600 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] border border-red-100">
                <div className="w-2 h-2 bg-red-600 rounded-full shadow-[0_0_8px_red]"></div> Activity
              </div>
            </div>
          </div>

          <div className="h-[300px] lg:h-[450px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={selectedData.history || []}>
                <defs>
                  <linearGradient id="colorConfirmed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f8fafc" />
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748b', fontSize: 10, fontWeight: 800 }}
                  dy={15}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748b', fontSize: 10, fontWeight: 800 }}
                  tickFormatter={(val) => val >= 1000000 ? `${(val / 1000000).toFixed(1)}M` : val >= 1000 ? `${(val / 1000).toFixed(0)}K` : val}
                />
                <Tooltip
                  cursor={{ stroke: '#ef4444', strokeWidth: 2 }}
                  contentStyle={{
                    borderRadius: '24px',
                    border: 'none',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4)',
                    backgroundColor: '#020617',
                    padding: '16px'
                  }}
                  itemStyle={{ color: '#ef4444', fontWeight: 900, textTransform: 'uppercase', fontSize: '10px' }}
                  labelStyle={{ color: '#64748b', fontWeight: 800, marginBottom: '6px', fontSize: '10px' }}
                />
                <Area
                  type="monotone"
                  dataKey="confirmed"
                  stroke="#ef4444"
                  strokeWidth={6}
                  fillOpacity={1}
                  fill="url(#colorConfirmed)"
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Global Impact Ranking */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          <div className="bg-[#020617] rounded-[2rem] lg:rounded-[3rem] p-6 lg:p-10 text-white relative overflow-hidden shadow-2xl border border-white/5">
            <div className="relative z-10">
              <h3 className="text-xl lg:text-2xl font-black tracking-tight mb-2">Global Impact Layer</h3>
              <p className="text-slate-500 text-[10px] mb-6 lg:mb-8 font-black uppercase tracking-[0.3em]">Critical Exposure Ranking</p>

              <div className="space-y-4 lg:space-y-6">
                {(selectedCountryCode === 'GLOBAL' ? countries.slice(1, 8) : [countries[0], ...countries.slice(1, 7)]).map((country) => (
                  <div
                    key={country.code}
                    onClick={() => setSelectedCountryCode(country.code)}
                    className="flex items-center justify-between p-3 lg:p-4 bg-white/5 rounded-3xl hover:bg-white/10 transition-all border border-white/5 group cursor-pointer"
                  >
                    <div className="flex items-center gap-3 lg:gap-4">
                      <img src={country.flag} className="w-8 h-5 lg:w-10 lg:h-6 object-cover rounded shadow-2xl border border-white/10" alt="" />
                      <div>
                        <div className="font-black text-xs lg:text-sm group-hover:text-red-400 transition-all truncate w-20 lg:w-24 tracking-tight">{country.country}</div>
                        <div className="text-[10px] text-slate-500 uppercase font-black tracking-tighter mt-0.5">
                          {formatNumber(country.active)} ACTIVE
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] lg:text-[11px] font-black text-red-500 uppercase tabular-nums">
                        {((country.confirmed / (selectedData.country === 'Global' ? selectedData.confirmed : countries[0].confirmed)) * 100).toFixed(1)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-8 lg:mt-10 py-4 lg:py-5 bg-red-600 hover:bg-red-700 hover:scale-[1.02] active:scale-[0.98] transition-all rounded-3xl font-black text-[10px] uppercase tracking-[0.3em] shadow-[0_20px_40px_rgba(220,38,38,0.3)] border border-red-500">
                Download Global Report
              </button>
            </div>
            {/* Visual Flair */}
            <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-red-600/10 rounded-full blur-[120px]"></div>
            <div className="absolute top-0 right-0 p-10 opacity-5">
              <Globe className="w-32 h-32 lg:w-48 lg:h-48" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Quick Insights Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
        {[
          { label: 'Network Active Ratio', val: ((selectedData.active / selectedData.confirmed) * 100).toFixed(2) + '%', col: 'text-slate-900', bg: 'bg-white' },
          { label: 'Fatality Threshold', val: ((selectedData.deaths / selectedData.confirmed) * 100).toFixed(2) + '%', col: 'text-red-600', bg: 'bg-white' },
          { label: 'Transmission Level', val: selectedData.trend === 'up' ? 'CRITICAL' : 'STABILIZED', col: 'text-orange-500', bg: 'bg-white' },
          { label: 'Security PPS Index', val: '84.2 Verified', col: 'text-blue-600', bg: 'bg-white' },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            className={`${item.bg} p-6 lg:p-10 rounded-[2rem] lg:rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:translate-y-[-8px] transition-all duration-500 cursor-default`}
          >
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em] mb-3 lg:mb-4">{item.label}</p>
            <div className={`text-xl lg:text-2xl font-black tracking-tighter ${item.col}`}>
              {item.val}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import {
  Globe2,
  Map as MapIcon,
  Activity,
  ArrowUp,
  ArrowDown,
  Navigation,
  ExternalLink,
  ShieldAlert,
  Search,
  ChevronRight,
  Loader2
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '../components/ui/select';
import { covidService, CountryStats } from '../services/covidService';
import { motion, AnimatePresence } from 'motion/react';
import NeuralMap from '../components/NeuralMap';

export default function RegionalData() {
  const [selectedCountryCode, setSelectedCountryCode] = useState('GLOBAL');
  const [countries, setCountries] = useState<CountryStats[]>([]);
  const [selectedData, setSelectedData] = useState<CountryStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showNeuralMap, setShowNeuralMap] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (countries.length > 0) {
      const data = countries.find(c => c.code === selectedCountryCode);
      if (data) setSelectedData(data);
    }
  }, [selectedCountryCode, countries]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const global = await covidService.getGlobalData();
      const all = await covidService.getAllCountriesData();
      const sorted = all.sort((a: CountryStats, b: CountryStats) => b.confirmed - a.confirmed);
      setCountries([global, ...sorted]);
      setSelectedData(global);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const formatNumber = (num: number) => new Intl.NumberFormat('en-US').format(num);

  if (isLoading || !selectedData) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-12 h-12 text-emerald-600 animate-spin" />
        <p className="text-slate-500 font-bold animate-pulse text-lg tracking-widest uppercase">Mapping Global Transmission Layers...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight flex items-center gap-4">
            Geospatial Analysis <Globe2 className="w-10 h-10 text-emerald-600" />
          </h1>
          <p className="text-slate-500 mt-2 text-lg font-medium">Tracking granular pathogenic propagation across {countries.length - 1} territories.</p>
        </motion.div>

        <div className="flex items-center gap-4 bg-white p-2 rounded-[1.5rem] shadow-xl border border-slate-100">
          <Select value={selectedCountryCode} onValueChange={setSelectedCountryCode}>
            <SelectTrigger className="w-[260px] border-none shadow-none font-black text-slate-900">
              <SelectValue placeholder="Territorial Anchor" />
            </SelectTrigger>
            <SelectContent className="max-h-[500px] rounded-[1.5rem]">
              {countries.map(c => (
                <SelectItem key={c.code} value={c.code} className="rounded-xl">
                  <span className="flex items-center gap-3">
                    <img src={c.flag} className="w-6 h-4 object-cover rounded shadow-sm" alt="" />
                    <span className="font-bold truncate max-w-[150px]">{c.country}</span>
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500">
            <div className="p-4 bg-red-100 rounded-[1.25rem] w-fit mb-8 shadow-inner shadow-red-200">
              <ShieldAlert className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2 uppercase tracking-tight">Bio-Threat Level</h3>
            <div className="text-4xl font-black text-red-600 mb-6 uppercase tracking-tighter">
              {selectedData.trend === 'up' ? 'Critical' : 'Elevated'}
            </div>
            <p className="text-slate-500 text-sm leading-relaxed font-medium">
              {selectedData.country} is exhibiting {selectedData.trend === 'up' ? 'aggressive propagation signatures' : 'systemic persistence indicators'}. Isolation protocols are {selectedData.trend === 'up' ? 'strongly enforced' : 'advised'}.
            </p>
          </div>

          <div className="bg-[#020617] rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden border border-white/5">
            <div className="text-[10px] font-black uppercase text-red-500 tracking-[0.3em] mb-6">Hotspot Monitor</div>
            <div className="space-y-6">
              {countries.slice(1, 6).map(c => (
                <div key={c.code} className="flex items-center justify-between border-b border-white/5 pb-5 last:border-0 last:pb-0 group hover:opacity-100 opacity-70 transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                    <img src={c.flag} className="w-8 h-5 object-cover rounded shadow-lg" alt="" />
                    <div>
                      <div className="text-sm font-black tracking-tight">{c.country}</div>
                      <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{formatNumber(c.active)} UNITS</div>
                    </div>
                  </div>
                  <ArrowUp className="w-4 h-4 text-red-500 group-hover:translate-y-[-2px] transition-transform" />
                </div>
              ))}
            </div>
            <div className="absolute top-0 right-0 p-10 opacity-5">
              <Activity className="w-32 h-32" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-8">
          <div className="bg-slate-50 rounded-[3.5rem] p-12 border border-slate-200 relative overflow-hidden h-[450px] flex items-center justify-center group cursor-crosshair shadow-inner">
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>

            {showNeuralMap ? (
              <NeuralMap country={selectedData.country} onClose={() => setShowNeuralMap(false)} />
            ) : (
              <>
                <div className="relative z-10 text-center">
                  <div className="w-24 h-24 bg-emerald-600 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-emerald-500/40 animate-pulse">
                    <Navigation className="w-12 h-12 text-white" />
                  </div>
                  <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-4">Neural Mapping Engine</h2>
                  <p className="text-slate-500 font-bold max-w-sm mx-auto leading-relaxed">
                    Active synchronization with GPS-based transmission clusters.
                    Select territory to zoom into {selectedData.country} localized heatmap.
                  </p>
                  <div className="mt-10 flex gap-4 justify-center">
                    <button
                      onClick={() => setShowNeuralMap(true)}
                      className="px-10 py-4 bg-[#020617] text-white rounded-[1.5rem] font-black text-xs uppercase tracking-widest flex items-center gap-3 hover:scale-105 transition-all shadow-xl"
                    >
                      Initialize HUD <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-red-500 rounded-full animate-ping opacity-60"></div>
                <div className="absolute bottom-1/3 right-1/4 w-4 h-4 bg-orange-500 rounded-full animate-bounce opacity-40"></div>
              </>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-2xl transition-all duration-500">
              <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-blue-50/50 rounded-full group-hover:scale-125 transition-transform duration-700"></div>
              <div className="relative z-10">
                <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
                  <Activity className="w-6 h-6 text-blue-600" /> Viral Velocity
                </h3>
                <div className="space-y-8">
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Systemic Load</span>
                    <span className="text-3xl font-black text-slate-900 tabular-nums">{formatNumber(selectedData.active)}</span>
                  </div>
                  <div className="w-full bg-slate-50 rounded-full h-2.5 overflow-hidden shadow-inner">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '74%' }}
                      className="bg-blue-600 h-full rounded-full shadow-[0_0_15px_rgba(37,99,235,0.4)]"
                    ></motion.div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#020617] rounded-[3rem] p-10 text-white shadow-2xl flex flex-col justify-center border border-white/5 group cursor-pointer hover:bg-slate-900 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-black tracking-tight mb-2">Secure Dataset Export</h3>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">End-to-End Encrypted (AES-256)</p>
                </div>
                <div className="w-16 h-16 bg-white/5 rounded-[1.5rem] flex items-center justify-center group-hover:scale-110 group-hover:bg-red-600 transition-all">
                  <ChevronRight className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

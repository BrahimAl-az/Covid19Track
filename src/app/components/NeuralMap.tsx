import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Scan, Target, Cpu, X, Wifi } from 'lucide-react';

interface NeuralMapProps {
    country: string;
    onClose: () => void;
}

export default function NeuralMap({ country, onClose }: NeuralMapProps) {
    const [scanning, setScanning] = useState(true);
    const [clusters, setClusters] = useState<{ x: number; y: number; intensity: number }[]>([]);

    useEffect(() => {
        // Simulate scanning phase
        const timer = setTimeout(() => {
            setScanning(false);
            // Generate random clusters
            const newClusters = Array.from({ length: 12 }).map(() => ({
                x: Math.random() * 80 + 10,
                y: Math.random() * 80 + 10,
                intensity: Math.random()
            }));
            setClusters(newClusters);
        }, 2000);

        return () => clearTimeout(timer);
    }, [country]);

    return (
        <div className="absolute inset-0 bg-[#020617] text-white overflow-hidden rounded-[3.5rem] flex flex-col items-center justify-center relative z-20">
            {/* Grid Background */}
            <div className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                    backgroundImage: 'linear-gradient(rgba(16, 185, 129, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(16, 185, 129, 0.1) 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }}>
            </div>

            {/* Header / HUD Controls */}
            <div className="absolute top-8 left-8 flex items-center gap-4">
                <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                    <Cpu className="w-6 h-6 text-emerald-500 animate-pulse" />
                </div>
                <div>
                    <div className="text-xs font-black uppercase text-emerald-500 tracking-[0.2em]">Neural Engine v4.2</div>
                    <div className="text-lg font-black tracking-tight flex items-center gap-2">
                        {country} <span className="text-slate-600">/</span> Sector 7G
                    </div>
                </div>
            </div>

            <button
                onClick={onClose}
                className="absolute top-8 right-8 p-4 bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500 text-slate-400 hover:text-red-500 rounded-2xl transition-all"
            >
                <X className="w-5 h-5" />
            </button>

            {/* Main Display */}
            {scanning ? (
                <div className="flex flex-col items-center gap-6">
                    <div className="relative">
                        <Scan className="w-24 h-24 text-emerald-500 animate-spin duration-[3s]" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
                        </div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-black tracking-widest animate-pulse">CALIBRATING</div>
                        <div className="text-emerald-500/50 text-[10px] uppercase tracking-[0.5em] mt-2">Triangulating GPS Signals</div>
                    </div>
                </div>
            ) : (
                <div className="relative w-full h-full p-20">
                    {/* Simulated Map Area */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-full h-full border border-emerald-500/30 rounded-[2rem] relative bg-emerald-900/5 overflow-hidden"
                    >
                        {/* Radar Scan Line */}
                        <div className="absolute top-0 bottom-0 w-1 bg-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.5)] animate-[scan_4s_linear_infinite]"></div>

                        {/* Clusters */}
                        {clusters.map((cluster, i) => (
                            <motion.div
                                key={i}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                className="absolute flex items-center justify-center"
                                style={{ top: `${cluster.y}%`, left: `${cluster.x}%` }}
                            >
                                <div className={`border rounded-full flex items-center justify-center animate-pulse ${cluster.intensity > 0.7 ? 'border-red-500/50 bg-red-500/10 w-16 h-16' :
                                    cluster.intensity > 0.4 ? 'border-orange-500/50 bg-orange-500/10 w-12 h-12' :
                                        'border-emerald-500/50 bg-emerald-500/10 w-8 h-8'
                                    }`}>
                                    <div className={`w-2 h-2 rounded-full ${cluster.intensity > 0.7 ? 'bg-red-500' :
                                        cluster.intensity > 0.4 ? 'bg-orange-500' : 'bg-emerald-500'
                                        }`}></div>
                                </div>
                                <div className="absolute -bottom-6 text-[8px] font-mono text-emerald-500/70 whitespace-nowrap">
                                    COORD: {cluster.x.toFixed(1)}, {cluster.y.toFixed(1)}
                                </div>
                            </motion.div>
                        ))}

                        {/* Analysis Overlay */}
                        <div className="absolute bottom-6 left-6 p-4 bg-black/50 backdrop-blur-md rounded-xl border border-emerald-500/20">
                            <div className="flex items-center gap-3 mb-2">
                                <Wifi className="w-4 h-4 text-emerald-500" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Live Feed</span>
                            </div>
                            <div className="space-y-1 font-mono text-[10px] text-emerald-500/70">
                                <div>&gt; Clusters Detected: {clusters.length}</div>
                                <div>&gt; Density Index: {(clusters.reduce((acc, c) => acc + c.intensity, 0) / clusters.length).toFixed(3)}</div>
                                <div>&gt; Protocol: ACTIVE</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
}

// Add scan keyframe to global css or via style tag in component if needed,
// using generic animate-[...] from tailwind for now.

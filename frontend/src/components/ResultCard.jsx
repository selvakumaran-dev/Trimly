import { useState } from 'react';
import { Copy, Check, QrCode, TrendingUp, ExternalLink, Power, Hash } from 'lucide-react';
import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import toast from 'react-hot-toast';
import axios from 'axios';
import StatsModal from './StatsModal';

export default function ResultCard({ data, onUpdate }) {
    const [copied, setCopied] = useState(false);
    const [showQR, setShowQR] = useState(false);
    const [showStats, setShowStats] = useState(false);
    const [stats, setStats] = useState(null);

    const actualShortUrl = `${import.meta.env.VITE_API_BASE_URL}/${data.shortCode}`;

    const handleCopy = () => {
        navigator.clipboard.writeText(actualShortUrl);
        setCopied(true);
        toast.success('Copied!');
        setTimeout(() => setCopied(false), 2000);
    };

    const fetchStats = async () => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/stats/${data.shortCode}`);
            setStats(response.data);
            setShowStats(true);
        } catch (error) {
            toast.error('Stats temporarily unavailable');
        }
    };

    const toggleStatus = async () => {
        try {
            const response = await axios.patch(`${import.meta.env.VITE_API_BASE_URL}/api/disable/${data.shortCode}`);
            onUpdate({ ...data, isActive: response.data.isActive });
            toast.success(response.data.message);
        } catch (error) {
            toast.error('Status sync failed');
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto premium-card p-8 mb-8 group"
        >
            <div className="flex flex-col lg:flex-row gap-10">
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-6">
                        <div className={`w-3 h-3 rounded-full ${data.isActive ? 'bg-green-500 animate-pulse' : 'bg-slate-300'}`} />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                            {data.isActive ? 'Live Redirection' : 'Link Dormant'}
                        </span>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Original Destination</p>
                            <p className="text-slate-800 font-semibold truncate border-b border-slate-100 pb-4">{data.originalUrl}</p>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-200/50 group-hover:border-accent-500/20 transition-colors">
                            <div className="min-w-0">
                                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">New Trimly Link</p>
                                <p className="text-xl font-black text-slate-900 truncate tracking-tight">{actualShortUrl}</p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                                <button
                                    onClick={handleCopy}
                                    className="p-3 bg-white hover:bg-slate-900 hover:text-white rounded-xl transition-all shadow-sm border border-slate-200"
                                >
                                    {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} strokeWidth={2.5} />}
                                </button>
                                <a
                                    href={actualShortUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 bg-white hover:bg-slate-900 hover:text-white rounded-xl transition-all shadow-sm border border-slate-200"
                                >
                                    <ExternalLink size={18} strokeWidth={2.5} />
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 mt-8">
                        <ActionButton
                            icon={<QrCode size={18} />}
                            label="QR Code"
                            onClick={() => setShowQR(!showQR)}
                            active={showQR}
                        />
                        <ActionButton
                            icon={<Power size={18} />}
                            label={data.isActive ? 'Disable' : 'Enable'}
                            onClick={toggleStatus}
                            danger={data.isActive}
                        />
                        <ActionButton
                            icon={<TrendingUp size={18} />}
                            label="Insights"
                            onClick={fetchStats}
                        />
                    </div>
                </div>

                {showQR && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-[2.5rem] border border-slate-200/50"
                    >
                        <div className="bg-white p-4 rounded-[2rem] shadow-xl border border-white">
                            <QRCodeSVG value={actualShortUrl} size={160} level="H" />
                        </div>
                        <p className="text-[10px] font-bold text-slate-400 mt-4 uppercase tracking-widest italic">Physical Entry Point</p>
                    </motion.div>
                )}
            </div>

            <StatsModal
                isOpen={showStats}
                onClose={() => setShowStats(false)}
                stats={stats}
            />
        </motion.div>
    );
}

function ActionButton({ icon, label, onClick, active, danger }) {
    return (
        <button
            onClick={onClick}
            className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl transition-all border ${active
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-500 border-slate-200/60 hover:border-accent-500/40 hover:text-slate-900'
                }`}
        >
            {icon}
            <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
        </button>
    );
}

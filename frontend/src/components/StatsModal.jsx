import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, MousePointer2, Link, ToggleLeft } from 'lucide-react';

export default function StatsModal({ isOpen, onClose, stats }) {
    if (!stats) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60]"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed left-4 right-4 md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-lg glass p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] shadow-2xl z-[70] overflow-hidden bottom-4 md:bottom-auto top-auto md:top-1/2"
                    >
                        <button
                            onClick={onClose}
                            className="absolute right-6 top-6 p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                        >
                            <X size={24} />
                        </button>

                        <h2 className="text-3xl font-extrabold mb-8 dark:text-white">Link Analytics</h2>

                        <div className="space-y-6">
                            <StatItem
                                icon={<MousePointer2 size={20} />}
                                label="Total Clicks"
                                value={stats.clicks}
                                highlight
                            />
                            <StatItem
                                icon={<Calendar size={20} />}
                                label="Created On"
                                value={new Date(stats.createdAt).toLocaleDateString()}
                            />
                            <StatItem
                                icon={<ToggleLeft size={20} />}
                                label="Status"
                                value={stats.isActive ? 'Active' : 'Disabled'}
                                color={stats.isActive ? 'text-green-500' : 'text-red-500'}
                            />
                            {stats.expiresAt && (
                                <StatItem
                                    icon={<Calendar size={20} />}
                                    label="Expires On"
                                    value={new Date(stats.expiresAt).toLocaleDateString()}
                                />
                            )}
                            <StatItem
                                icon={<Link size={20} />}
                                label="Redirects To"
                                value={stats.originalUrl}
                                className="truncate block max-w-full"
                            />
                        </div>

                        <button
                            onClick={onClose}
                            className="w-full mt-10 py-4 bg-slate-900 dark:bg-white dark:text-black text-white rounded-2xl font-bold hover:opacity-90 transition-opacity"
                        >
                            Close
                        </button>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

function StatItem({ icon, label, value, highlight, color, className }) {
    return (
        <div className={`flex items-center gap-4 ${className}`}>
            <div className="p-3 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl">
                {icon}
            </div>
            <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</p>
                <p className={`font-bold ${highlight ? 'text-2xl text-primary-500' : 'text-lg text-slate-700 dark:text-slate-200'} ${color}`}>
                    {value}
                </p>
            </div>
        </div>
    );
}

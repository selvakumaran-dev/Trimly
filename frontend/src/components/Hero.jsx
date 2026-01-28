import { useState } from 'react';
import { Sparkles, ArrowRight, Settings2, Globe, ShieldCheck, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function Hero({ onShorten }) {
    const [url, setUrl] = useState('');
    const [alias, setAlias] = useState('');
    const [showOptions, setShowOptions] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!url) return toast.error('Drop a link first!');

        setLoading(true);
        const apiUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
        console.log('API URL:', apiUrl);

        try {
            const response = await axios.post(`${apiUrl}/api/shorten`, {
                originalUrl: url,
                customAlias: alias || undefined,
            });
            onShorten(response.data);
            setUrl('');
            setAlias('');
            toast.success('Generated your Trimly link!');
        } catch (error) {
            console.error('Error details:', error);
            const msg = error.response?.data?.error || error.message || 'Redistribution failed';
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative pt-44 pb-32 px-6">
            <div className="max-w-4xl mx-auto text-center">
                {/* Subtle Badge */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-accent-500/10 text-accent-600 rounded-full text-xs font-bold uppercase tracking-widest mb-8 border border-accent-500/20"
                >
                    <Sparkles size={14} />
                    <span>The internet, but shorter</span>
                </motion.div>

                <motion.h1
                    className="text-5xl md:text-8xl font-black text-slate-900 leading-[1.2] mb-8"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    Own your <br />
                    <span className="inline-block py-2 pr-4 text-transparent bg-clip-text bg-gradient-to-r from-accent-600 to-indigo-600">destinations.</span>
                </motion.h1>

                <motion.p
                    className="text-lg md:text-xl text-slate-500 font-medium max-w-xl mx-auto mb-12"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    A minimalist approach to URL shortening. No tracking, no fluff, just high-speed redirections with absolute precision.
                </motion.p>

                <motion.div
                    className="w-full max-w-2xl mx-auto"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <form onSubmit={handleSubmit} className="relative p-2 bg-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-slate-100">
                        <input
                            type="text"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            placeholder="Drop your long link here..."
                            className="w-full pl-6 pr-40 py-5 bg-transparent outline-none text-slate-900 text-lg placeholder:text-slate-300 font-medium"
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="absolute right-2 top-2 bottom-2 px-8 bg-slate-900 hover:bg-slate-800 text-white rounded-[1.5rem] font-bold text-sm transition-all flex items-center gap-2 group disabled:opacity-50"
                        >
                            {loading ? 'Thinking...' : (
                                <>
                                    <span>Shorten</span>
                                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="flex justify-center mt-6">
                        <button
                            onClick={() => setShowOptions(!showOptions)}
                            className="px-4 py-2 text-[13px] font-bold text-slate-400 hover:text-slate-900 flex items-center gap-2 transition-all hover:bg-slate-100 rounded-xl"
                        >
                            <Settings2 size={16} />
                            {showOptions ? 'Reset Preferences' : 'Custom Preferences'}
                        </button>
                    </div>

                    <AnimatePresence>
                        {showOptions && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="mt-4 p-4 glass rounded-3xl"
                            >
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 font-bold">@</span>
                                    <input
                                        type="text"
                                        value={alias}
                                        onChange={(e) => setAlias(e.target.value)}
                                        placeholder="custom-path"
                                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-semibold outline-none focus:ring-2 focus:ring-accent-500/20"
                                    />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
}

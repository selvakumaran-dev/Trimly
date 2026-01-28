import { Link2, Command } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 pt-8 px-6">
            <div className="max-w-5xl mx-auto flex items-center justify-between glass px-8 py-4 rounded-3xl">
                <div className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white rotate-3 group-hover:rotate-0 transition-transform duration-500 shadow-lg shadow-slate-900/20">
                        <Link2 size={22} strokeWidth={2.5} />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-slate-900">
                        Trimly
                        <span className="text-accent-500">.</span>
                    </span>
                </div>

                <div className="flex items-center gap-6">
                    <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-400">
                        <Command size={10} />
                        <span>K</span>
                    </div>
                    <button className="text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors">
                        Support
                    </button>
                </div>
            </div>
        </nav>
    );
}

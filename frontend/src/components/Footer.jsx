import { Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="mt-20 py-10 px-6 border-t border-slate-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2">
                    <span className="text-xl font-bold tracking-tight text-slate-400 dark:text-slate-600">
                        Trimly
                    </span>
                    <span className="text-sm text-slate-400 dark:text-slate-600">
                        © 2026 Premium Shortener
                    </span>
                </div>

                <div className="flex items-center gap-6">
                    <a href="#" className="text-slate-400 hover:text-primary-500 transition-colors">
                        <Twitter size={20} />
                    </a>
                    <a href="#" className="text-slate-400 hover:text-primary-500 transition-colors">
                        <Github size={20} />
                    </a>
                    <a href="#" className="text-slate-400 hover:text-primary-500 transition-colors">
                        <Linkedin size={20} />
                    </a>
                </div>

                <div className="flex gap-8 text-sm font-medium text-slate-400">
                    <a href="#" className="hover:text-primary-500 transition-colors">Privacy</a>
                    <a href="#" className="hover:text-primary-500 transition-colors">Terms</a>
                    <a href="#" className="hover:text-primary-500 transition-colors">API</a>
                </div>
            </div>
        </footer>
    );
}

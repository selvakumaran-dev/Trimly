import { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ResultCard from './components/ResultCard';
import Footer from './components/Footer';
import { Globe2, Fingerprint, Lock, ShieldCheck, Zap } from 'lucide-react';

function App() {
  const [links, setLinks] = useState(() => {
    const saved = localStorage.getItem('trimlyLinks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('trimlyLinks', JSON.stringify(links));
  }, [links]);

  const handleNewLink = (newData) => {
    setLinks([newData, ...links]);
  };

  const handleUpdateLink = (updatedData) => {
    setLinks(links.map(link => link.shortCode === updatedData.shortCode ? updatedData : link));
  };

  return (
    <div className="min-h-screen selection:bg-accent-500/20">
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#0f172a',
            color: '#fff',
            borderRadius: '1rem',
            padding: '16px',
            fontSize: '14px',
            fontWeight: '600'
          },
        }}
      />
      <Navbar />

      <main className="relative">
        {/* Artistic Background Elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px]" />
        </div>

        <Hero onShorten={handleNewLink} />

        <div className="max-w-7xl mx-auto px-6 pb-32">
          {links.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center gap-4 mb-10">
                <div className="h-px flex-1 bg-slate-200" />
                <span className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400">Recent Creations</span>
                <div className="h-px flex-1 bg-slate-200" />
              </div>

              <div className="space-y-12">
                {links.map((link) => (
                  <ResultCard key={link.shortCode} data={link} onUpdate={handleUpdateLink} />
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-20">
            <FeatureItem icon={<Globe2 size={24} />} title="Global Edge" text="Millisecond redirection via our worldwide infrastructure." />
            <FeatureItem icon={<Fingerprint size={24} />} title="Privacy First" text="No tracking, no cookies. Just the link you intended." />
            <FeatureItem icon={<Lock size={24} />} title="Encrypted" text="All endpoints are secured via industry standard TLS 1.3." />
            <FeatureItem icon={<Zap size={24} />} title="Real-time" text="Instant analytics updates without refreshing." />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function FeatureItem({ icon, title, text }) {
  return (
    <div className="p-8 bg-white border border-slate-100 rounded-[2.5rem] hover:border-accent-500/20 transition-all duration-500">
      <div className="w-12 h-12 bg-slate-50 text-slate-900 rounded-2xl flex items-center justify-center mb-6 border border-slate-200/50">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-sm text-slate-500 leading-relaxed font-medium">{text}</p>
    </div>
  );
}

export default App;

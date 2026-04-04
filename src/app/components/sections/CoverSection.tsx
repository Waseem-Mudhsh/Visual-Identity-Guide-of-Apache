import { Logo } from '../ui/Logo';

export default function CoverSection() {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-brand-navy text-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div 
          className="absolute inset-0"
          style={{
            background: `repeating-linear-gradient(45deg, var(--color-brand-gold), var(--color-brand-gold) 1px, transparent 1px, transparent 20px)`
          }}
        />
      </div>
      
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl" />

      <div className="text-center space-y-12 p-8 relative z-10">
        <div className="inline-block p-10 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 shadow-2xl animate-pulse-slow">
          <Logo variant="primary" size="xl" />
        </div>
        
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-6xl md:text-8xl font-tajawal font-black tracking-tight leading-tight">
              دليل الهوية البصرية
            </h1>
            <p className="text-2xl md:text-3xl font-playfair font-medium text-brand-gold italic tracking-widest uppercase">
              Visual Identity Guide
            </p>
          </div>
          
          <div className="h-px w-32 bg-brand-gold/30 mx-auto" />
          
          <div className="space-y-3">
            <h2 className="text-3xl md:text-4xl font-tajawal font-extrabold text-white">
              أباتشي للأقمشة الرجالية
            </h2>
            <p className="text-xl font-playfair text-white/60 tracking-[0.2em] font-medium uppercase">
              Apache Men's Fabrics
            </p>
          </div>
          
          <div className="pt-12">
            <div className="inline-flex items-center gap-4 px-6 py-2 rounded-full border border-brand-gold/30 bg-brand-gold/5">
              <span className="w-2 h-2 rounded-full bg-brand-gold animate-ping" />
              <p className="text-brand-gold text-sm font-tajawal font-bold tracking-widest uppercase">
                إصدار 2026 — VERSION 1.0
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(0.98); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
}

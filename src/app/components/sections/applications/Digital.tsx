import { Logo } from '../../ui/Logo';
import { Card } from '../../ui/Card';

export function Digital() {
  return (
    <div className="space-y-16 pt-12">
      <div className="border-r-8 border-brand-gold pr-6 py-2 mb-12">
        <h2 className="text-4xl font-tajawal font-black text-brand-navy">التطبيقات الرقمية</h2>
        <p className="text-xl font-playfair font-medium text-brand-gold italic opacity-80">Digital Applications</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Profile Picture */}
        <div className="space-y-6">
          <h3 className="text-2xl font-tajawal font-black text-brand-navy">صورة الملف الشخصي</h3>
          <p className="text-sm font-playfair font-medium text-brand-gold italic">Profile Picture</p>
          <Card variant="glass" padding="lg" className="flex flex-col items-center justify-center bg-gray-50/50">
            <div className="w-40 h-40 rounded-full bg-brand-navy flex items-center justify-center shadow-2xl border-4 border-white transition-transform duration-500 hover:rotate-12 group">
              <Logo variant="primary" size="medium" />
            </div>
            <p className="mt-6 text-xs text-brand-navy/50 font-tajawal text-center">
              للاستخدام الموحد في جميع منصات التواصل الاجتماعي (إنستقرام، تويتر، سناب شات).
            </p>
          </Card>
        </div>

        {/* Email Signature */}
        <div className="space-y-6">
          <h3 className="text-2xl font-tajawal font-black text-brand-navy">التوقيع البريدي</h3>
          <p className="text-sm font-playfair font-medium text-brand-gold italic">Email Signature</p>
          <Card variant="white" padding="md" className="border border-gray-100 shadow-xl">
            <div className="space-y-6">
              <div className="flex items-center gap-4 pb-4 border-b border-brand-gold/30">
                <Logo variant="navy" size="small" />
                <div>
                  <p className="text-base font-tajawal font-black text-brand-navy">محمد العتيبي</p>
                  <p className="text-xs font-tajawal text-brand-gold font-bold uppercase tracking-widest">SALES MANAGER</p>
                </div>
              </div>
              <div className="space-y-2 text-xs font-tajawal text-brand-navy/60">
                <p className="flex items-center gap-2 hover:text-brand-gold transition-colors duration-300">
                  <span className="w-5 h-5 rounded-md bg-brand-gold/10 flex items-center justify-center text-brand-gold">📧</span> 
                  info@apache.sa
                </p>
                <p className="flex items-center gap-2 hover:text-brand-gold transition-colors duration-300">
                  <span className="w-5 h-5 rounded-md bg-brand-gold/10 flex items-center justify-center text-brand-gold">📱</span> 
                  +966 50 123 4567
                </p>
              </div>
            </div>
          </Card>
          <p className="text-xs text-brand-navy/50 font-tajawal text-center">
            توقيع بريد إلكتروني رسمي وموحد لجميع المراسلات الخارجية.
          </p>
        </div>

        {/* Digital Ad Concept */}
        <div className="space-y-6">
          <h3 className="text-2xl font-tajawal font-black text-brand-navy">الإعلانات الرقمية</h3>
          <p className="text-sm font-playfair font-medium text-brand-gold italic">Digital Ad Concept</p>
          <Card variant="navy" padding="none" className="relative group h-full flex flex-col justify-between overflow-hidden shadow-2xl border border-brand-gold/20">
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent z-10" />
            <div className="p-8 text-center relative z-20 space-y-4">
              <Logo variant="primary" size="small" />
              <div className="space-y-1">
                <p className="text-brand-gold font-tajawal font-black text-xl">تشكيلة صيف ٢٠٢٦</p>
                <p className="text-white font-tajawal text-xs opacity-60">أقمشة إيطالية حصرية ومتميزة</p>
              </div>
            </div>
            <div className="p-6 bg-brand-gold text-brand-navy text-center relative z-20 font-tajawal font-black uppercase text-[10px] tracking-widest">
              اكتشف التشكيلة الآن
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

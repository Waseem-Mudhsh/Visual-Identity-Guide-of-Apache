import { Logo } from '../components/Logo';
import { theme } from '../../styles/theme';

export default function CoverSection() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1A2840] text-white">
      <div className="text-center space-y-8 p-8">
        <Logo variant="primary" size="large" />
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl" style={{ fontFamily: theme.fonts.arabic, fontWeight: 900 }}>
            دليل الهوية البصرية
          </h1>
          <p className="text-xl md:text-2xl text-[#C9A35A]" style={{ fontFamily: theme.fonts.english, fontWeight: 600 }}>
            Visual Identity Guide
          </p>
          <div className="pt-4">
            <p className="text-2xl mb-2" style={{ fontFamily: theme.fonts.arabic, fontWeight: 700 }}>
              أباتشي للأقمشة الرجالية
            </p>
            <p className="text-lg opacity-70" style={{ fontFamily: theme.fonts.english }}>
              Apache Men's Fabrics
            </p>
          </div>
          <div className="pt-8">
            <p className="text-[#C9A35A] text-sm" style={{ fontFamily: theme.fonts.arabic }}>
              إصدار 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
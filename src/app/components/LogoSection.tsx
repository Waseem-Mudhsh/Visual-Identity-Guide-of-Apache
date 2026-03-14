import { LogoVariations } from './LogoVariations';
import { theme } from '../../styles/theme';

export default function LogoSection() {
  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl" style={{ fontFamily: theme.fonts.arabic, fontWeight: 900 }}>
          الشعار المعتمد
        </h2>
        <p className="text-xl opacity-70" style={{ fontFamily: theme.fonts.english }}>
          Official Logo & Variations
        </p>
      </div>
      <LogoVariations />
    </div>
  );
}
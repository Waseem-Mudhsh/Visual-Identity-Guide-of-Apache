import { Applications } from './Applications';
import { theme } from '../../styles/theme';

export default function ApplicationsSection() {
  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl" style={{ fontFamily: theme.fonts.arabic, fontWeight: 900 }}>
          التطبيقات
        </h2>
        <p className="text-xl opacity-70" style={{ fontFamily: theme.fonts.english }}>
          Brand Applications
        </p>
      </div>
      <Applications />
    </div>
  );
}
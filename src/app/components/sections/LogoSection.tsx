import { LogoVariations } from './LogoVariations';
import { SectionHeader } from '../ui/SectionHeader';

export default function LogoSection() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 py-8">
      <SectionHeader 
        titleAr="الشعار المعتمد" 
        titleEn="Official Logo & Variations"
        description="يمثل شعار أباتشي الهوية البصرية الرسمية للعلامة، حيث يجمع بين العراقة والحداثة في التصميم الهندسي المتفرد."
      />
      <LogoVariations />
    </div>
  );
}

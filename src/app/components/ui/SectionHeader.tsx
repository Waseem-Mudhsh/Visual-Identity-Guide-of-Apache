import React from 'react';

interface SectionHeaderProps {
  titleAr: string;
  titleEn: string;
  description?: string;
  centered?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ 
  titleAr, 
  titleEn, 
  description,
  centered = true 
}) => {
  return (
    <div className={`space-y-4 mb-12 ${centered ? 'text-center' : 'text-right'}`}>
      <h2 className="text-4xl md:text-5xl font-tajawal font-black text-brand-navy leading-tight">
        {titleAr}
      </h2>
      <div className="flex items-center justify-center gap-4">
        <div className="h-px w-8 bg-brand-gold/30" />
        <p className="text-lg md:text-xl font-playfair italic text-brand-gold tracking-wide uppercase">
          {titleEn}
        </p>
        <div className="h-px w-8 bg-brand-gold/30" />
      </div>
      {description && (
        <p className="max-w-2xl mx-auto text-brand-navy/60 font-tajawal text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};

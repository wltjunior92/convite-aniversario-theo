
import React from 'react';

import crivoraLogo from '../assets/logo-crivora.png';

export const BrandingFooter: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 mt-8 space-y-4">
      <p className="text-gray-400 text-[10px] uppercase tracking-widest font-light">
        Desenvolvido por
      </p>
      <div className="flex items-center space-x-2 w-40">
        {/* Placeholder for Crivora Logo - Using an SVG placeholder for best visual */}
        <div className="flex flex-col items-center gap-1">
          <img src={crivoraLogo} alt="Crivora Logo" />
        </div>
      </div>
      <p className="text-gray-400 text-[9px] text-center max-w-[200px]">
        Criando experiências digitais inesquecíveis para momentos especiais.
      </p>
    </div>
  );
};

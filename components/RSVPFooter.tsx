
import React from 'react';

interface RSVPFooterProps {
  phoneNumber: string;
  childName: string;
}

export const RSVPFooter: React.FC<RSVPFooterProps> = ({ phoneNumber, childName }) => {
  const confirmMsg = encodeURIComponent(`Olá! Gostaria de confirmar minha presença na festa do ${childName}! 🥳`);
  const declineMsg = encodeURIComponent(`Olá! Infelizmente não poderei comparecer à festa do ${childName}, mas agradeço muito o convite! ❤️`);

  const confirmUrl = `https://wa.me/${phoneNumber}?text=${confirmMsg}`;
  const declineUrl = `https://wa.me/${phoneNumber}?text=${declineMsg}`;

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-gray-100 p-4 pb-6 flex flex-col gap-3 max-w-lg mx-auto z-50">
      <a 
        href={confirmUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full bg-[#8d6e63] hover:bg-[#5d4037] text-white py-4 rounded-full font-semibold text-center transition-all transform active:scale-95 shadow-md uppercase tracking-wider text-sm"
      >
        Confirmar Presença
      </a>
      <a 
        href={declineUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full bg-white border-2 border-[#d3bcae] text-[#8d6e63] hover:bg-gray-50 py-3 rounded-full font-semibold text-center transition-all transform active:scale-95 uppercase tracking-wider text-xs"
      >
        Não poderei ir
      </a>
    </footer>
  );
};

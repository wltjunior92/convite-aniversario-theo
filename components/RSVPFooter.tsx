
import React from 'react';

interface RSVPFooterProps {
  phoneNumber: string;
}

export const RSVPFooter: React.FC<RSVPFooterProps> = ({ phoneNumber }) => {
  const confirmMsg = encodeURIComponent(`Olá! Gostaria de confirmar minha presença no seu aniversário! 🥳`);
  const declineMsg = encodeURIComponent(`Olá! Infelizmente não poderei comparecer, mas agradeço muito o convite! ❤️`);

  const confirmUrl = `https://wa.me/${phoneNumber}?text=${confirmMsg}`;
  const declineUrl = `https://wa.me/${phoneNumber}?text=${declineMsg}`;

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-gray-100 p-4 pb-6 flex flex-col gap-3 max-w-lg mx-auto z-50">
      <div className="flex-1 flex gap-3">
        <a 
          href={confirmUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-[#b5211c] hover:bg-[#a21712] text-white py-3 rounded-full text-center transition-all transform active:scale-95 shadow-md uppercase tracking-wider text-xs"
        >
          Confirmar Presença
        </a>
        <a 
          href={declineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-white border-2 border-[#b5211c] text-[#a21712] hover:bg-gray-50 py-3 rounded-full text-center transition-all transform active:scale-95 uppercase tracking-wider text-xs"
        >
          Não poderei ir
        </a>
      </div>
      <button
        onClick={() => {
          window.open(`https://maps.app.goo.gl/2odAeosNcUDTrWXq7`, '_blank');
        }}
        className="mt-4 inline-flex items-center justify-center gap-2 px-6 py-2 bg-[#b5211c] hover:bg-[#b5211c] text-[#e4d1cc] font-semibold rounded-full transition-colors duration-200"
      >
        Localização
      </button>
    </footer>
  );
};

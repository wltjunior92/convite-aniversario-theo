
import React, { useState, useRef } from 'react';

import bond from '../assets/bond.png';
import cherry from '../assets/cherry.png';
import bj1 from '../assets/bj1.png';
import bj2 from '../assets/bj2.png';
import bj3 from '../assets/bj3.png';
import cherryGlass from '../assets/cherry-glass.png'


export const InvitationCard: React.FC = () => {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div className="relative p-6 flex flex-col h-[900px] items-center overflow-y-hidden overflow-x-hidden">
      <img className="absolute -left-[20px] top-0 w-48" src={bond} alt="Bond" />
      <img className="absolute -right-[10px] -top-[70px] w-36 rotate-[35deg]" src={bj1} alt="BJ1" />
      <img className="absolute right-[5px] top-[100px] w-28 -rotate-[0deg]" src={cherry} alt="Cherry" />
      <img className="absolute -right-[10px] top-[50px] w-24 -rotate-[20deg]" src={bj2} alt="BJ2" />

      <img className="absolute -left-[60px] top-[200px] w-44 -rotate-[0]" src={cherryGlass} alt="Cherry Glass" />
      <img className="absolute -left-[30px] top-[265px] w-24 -rotate-[0]" src={cherry} alt="Cherry" />
      
      <img className="absolute -left-[40px] top-[650px] w-32 -rotate-[5]" src={bj3} alt="BJ3" />

      <img className="absolute right-[120px] top-[680px] w-36 -rotate-[0]" src={cherryGlass} alt="Cherry Glass" />
      <img className="absolute right-[80px] top-[770px] w-20 rotate-[0]" src={bj2} alt="BJ2" />
      <img className="absolute right-[150px] top-[730px] w-20 -rotate-[0]" src={cherry} alt="Cherry" />
      <img className="absolute -right-[20px] top-[680px] w-32 rotate-[45deg]" src={bond} alt="Bond" />

      {/* Invitation Details */}
      <div className="absolute left-[80px] min-w-[70vw] top-[200px] text-left space-y-6 mt-6 px-4">
        <div className="relative">
          <h3 className="absolute top-[2px] left-[2px] text-4xl sm:text-5xl font-styled text-[#7e2d1f5d]">
            HAPPY
          </h3>
          <h3 className="absolute top-[42px] left-[2px] text-4xl sm:text-5xl font-styled text-[#7e2d1f5d]">
            BIRTHDAY
          </h3>
          <h3 className="text-4xl sm:text-5xl font-styled text-[#b91a14]">
            HAPPY
          </h3>
          <h3 className="text-4xl sm:text-5xl font-styled text-[#b91a14]">
            BIRTHDAY
          </h3>
          <h3 className="absolute -right-[10px] -top-[45px] text-[6rem] font-cursive text-[#b91a14]">
            30
          </h3>
        </div>
        <div className="absolute -left-[5px] space-y-2">
          <p className="text-[#d7332d] uppercase tracking-widest text-sm">
            Alerta: estou fazendo 30 anos!
          </p>
          <p className="text-[#d7332d] uppercase tracking-widest text-xs">
            E decidi comemorar do jeito certo:
          </p>
          <p className="text-[#d7332d] uppercase tracking-widest text-xs">
            com gente boa, conversa boa e muita alegria.
            Você está oficialmente convidado(a) para essa festa!
          </p>
          <p className="text-[#d7332d] uppercase tracking-widest text-xs">
            Vem celebrar comigo esse momento especial!!
          </p>
          
          <p className="text-[#d7332d] uppercase tracking-widest font-medium text-md pt-4">
            sab - 07/02/2026 às 12:30
          </p>
          <p className="text-[#b5211c] uppercase tracking-widest text-xs">
            Condomínio residencial all
          </p>
          <p className="text-[#b5211c] uppercase tracking-widest text-xs">
            (Salão de festas BLOCO A)
          </p>
          <div className="relative">
            <h3 className="absolute top-[1px] left-[1px] text-[#7e2d1f5d] font-cursive font-medium tracking-widest text-5xl pt-4">
              Maria Morais
            </h3>
            <h3 className="absolute top-0 left-0 text-[#b5211c] font-cursive font-medium tracking-widest text-5xl pt-4">
              Maria Morais
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};


import React, { useState, useRef } from 'react';

import theoText from '../assets/theo.jpg';
import sevenYearsText from '../assets/7-anos.jpg';
import cowboyImage from '../assets/cowboy.jpg';
import cowboyVideo from '../assets/cowboy-loop.mp4';

export const InvitationCard: React.FC = () => {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div className="relative p-6 flex flex-col items-center overflow-hidden">
      {/* Name and Age Header */}
      <div className="w-full text-center space-y-2 mt-8 mb-4 min-h-80">
        {/* Replace these placeholder images with the actual PNGs provided */}
        <div className="flex justify-center mb-4 h-40">
           <img src={theoText} alt="Theo" />
        </div>
        <div className="flex justify-center h-20">
           <img src={sevenYearsText} alt="7 anos" />
        </div>
      </div>

      {/* Main Visual: Video with Image Fallback */}
      <div className="relative w-full aspect-square max-w-[400px] my-4 flex items-center justify-center">
        <div className="absolute inset-0 watercolor-bg pointer-events-none z-10" />
        
        {/* Fallback Image: Visible while video hasn't loaded */}
        {!isVideoLoaded && (
          <img 
            src={cowboyImage}
            alt="Cowboy do Theo" 
            className="w-full h-full object-contain rounded-2xl"
          />
        )}

        <video
          ref={videoRef}
          src={cowboyVideo}
          className={`w-full h-full object-contain transition-opacity duration-1000 ${isVideoLoaded ? 'opacity-100' : 'opacity-0'}`}
          autoPlay
          loop
          muted
          playsInline
          onLoadedData={() => setIsVideoLoaded(true)}
        />
      </div>

      {/* Invitation Details */}
      <div className="text-center space-y-6 mt-6 px-4">
        <p className="text-[#a07a5f] uppercase tracking-widest text-sm font-medium">
          esperamos você no
        </p>
        
        <h3 className="text-4xl sm:text-5xl font-serif text-[#5d4037] font-bold">
          Happy Park
        </h3>

        <div className="flex flex-col items-center justify-center space-y-2 py-4 border-y border-[#d3bcae]/30">
          <div className="flex items-center space-x-3 text-[#795548] font-bold text-xl sm:text-2xl uppercase tracking-tighter">
            <span>Sexta-feira</span>
            <span className="text-[#d3bcae]">|</span>
            <span>23/01</span>
            <span className="text-[#d3bcae]">|</span>
            <span>19:00</span>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-[#8d6e63] text-lg">Local da diversão:</p>
          <p className="text-[#5d4037] font-medium text-base">Salão de festas - QND 32, lote 02 - Taguatinga Norte</p>
          
          <button
            onClick={() => {
              const encodedAddress = encodeURIComponent('Salão de festas - QND 32, lote 02 - Taguatinga Norte');
              window.open(`https://www.google.com/maps/search/${encodedAddress}`, '_blank');
            }}
            className="mt-4 inline-flex items-center gap-2 px-6 py-2 bg-[#d3bcae] hover:bg-[#c5a897] text-[#5d4037] font-semibold rounded-full transition-colors duration-200"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5z"/>
            </svg>
            Ver no Mapa
          </button>
        </div>
      </div>
    </div>
  );
};

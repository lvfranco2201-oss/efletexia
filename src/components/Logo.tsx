import React from 'react';
import Image from 'next/image';

interface LogoProps {
  collapsed?: boolean;
  className?: string;
}

export default function Logo({ collapsed = false, className = '' }: LogoProps) {
  return (
    <div className={`relative group mx-auto flex justify-center w-full max-w-[200px] ${className}`}>
      {/* Resplandor trasero sutil animado (profundidad 3D) */}
      <div className="absolute -inset-2 rounded-[20px] bg-gradient-to-r from-efletex-orange/10 via-efletex-orange/20 to-efletex-orange/10 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-700" />
      
      {/* Contenedor principal estilo 3D elevado sin borde visible */}
      <div 
        className="relative flex items-center justify-center w-full px-5 py-3 rounded-[20px] bg-gradient-to-b from-[#1E2958] to-[#10193F] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.6),inset_0_2px_4px_rgba(255,255,255,0.15),inset_0_-4px_8px_rgba(0,0,0,0.4)] transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.02]"
      >
        {/* Reflejo superior para realzar el 3D */}
        <div className="absolute top-0 inset-x-3 h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-t-[20px]" />
        
        <Image 
          src="/logo.svg" 
          alt="Efletexia" 
          width={collapsed ? 90 : 130} 
          height={collapsed ? 26 : 36} 
          priority 
          className="object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)]" 
        />
        
        {/* Detalle naranja lateral sutil 3D */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-[50%] bg-gradient-to-b from-efletex-orange-hover to-efletex-orange rounded-r-full shadow-[2px_0_10px_rgba(249,115,22,0.6)]" />
      </div>
    </div>
  );
}

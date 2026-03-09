'use client';

import React, { useEffect, useState } from 'react';

export default function ThankYouVIP() {
  const [countdown, setCountdown] = useState(3);

  // Enlace WhatsApp VIP (Mensaje específico para clientes de $4,000)
  const whatsappUrl = "https://wa.me/19452417377?text=Hola,%20estoy%20en%20VIP%20TOEFL%2020H%20y%20estoy%20listo%20para%20comenzar.%20Si%20tengo%20alguna%20duda,%20te%20contactare%20aqui.";

  useEffect(() => {
    // Cuenta regresiva visual
    const interval = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    // Redirección automática a los 3 segundos (NUEVA PESTAÑA)
    const redirectTimer = setTimeout(() => {
      const newWindow = window.open(whatsappUrl, '_blank');
      
      // Manejo de bloqueo de popups (común en móviles)
      if (!newWindow || newWindow.closed || typeof newWindow.closed == 'undefined') {
          console.log("Pop-up bloqueado, el usuario usará el enlace manual.");
      }
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(redirectTimer);
    };
  }, []);

  return (
    // TEMA VIP: Fondo Navy Oscuro (#00172D) y Acentos Dorados (#D4AF37)
    <div className="min-h-screen bg-[#00172D] font-sans text-white selection:bg-[#D4AF37] selection:text-[#00172D]">
      
      <nav className="w-full py-8 px-6 md:px-12 flex justify-center border-b border-white/5">
        <div className="font-extrabold text-2xl tracking-widest uppercase text-white" style={{ fontFamily: 'Manrope, sans-serif' }}>
          AJ ENGLISH <span style={{ color: '#D4AF37' }}>VIP</span>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        
        {/* ICONO DORADO */}
        <div className="mb-10 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-[#D4AF37] blur-[30px] opacity-20 rounded-full animate-pulse"></div>
            <div className="relative w-24 h-24 rounded-full border-2 border-[#D4AF37] flex items-center justify-center bg-[#00172D]">
              <svg className="w-10 h-10 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <h1 className="font-extrabold text-4xl md:text-5xl text-white mb-6 leading-tight" style={{ fontFamily: 'Manrope, sans-serif' }}>
          Bienvenido al Círculo Ejecutivo.
        </h1>

        <p className="text-lg text-gray-400 mb-10 max-w-xl mx-auto font-light">
          Tu pago ha sido procesado exitosamente. Te estamos conectando con Concierge para tu onboarding prioritario.
        </p>

        {/* INDICADOR DE REDIRECCIÓN VIP */}
        <div className="bg-[#05111a] border border-[#D4AF37]/30 rounded-xl p-8 max-w-lg mx-auto shadow-2xl relative overflow-hidden">
             {/* Acento dorado animado */}
             <div className="absolute top-0 left-0 h-1 bg-[#D4AF37] transition-all duration-1000 ease-linear" style={{ width: `${((3 - countdown) / 3) * 100}%` }}></div>
             
             <h3 className="text-[#D4AF37] text-xl font-bold mb-2">Conectando con AJ...</h3>
             <p className="text-gray-400 text-sm mb-4">Abriendo WhatsApp en nueva pestaña ({countdown}s)...</p>
             
             <div className="flex justify-center">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#D4AF37]"></div>
             </div>
        </div>

        {/* BOTÓN MANUAL DE RESPALDO (NUEVA PESTAÑA) */}
        <div className="mt-8">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-white underline text-sm transition-colors cursor-pointer"
            >
              ¿No se abrió automáticamente? Haz clic aquí para ir a WhatsApp.
            </a>
        </div>

      </div>
    </div>
  );
}
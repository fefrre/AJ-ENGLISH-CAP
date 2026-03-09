'use client';

import React, { useEffect, useState } from 'react';

export default function ThankYouStandard() {
  const [countdown, setCountdown] = useState(3);
  
  // Enlace WhatsApp Standard
  const whatsappUrl = "https://wa.me/19452417377?text=Hola,%20ya%20pague%20por%20el%20curso%20TOEFL%2010H%20y%20estoy%20listo%20para%20comenzar.%20Si%20tengo%20alguna%20duda,%20te%20contactare%20aqui.";

  useEffect(() => {
    // Cuenta regresiva visual
    const interval = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    // INTENTO DE APERTURA EN NUEVA PESTAÑA AUTOMÁTICA
    const redirectTimer = setTimeout(() => {
      // Usamos window.open con '_blank' para nueva pestaña
      const newWindow = window.open(whatsappUrl, '_blank');
      
      // Si el navegador bloquea el popup (común en móviles), no pasa nada,
      // el usuario tiene el botón manual abajo.
      if (!newWindow || newWindow.closed || typeof newWindow.closed == 'undefined') {
          console.log("Pop-up bloqueado, el usuario deberá hacer clic manual.");
      }
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(redirectTimer);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-[#be133e] selection:text-white">
      
      <nav className="w-full py-6 px-6 md:px-12 flex justify-center border-b border-gray-100">
        <div className="font-extrabold text-2xl tracking-tight" style={{ fontFamily: 'Manrope, sans-serif', color: '#00247d' }}>
          AJ ENGLISH <span style={{ color: '#be133e' }}>CAP</span>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24 text-center">
        
        {/* ICONO DE ÉXITO */}
        <div className="mb-8 flex justify-center">
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center animate-bounce">
            <svg className="w-12 h-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        {/* HEADLINE */}
        <h1 className="font-extrabold text-4xl md:text-5xl mb-4 leading-tight" style={{ fontFamily: 'Manrope, sans-serif', color: '#00247d' }}>
          ¡Pago Confirmado!
        </h1>

        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Estamos preparando tu acceso al plan de 10 Horas.
        </p>

        {/* BARRA DE CARGA / REDIRECCIÓN */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 max-w-md mx-auto mb-10">
            <p className="text-[#00247d] font-bold mb-2 animate-pulse">
              Abriendo WhatsApp en {countdown}...
            </p>
            <div className="w-full bg-blue-200 rounded-full h-2.5 dark:bg-gray-700">
              <div 
                className="bg-[#00247d] h-2.5 rounded-full transition-all duration-1000 ease-linear" 
                style={{ width: `${((3 - countdown) / 3) * 100}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Si no se abre automáticamente, usa el botón de abajo.</p>
        </div>

        {/* BOTÓN MANUAL (Con target="_blank" para nueva pestaña) */}
        <div>
          <a 
            href={whatsappUrl}
            target="_blank"             // <--- ESTO ABRE NUEVA PESTAÑA
            rel="noopener noreferrer"   // <--- SEGURIDAD REQUERIDA
            className="inline-block px-8 py-4 rounded-full text-white font-bold text-lg shadow-lg hover:shadow-xl transition-transform transform hover:scale-105"
            style={{ fontFamily: 'Manrope, sans-serif', backgroundImage: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)' }}
          >
            Ir a WhatsApp Ahora ➞
          </a>
        </div>

      </div>
    </div>
  );
}
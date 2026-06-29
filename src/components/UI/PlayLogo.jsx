import React from 'react';

/**
 * Componente PlayLogo (SVG Vectorial)
 * Representa el isotipo de la agencia: un botón de Play triangular morado
 * que encierra una línea sinuosa/ondulada color cian/turquesa.
 */
export default function PlayLogo({ width = 48, height = 48, className = '' }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      style={{ overflow: 'visible' }}
    >
      {/* Triángulo Morado de Play con esquinas redondeadas */}
      <path
        d="M 28 15 
           L 78 44 
           C 84 47.5, 84 52.5, 78 56 
           L 28 85 
           C 22 88.5, 18 86, 18 79 
           L 18 21 
           C 18 14, 22 11.5, 28 15 Z"
        fill="var(--color-purple-logo, #6c22d6)"
        filter="drop-shadow(0px 4px 10px rgba(108, 34, 214, 0.4))"
      />

      {/* Línea Sinuosa Cian/Turquesa en el Interior */}
      <path
        d="M 42 75 
           C 42 75, 42 66, 42 66
           C 42 62, 34 60, 34 54
           C 34 46, 56 46, 56 36
           C 56 26, 40 24, 40 32
           C 40 38, 50 38, 50 44
           C 50 48, 46 50, 44 50"
        stroke="var(--color-cyan, #00f0ff)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        filter="drop-shadow(0px 0px 5px rgba(0, 240, 255, 0.8))"
      />

      {/* Punto inicial de la línea sinuosa */}
      <circle cx="42" cy="75" r="3.5" fill="var(--color-cyan, #00f0ff)" />
    </svg>
  );
}

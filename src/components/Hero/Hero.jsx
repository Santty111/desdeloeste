import React from 'react';
import GrainOverlay from '../UI/GrainOverlay';
import styles from './Hero.module.css';

/**
 * Componente Hero (Split-Screen)
 * El núcleo visual de la web. Combina:
 * - Lado Izquierdo: Arte digital, degradados profundos, formas orgánicas fluidas y tipografía editorial Serif.
 * - Lado Derecho: Fotografía análoga de cielo con grano de película, siluetas de cables eléctricos y tipografía pixel.
 * - Centro: Botón de PLAY con efecto glassmorphism para interactividad.
 */
export default function Hero({ onPlayClick }) {
  return (
    <section id="inicio" className={styles.hero} aria-label="Introducción Visual">
      {/* Contenedor Split Screen */}
      <div className={styles.splitWrapper}>

        {/* LADO IZQUIERDO: Vanguardia Digital */}
        <div className={styles.leftPanel}>

          {/* Título Principal Editorial */}
          <div className={styles.editorialTitleContainer}>
            <h1 className={styles.serifTitle}>
              DESDE EL <br />
              OESTE
            </h1>
            <p className={styles.subtextLeft}>
              AGENCIA MULTIMEDIA • EST. 2026
            </p>
          </div>
        </div>

        {/* LADO DERECHO: Nostalgia Análoga */}
        <div className={styles.rightPanel}>
          {/* Fondo de cielo azul con nubes (gradiente cinemático) */}
          <div className={styles.skyBackground} />

          {/* Superposición de Grano de Película */}
          <GrainOverlay />

          {/* Cables Eléctricos y Postes (Silueta SVG Cinemática) */}
          <svg
            className={styles.wireOverlay}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Poste de Luz */}
            <path d="M85 30 L85 100 M75 35 L95 35 M78 45 L92 45" stroke="#111111" strokeWidth="1.5" />

            {/* Cables Curvados de Energía */}
            <path d="M0 20 Q 40 45, 85 35" stroke="#1c1c1c" strokeWidth="0.5" />
            <path d="M0 25 Q 42 52, 85 36" stroke="#1c1c1c" strokeWidth="0.4" />
            <path d="M0 32 Q 45 60, 85 45" stroke="#111111" strokeWidth="0.5" />

            <path d="M85 35 Q 92 38, 100 32" stroke="#111111" strokeWidth="0.5" />
            <path d="M85 45 Q 92 48, 100 42" stroke="#111111" strokeWidth="0.5" />

            {/* Pequeños pájaros posados en cables para realismo retro */}
            <circle cx="35" cy="38" r="0.8" fill="#111111" />
            <circle cx="58" cy="46" r="0.8" fill="#111111" />
          </svg>

          {/* Texto Pixel "EL SWITCH" */}
          <div className={styles.pixelTextContainer}>
            <h2 className={`${styles.pixelTitle} glitch-hover`}>
              SWITCH
            </h2>
            <p className={styles.subtextRight}>
              TRANSICIÓN DE FORMATOS
            </p>
          </div>
        </div>

      </div>

      {/* BOTÓN CENTRAL PLAY: Glassmorphism Flotante */}
      <div className={styles.playButtonWrapper}>
        <button
          className={`${styles.playButton} glassmorphism`}
          onClick={onPlayClick}
          aria-label="Reproducir showreel de Desde el Oeste"
        >
          <span className={styles.playText}>PLAY</span>
          <span className={styles.playGlow} />
        </button>
      </div>
    </section>
  );
}

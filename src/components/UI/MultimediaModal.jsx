import React, { useEffect, useRef, useState } from 'react';
import styles from './MultimediaModal.module.css';

/**
 * Componente MultimediaModal
 * Modal accesible de alta fidelidad que se abre al hacer clic en "PLAY".
 * Permite explorar los servicios multimedia (Edición de Video, Fotografía, Producción)
 * a través de pestañas interactivas, con soporte de teclado y accesibilidad (ARIA).
 */
export default function MultimediaModal({ isOpen, onClose, activeTab, setActiveTab }) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  // Manejo de teclado (Cerrar con Escape y atrapar foco)
  useEffect(() => {
    if (!isOpen) return;

    // Bloquear scroll de la página de fondo
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
      // Trampa de foco básica
      if (e.key === 'Tab') {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    // Auto focus en el botón de cerrar al abrir
    if (closeButtonRef.current) {
      closeButtonRef.current.focus();
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={styles.modalOverlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className={`${styles.modalContainer} glassmorphism`}
        onClick={(e) => e.stopPropagation()}
        ref={modalRef}
      >
        {/* Cabecera del Modal */}
        <header className={styles.modalHeader}>
          <h2 id="modal-title" className={styles.modalTitle}>
            DESDE EL OESTE <span className={styles.titleBadge}>MULTIMEDIA</span>
          </h2>
          <button
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Cerrar modal"
            ref={closeButtonRef}
          >
            &times;
          </button>
        </header>

        {/* Menú de Pestañas (Servicios) */}
        <nav className={styles.modalNav} role="tablist" aria-label="Servicios de la Agencia">
          <button
            role="tab"
            aria-selected={activeTab === 'video'}
            aria-controls="panel-video"
            id="tab-video"
            className={`${styles.tabButton} ${activeTab === 'video' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('video')}
          >
            Edición de Video
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'photo'}
            aria-controls="panel-photo"
            id="tab-photo"
            className={`${styles.tabButton} ${activeTab === 'photo' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('photo')}
          >
            Fotografía Análoga
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'audio'}
            aria-controls="panel-audio"
            id="tab-audio"
            className={`${styles.tabButton} ${activeTab === 'audio' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('audio')}
          >
            Producción Multimedia
          </button>
        </nav>

        {/* Contenido del Modal */}
        <main className={styles.modalContent}>
          {/* Panel: Edición de Video */}
          <div
            id="panel-video"
            role="tabpanel"
            aria-labelledby="tab-video"
            hidden={activeTab !== 'video'}
            className={styles.tabPanel}
          >
            <div className={styles.videoPlayerWrapper}>
              <iframe
                className={styles.videoIframe}
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0&mute=1"
                title="Desde el Oeste - Showreel"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className={styles.panelText}>
              <h3>Edición de Video y Montaje Cinematográfico</h3>
              <p>
                Damos vida a tus ideas con un montaje ágil, corrección de color profesional y diseño
                sonoro inmersivo. Especialistas en videoclips, publicidad y documentales independientes.
              </p>
            </div>
          </div>

          {/* Panel: Fotografía Análoga */}
          <div
            id="panel-photo"
            role="tabpanel"
            aria-labelledby="tab-photo"
            hidden={activeTab !== 'photo'}
            className={styles.tabPanel}
          >
            <div className={styles.photoGrid}>
              <div className={`${styles.photoCard} ${styles.retroFrame}`}>
                <div className={styles.photoPlaceholder} style={{ background: 'linear-gradient(135deg, #3a75a2, #8ec3eb)' }}>
                  <span className={styles.photoLabel}>Atardecer Suburbano</span>
                </div>
              </div>
              <div className={`${styles.photoCard} ${styles.retroFrame}`}>
                <div className={styles.photoPlaceholder} style={{ background: 'linear-gradient(135deg, #17072b, #E6003A)' }}>
                  <span className={styles.photoLabel}>Retrato Eléctrico</span>
                </div>
              </div>
              <div className={`${styles.photoCard} ${styles.retroFrame}`}>
                <div className={styles.photoPlaceholder} style={{ background: 'linear-gradient(135deg, #FF5A36, #FFD300)' }}>
                  <span className={styles.photoLabel}>Cableado Urbano</span>
                </div>
              </div>
            </div>
            <div className={styles.panelText}>
              <h3>Fotografía de Autor e Integración de Texturas</h3>
              <p>
                Capturamos la nostalgia y la imperfección de la película analógica de 35mm. Enfoque
                en paisajes urbanos, retratos cinemáticos y grano estético real.
              </p>
            </div>
          </div>

          {/* Panel: Producción Multimedia */}
          <div
            id="panel-audio"
            role="tabpanel"
            aria-labelledby="tab-audio"
            hidden={activeTab !== 'audio'}
            className={styles.tabPanel}
          >
            <div className={styles.multimediaContainer}>
              <div className={styles.audioWaveMock}>
                <span className={styles.waveBar} style={{ height: '30%' }}></span>
                <span className={styles.waveBar} style={{ height: '60%' }}></span>
                <span className={styles.waveBar} style={{ height: '90%' }}></span>
                <span className={styles.waveBar} style={{ height: '40%' }}></span>
                <span className={styles.waveBar} style={{ height: '80%' }}></span>
                <span className={styles.waveBar} style={{ height: '20%' }}></span>
                <span className={styles.waveBar} style={{ height: '70%' }}></span>
                <span className={styles.waveBar} style={{ height: '95%' }}></span>
                <span className={styles.waveBar} style={{ height: '50%' }}></span>
                <span className={styles.waveBar} style={{ height: '85%' }}></span>
              </div>
              <div className={styles.panelText}>
                <h3>Producción Transmedia & Dirección Creativa</h3>
                <p>
                  Creamos universos narrativos que combinan audio espacial, interactividad digital
                  y diseño gráfico de vanguardia. La intersección perfecta entre tecnología y arte.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

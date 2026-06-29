import React, { useState } from 'react';
import './App.css';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Services from './components/Services/Services';
import Footer from './components/Footer/Footer';
import MultimediaModal from './components/UI/MultimediaModal';

/**
 * Componente Principal App
 * Coordina el flujo narrativo y el estado interactivo del sitio.
 * Implementa una transición de interferencia analógica (glitch) al abrir
 * el visualizador de portafolio/servicios de la agencia.
 */
function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState('video');
  const [isGlitchActive, setIsGlitchActive] = useState(false);

  // Activa la transición glitch y luego abre la pestaña del modal correspondiente
  const triggerTransition = (tabName = 'video') => {
    setIsGlitchActive(true);

    // Simula una breve interferencia de canal antes de cargar el contenido
    setTimeout(() => {
      setModalTab(tabName);
      setIsModalOpen(true);
      setIsGlitchActive(false);
    }, 350);
  };

  return (
    <div className="app-container">
      {/* Superposición de Interferencia Glitch en Pantalla Completa */}
      <div
        className={`screen-glitch-overlay ${isGlitchActive ? 'active' : ''}`}
        aria-hidden="true"
      />

      {/* Encabezado Principal sticky */}
      <Header onPlayClick={() => triggerTransition('video')} />

      {/* Contenido Narrativo Principal */}
      <main>
        {/* Héroe Split-Screen (Pantalla Dividida) */}
        <Hero onPlayClick={() => triggerTransition('video')} />

        {/* Sección Informativa y Detallada de Servicios */}
        <Services onServiceClick={(tabId) => triggerTransition(tabId)} />
      </main>

      {/* Pie de Página en Fondo Crema */}
      <Footer />

      {/* Reproductor y Galerías en Modal Inmersivo */}
      <MultimediaModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        activeTab={modalTab}
        setActiveTab={setModalTab}
      />
    </div>
  );
}

export default App;

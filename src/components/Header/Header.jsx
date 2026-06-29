import React, { useEffect, useState } from 'react';
import PlayLogo from '../UI/PlayLogo';
import styles from './Header.module.css';

/**
 * Componente Header
 * Encabezado de la página rediseñado simétricamente:
 * - Lateral Izquierdo: Enlace a Inicio.
 * - Centro: Logotipo de Play y Nombre de la Empresa (animado).
 * - Lateral Derecho: Enlaces a Servicios y Contacto.
 * Sin botones redundantes.
 */
export default function Header({ onPlayClick }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.headerScrolled : ''}`}>
      <div className={styles.container}>
        
        {/* Navegación Lateral Izquierda (Inicio) */}
        <nav className={styles.leftNav} aria-label="Navegación izquierda">
          <ul className={styles.navList}>
            <li className={styles.navItem}>
              <a href="#inicio" className={styles.navLink}>INICIO</a>
            </li>
          </ul>
        </nav>

        {/* Logotipo y Título de Marca Centralizado */}
        <div className={styles.centerBrand}>
          <a href="#inicio" className={styles.logoLink} aria-label="Desde el Oeste - Volver al Inicio">
            <PlayLogo width={28} height={28} className={styles.logo} />
            <span className={styles.logoText}>Desde el Oeste</span>
          </a>
        </div>

        {/* Navegación Lateral Derecha (Servicios y Contacto) */}
        <nav className={styles.rightNav} aria-label="Navegación derecha">
          <ul className={styles.navListRight}>
            <li className={styles.navItem}>
              <a href="#servicios" className={styles.navLink}>SERVICIOS</a>
            </li>
            <li className={styles.navItem}>
              <a href="#contacto" className={styles.navLink}>CONTACTO</a>
            </li>
          </ul>
        </nav>

      </div>
    </header>
  );
}

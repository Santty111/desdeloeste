import React from 'react';
import styles from './Footer.module.css';

/**
 * Componente Footer
 * Pie de página de datos y contacto de la agencia.
 * Presenta un fondo crema suave (#F4EFEA) con tipografía en negro sólido
 * estructurada en columnas alineadas y ordenadas para una lectura clara.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contacto" className={styles.footer} aria-label="Información de la Agencia">
      <div className={styles.container}>

        {/* Fila Principal de Columnas */}
        <div className={styles.grid}>

          {/* Columna 1: Visión de Marca */}
          <div className={styles.column}>
            <h3 className={styles.brandTitle}>DESDE EL OESTE</h3>
            <p className={styles.visionText}>
              Buscamos la belleza en la imperfección analógica y el dinamismo digital.
              Creamos narrativas honestas que conectan a través del montaje cinematográfico,
              la textura y el sonido.
            </p>
          </div>

          {/* Columna 2: Servicios */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Servicios</h4>
            <ul className={styles.linksList}>
              <li><a href="#servicios" className={styles.footerLink}>Edición de Video</a></li>
              <li><a href="#servicios" className={styles.footerLink}>Fotografía Análoga</a></li>
              <li><a href="#servicios" className={styles.footerLink}>Producción Multimedia</a></li>
              <li><a href="#servicios" className={styles.footerLink}>Dirección Creativa</a></li>
            </ul>
          </div>

          {/* Columna 3: Contacto */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Contacto</h4>
            <address className={styles.address}>
              <p>Email: <a href="mailto:hola@desdeeloeste.com" className={styles.footerLink}>hola@desdeeloeste.com</a></p>
              <p>Tel: <a href="tel:+593978777482" className={styles.footerLink}>+593 97 877 7482</a></p>
              <p className={styles.addressText}>Quito, Ecuador</p>
            </address>
          </div>

          {/* Columna 4: Redes Sociales */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Seguinos</h4>
            <ul className={styles.linksList}>
              <li>
                <a href="https://www.instagram.com/desdeeloeste.ec/" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
                  Instagram
                </a>
              </li>
              
            </ul>
          </div>

        </div>

        {/* Fila Inferior de Derechos Reservados */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {currentYear} Desde el Oeste. Todos los derechos reservados.
          </p>
          <div className={styles.bottomLinks}>
            <a href="#inicio" className={styles.bottomLink}>Políticas de Privacidad</a>
            <a href="#inicio" className={styles.bottomLink}>Términos de Servicio</a>
          </div>
        </div>

      </div>
    </footer>
  );
}

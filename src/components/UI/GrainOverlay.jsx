import React from 'react';
import styles from './GrainOverlay.module.css';

/**
 * Componente GrainOverlay
 * Proporciona una textura de grano de película analógica en movimiento.
 * Se utiliza para dar el acabado vintage de fotografía retro de 35mm.
 */
export default function GrainOverlay() {
  return (
    <div className={styles.grainOverlay} aria-hidden="true" />
  );
}

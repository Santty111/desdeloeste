import React from 'react';
import styles from './Services.module.css';

/**
 * Componente Services
 * Muestra las tres especialidades principales de la agencia (Edición de Video, Fotografía, Producción).
 * Cada tarjeta ofrece un botón de acción que abre el modal multimedia en su respectiva pestaña.
 */
export default function Services({ onServiceClick }) {
  const servicesData = [
    {
      id: 'video',
      title: 'Edición de Video',
      subtitle: 'Montaje & Color',
      desc: 'Edición de alta fidelidad, corrección de color cinemática y diseño sonoro envolvente. Transformamos material en bruto en relatos de gran impacto emocional y estético.',
      gradient: 'linear-gradient(135deg, #FF5A36, #E6003A)'
    },
    {
      id: 'photo',
      title: 'Fotografía Análoga',
      subtitle: 'Nostalgia en 35mm',
      desc: 'Captura de momentos e imágenes con la textura orgánica de la película real. Dirección artística con enfoque urbano y cables eléctricos que definen nuestra identidad visual.',
      gradient: 'linear-gradient(135deg, #7db3db, #3a75a2)'
    },
    {
      id: 'audio',
      title: 'Producción Transmedia',
      subtitle: 'Contenido Interactiva',
      desc: 'Conceptualización y creación de narrativas multimedia, incluyendo sonido envolvente, podcasting, arte digital y experiencias web interactivas para audiencias modernas.',
      gradient: 'linear-gradient(135deg, #6c22d6, #00f0ff)'
    }
  ];

  return (
    <section id="servicios" className={styles.services} aria-labelledby="services-heading">
      <div className={styles.container}>
        {/* Encabezado Editorial */}
        <header className={styles.header}>
          <p className={styles.category}>SERVICIOS DE LA AGENCIA</p>
          <h2 id="services-heading" className={styles.title}>
            CREAMOS UNIVERSOS <span className={styles.italicTitle}>NARRATIVOS</span>
          </h2>
          <div className={styles.divider} />
        </header>

        {/* Rejilla de Servicios */}
        <div className={styles.grid}>
          {servicesData.map((service, index) => (
            <article 
              key={service.id} 
              className={styles.card}
              style={{ '--index': index }}
            >
              {/* Contenedor de la Imagen/Fondo de Color Texturizado */}
              <div 
                className={styles.imageWrapper} 
                style={{ background: service.gradient }}
              >
                <div className={styles.cardGrain} />
                <span className={styles.badge}>{service.subtitle}</span>
              </div>

              {/* Contenido Escrito */}
              <div className={styles.content}>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardDesc}>{service.desc}</p>
                
                <button
                  className={`${styles.exploreBtn} glitch-hover`}
                  onClick={() => onServiceClick(service.id)}
                  aria-label={`Explorar portafolio de ${service.title}`}
                >
                  EXPLORAR →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

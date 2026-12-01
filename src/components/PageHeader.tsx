import Image from 'next/image';
import styles from './PageHeader.module.css';

interface PageHeaderProps {
  title: string;
  lead: string;
  image: string;
  imageAlt: string;
  /** Small uppercase label above the title, in the reference's eyebrow style. */
  eyebrow?: string;
  /**
   * Retained for call-site compatibility. Every route now uses the same
   * editorial opening so the site reads as one publication.
   */
  variant?: 'immersion' | 'split';
}

export default function PageHeader({
  title,
  lead,
  image,
  imageAlt,
  eyebrow,
}: PageHeaderProps) {
  return (
    <section className={styles.intro}>
      <div className={`container ${styles.grid}`}>
        <div>
          {eyebrow ? <span className={styles.eyebrow}>{eyebrow}</span> : null}
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.lead}>{lead}</p>
        </div>

        <figure className={styles.media}>
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 45vw"
            className={styles.image}
          />
        </figure>
      </div>
    </section>
  );
}

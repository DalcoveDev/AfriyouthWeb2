import type { Metadata } from 'next';
import Image from 'next/image';
import ProgramDirectory from '@/components/programs/ProgramDirectory';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Programs | AfriYouth Innovation Labs',
  description:
    'Explore AfriYouth’s proposed flagship programs including the Evidence-to-Impact Accelerator, Policy Innovation Challenge, and Employability Academy.',
};

export default function ProgramsPage() {
  return (
    <>
      {/* INTRO */}
      <section className={styles.intro}>
        <div className={`container ${styles.introGrid}`}>
          <div>
            <span className={styles.eyebrow}>Programs</span>
            <h1 className={styles.title}>
              Practical pathways from evidence to sustainable action
            </h1>
            <p className={styles.lead}>
              Every AfriYouth initiative is built around experiential problem-solving —
              replacing passive training with real-world challenges, policy prototyping and
              measurable outcomes.
            </p>
          </div>
          <div className={styles.introMedia}>
            <Image
              src="/images/programs-tech-workshop.jpg"
              alt="Students assembling electronics components at a workshop bench"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 45vw"
              className={styles.coverImage}
            />
          </div>
        </div>
      </section>

      {/* DIRECTORY */}
      <section className={styles.directory}>
        <div className="container">
          <ProgramDirectory />
        </div>
      </section>
    </>
  );
}

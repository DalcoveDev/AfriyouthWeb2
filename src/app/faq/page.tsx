import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import ArrowLink from '@/components/ArrowLink';
import FaqAccordion from './FaqAccordion';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | AfriYouth Innovation Labs',
  description:
    'Answers to common questions about AfriYouth Innovation Labs, its programs, participation pathways, and institutional partnerships.',
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Clarity on Programs, Participation & Partnerships"
        image="/images/faq-laptop-remote.jpg"
        imageAlt="Woman reading on a laptop at a desk at home"
        lead="Quick answers for young innovators, universities, policymakers, and institutional partners exploring how AfriYouth works."
      />

      {/* QUESTIONS */}
      <section className={styles.questions}>
        <div className={`container ${styles.split}`}>
          <div className={styles.intro}>
            <span className={styles.eyebrow}>Common questions</span>
            <h2 className={styles.h2}>What people ask us first</h2>
            <p className={styles.prose}>
              AfriYouth Innovation Labs bridges research, policy, human-centered design,
              entrepreneurship, and strategic foresight. Below are the questions we hear most
              often from prospective participants and partners.
            </p>
          </div>

          <FaqAccordion />
        </div>
      </section>

      {/* CLOSING — ink band, matching the other pages */}
      <section className={styles.closing}>
        <div className={`container ${styles.closingInner}`}>
          <div>
            <h2 className={styles.closingTitle}>Still have a question?</h2>
            <p className={styles.closingText}>
              Reach out to discuss participation, research collaboration, or institutional
              partnerships with the AfriYouth team.
            </p>
          </div>
          <ArrowLink href="/contact" inverse>
            Contact AfriYouth
          </ArrowLink>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from 'next';
import Image from 'next/image';
import ArrowLink from '@/components/ArrowLink';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'What We Do | AfriYouth Innovation Labs',
  description:
    'Six evidence-to-impact capabilities — research, human-centred design, policy, entrepreneurship, foresight and scale — turning community insight into lasting systems change.',
};

type ServiceIconName =
  | 'research'
  | 'design'
  | 'policy'
  | 'entrepreneurship'
  | 'foresight'
  | 'scale';

const SERVICES: Array<{
  icon: ServiceIconName;
  title: string;
  description: string;
}> = [
  {
    icon: 'research',
    title: 'Research & Evidence',
    description:
      'Empirical diagnostics, socio-economic surveys and political-economy insight that establish what is actually happening on the ground.',
  },
  {
    icon: 'design',
    title: 'Human-Centred Design',
    description:
      'Participatory discovery and prototyping alongside the communities and institutions that will live with the solution.',
  },
  {
    icon: 'policy',
    title: 'Policy & Governance',
    description:
      'Regulatory analysis, governance diagnostics and reform proposals that translate field evidence into public decisions.',
  },
  {
    icon: 'entrepreneurship',
    title: 'Entrepreneurship',
    description:
      'Business-model architecture, market validation and investor readiness so promising interventions outlast grant cycles.',
  },
  {
    icon: 'foresight',
    title: 'Strategic Foresight',
    description:
      'Horizon scanning, PESTLE/STEEPV systems analysis and 2030–2050 scenario planning to stress-test today\u2019s choices.',
  },
  {
    icon: 'scale',
    title: 'Scale & Impact',
    description:
      'Measurement, learning and replication pathways that carry what works to regional and continental scale.',
  },
];

const PROJECTS = [
  {
    title: 'Policy Innovation Challenge',
    text: 'Young analysts diagnose a real policy bottleneck with empirical evidence and pitch a working prototype to institutions at Policy Innovation Demo Day.',
    image: '/images/partnerships-meeting.jpg',
    alt: 'Policy analysts presenting findings around a meeting table',
  },
  {
    title: 'Evidence-to-Impact Accelerator',
    text: 'One 10-stage continuum carrying community insight through research, design, policy, finance and scale — so strong ideas never stall at the pilot stage.',
    image: '/images/home-brief-evidence.jpg',
    alt: 'Two colleagues reviewing a research brief on a laptop',
  },
  {
    title: 'Employability Bootcamp',
    text: 'A 10-step career simulation — from ATS-ready applications and psychometric testing to case studies and salary negotiation — built for graduates entering work.',
    image: '/images/home-campus-students.jpg',
    alt: 'Graduates walking together across a university campus',
  },
];

const EVENTS = [
  { day: '28', month: 'MAY', title: 'Policy Innovation Demo Day' },
  { day: '15', month: 'JUN', title: 'Employability Bootcamp' },
];

function ServiceIcon({ name }: { name: ServiceIconName }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none' as const,
    stroke: 'currentColor',
    strokeWidth: 1.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (name) {
    case 'research':
      return (
        <svg {...common} aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4.5 4.5M11 8.5v5M8.5 11h5" />
        </svg>
      );
    case 'design':
      return (
        <svg {...common} aria-hidden="true">
          <path d="m4 5 5 5 3-3 7 7 4-4" />
          <path d="m3 7 18 14" strokeDasharray="2 2" />
        </svg>
      );
    case 'policy':
      return (
        <svg {...common} aria-hidden="true">
          <path d="M2.8 9.4 12 4l9.2 5.4" />
          <path d="M4.7 9.9v7.4M9.4 9.9v7.4M14.6 9.9v7.4M19.3 9.9v7.4" />
          <path d="M2.6 17.6h18.8M3.6 20.6h16.8" />
        </svg>
      );
    case 'entrepreneurship':
      return (
        <svg {...common} aria-hidden="true">
          <circle cx="12" cy="7" r="3" />
          <path d="M4 22c0-4 4-6 8-6s8 2 8 6" />
          <path d="M9 10v5M15 10v5" />
        </svg>
      );
    case 'foresight':
      return (
        <svg {...common} aria-hidden="true">
          <path d="M3 7l9 3 9-3-9-3-9 3z" />
          <path d="M3 12l9 3 9-3-9-3-9 3z" />
          <path d="M12 2v20" />
        </svg>
      );
    case 'scale':
      return (
        <svg {...common} aria-hidden="true">
          <path d="M3 12h4l3 5 4-10 3 5 3-5h4" />
        </svg>
      );
  }
}

export default function WhatWeDoPage() {
  return (
    <>
      {/* 1. INTRO */}
      <section className={styles.intro}>
        <div className={`container ${styles.introGrid}`}>
          <div>
            <span className={styles.eyebrow}>What we do</span>
            <h1 className={styles.title}>We are working across the continent</h1>
            <p className={styles.lead}>
              Five specialised labs and one continuum: we identify promising ideas with young
              people, generate the evidence behind them, and carry the strongest through design,
              policy, finance and scale.
            </p>
          </div>
          <div className={styles.introMedia}>
            <Image
              src="/images/home-agriculture-greenhouse.jpg"
              alt="A grower holding a melon inside a greenhouse of climbing crops"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 45vw"
              className={styles.coverImage}
            />
          </div>
        </div>
      </section>

      {/* 2. CAPABILITIES — cream band */}
      <section className={styles.tint}>
        <div className="container">
          <h2 className={styles.sectionTitle}>
            What we do for Africa&rsquo;s young innovators
          </h2>
          <ul className={styles.serviceGrid}>
            {SERVICES.map((service) => (
              <li key={service.icon} className={styles.serviceItem}>
                <span className={styles.serviceIcon} aria-hidden="true">
                  <ServiceIcon name={service.icon} />
                </span>
                <div>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceText}>{service.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. PROJECTS */}
      <section className={styles.projects}>
        <div className="container">
          <header className={styles.projectsHead}>
            <span className={styles.eyebrow}>Projects we have done</span>
            <h2 className={styles.sectionTitle}>
              We are creating a place where ideas can thrive
            </h2>
          </header>
          <div className={styles.projectCards}>
            {PROJECTS.map((project) => (
              <article key={project.title} className={styles.projectCard}>
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 33vw"
                  className={styles.projectImage}
                />
                <div className={styles.projectOverlay} aria-hidden="true" />
                <div className={styles.projectBody}>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectText}>{project.text}</p>
                  <ArrowLink href="/our-work" inverse>
                    Learn more
                  </ArrowLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA */}
      <section className={styles.cta}>
        <Image
          src="/images/home-futures-vr.jpg"
          alt=""
          fill
          sizes="100vw"
          className={styles.ctaImage}
        />
        <div className={styles.ctaScrim} aria-hidden="true" />
        <div className={`container ${styles.ctaContent}`}>
          <h2 className={styles.ctaTitle}>
            Five capabilities, one Evidence-to-Impact continuum
          </h2>
          <div className={styles.ctaActions}>
            <ArrowLink href="/partnerships" inverse className={styles.ctaPrimary}>
              Partner with us
            </ArrowLink>
            <ArrowLink href="/approach" inverse className={styles.ctaGhost}>
              See the ten stages
            </ArrowLink>
          </div>
        </div>
      </section>

      {/* 5. EVENTS */}
      <section className={styles.events}>
        <div className={`container ${styles.eventsInner}`}>
          <div className={styles.eventsHead}>
            <h2 className={styles.eventsTitle}>Our Events</h2>
            <span className={styles.eventsRule} aria-hidden="true" />
          </div>
          <div className={styles.eventCards}>
            {EVENTS.map((event) => (
              <article key={event.title} className={styles.eventCard}>
                <div className={styles.eventDate}>
                  <span className={styles.eventDay}>{event.day}</span>
                  <span className={styles.eventMonth}>{event.month}</span>
                </div>
                <div className={styles.eventCopy}>
                  <span className={styles.eventKicker}>Next events</span>
                  <h3 className={styles.eventLabel}>{event.title}</h3>
                  <span className={styles.eventArrow} aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import Image from 'next/image';
import CountUpStat from '@/components/home/CountUpStat';
import ArrowLink from '@/components/ArrowLink';
import SocialLinks from '@/components/SocialLinks';
import { ACCELERATOR_STAGES } from '@/data/homepage';
import styles from './page.module.css';

const PROJECT_IMAGES = [
  '/images/home-design-workshop.jpg',
  '/images/home-engineering-lab.jpg',
  '/images/programs-tech-workshop.jpg',
];

const PROJECT_CARDS = ACCELERATOR_STAGES.slice(0, 3).map((stage, index) => ({
  ...stage,
  image: PROJECT_IMAGES[index],
}));

const PORTFOLIO_DIVISIONS = [
  {
    name: 'Research & Evidence',
    products: 'Evidence Reports, Surveys, Impact Studies',
    color: '#1d4ed8',
  },
  {
    name: 'Policy & Governance',
    products: 'Policy Lab, Policy Papers, Policy Innovation Challenges',
    color: '#9aa0ff',
  },
  {
    name: 'Innovation & Entrepreneurship',
    products: 'Innovation Accelerator, HCD Lab',
    color: '#6d6880',
  },
  {
    name: 'Foresight & Futures',
    products: 'Africa 2030/2050 Scenarios, Futures Studies',
    color: '#fbbf24',
  },
  {
    name: 'Leadership & Capacity Building',
    products: 'Employability Skills Lab, Professional Skills Academy',
    color: '#f472b6',
  },
];

const PORTFOLIO_RING = (() => {
  const step = 100 / PORTFOLIO_DIVISIONS.length;
  const stops = PORTFOLIO_DIVISIONS.map(
    (division, index) =>
      `${division.color} ${index * step}% ${(index + 1) * step}%`,
  );
  return `conic-gradient(${stops.join(', ')})`;
})();

const SERVICES = [
  {
    title: 'Community research',
    text: 'Field evidence gathered with young people, not about them.',
  },
  {
    title: 'Human-centred design',
    text: 'Solutions shaped around lived realities and tested early.',
  },
  {
    title: 'Policy & governance',
    text: 'Briefs and business cases institutions can act on.',
  },
  {
    title: 'Enterprise & finance',
    text: 'Validated ventures connected to funders and partners.',
  },
];

const EVENTS = [
  { day: '28', month: 'MAY', title: 'Policy Innovation Demo Day' },
  { day: '15', month: 'JUN', title: 'Employability Bootcamp' },
];

export default function HomePage() {
  return (
    <>
      {/* 1. HERO */}
      <section className={styles.hero}>
        <div className={styles.heroFrame}>
          <Image
            src="/images/field-engineers-greenhouse.jpg"
            alt="Three young engineers in hard hats reviewing plans on a tablet inside a greenhouse"
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
          />
          <div className={styles.heroScrim} aria-hidden="true" />
          <div className={styles.heroBody}>
            <div className={`container ${styles.heroContent}`}>
              <h1 className={styles.heroTitle}>
                Fueling innovators for sustainable development.
              </h1>
              <p className={styles.heroLead}>
                An African research, human-centred design and policy lab working with young
                people to turn community evidence into lasting systems change.
              </p>
              <div className={styles.heroBtns}>
                <ArrowLink href="/our-work" inverse className={styles.heroPrimary}>
                  What we do
                </ArrowLink>
                <ArrowLink href="/programs" inverse className={styles.heroGhost}>
                  Play video
                </ArrowLink>
              </div>
            </div>
          </div>
        </div>

        <div className={`container ${styles.heroStats}`}>
          <div className={styles.heroStat}>
            <CountUpStat value="10" className={styles.statValue} />
            <span className={styles.statLabel}>
              Stages, from community discovery to continental scale
            </span>
          </div>
          <div className={styles.heroStat}>
            <CountUpStat value="05" className={styles.statValue} />
            <span className={styles.statLabel}>Integrated labs working as one continuum</span>
          </div>
        </div>
      </section>

      {/* 2. ABOUT */}
      <section className={styles.about}>
        <div className={`container ${styles.aboutGrid}`}>
          <div className={styles.aboutCopy}>
            <span className={styles.eyebrow}>Know about us</span>
            <h2 className={styles.h2}>We provide a place for young innovators to grow</h2>
            <p className={styles.prose}>
              We are an African research, human-centred design and policy organisation turning
              community-driven ideas into practical, evidence-based solutions.
            </p>
            <p className={styles.prose}>
              Our mission is to empower Africa&rsquo;s youth to generate evidence, shape policy
              and build innovative solutions to the continent&rsquo;s most pressing
              socio-economic challenges.
            </p>
            <ArrowLink href="/about">Learn more</ArrowLink>
          </div>
          <div className={styles.aboutMedia}>
            <Image
              src="/images/about-team-collaboration.jpg"
              alt="Young people collaborating around a table"
              fill
              sizes="(max-width: 900px) 100vw, 45vw"
              className={styles.coverImage}
            />
            <span className={styles.playButton} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 6.5v11l9-5.5-9-5.5z" />
              </svg>
            </span>
          </div>
        </div>
      </section>

      {/* 3. SERVICES */}
      <section className={styles.tint}>
        <div className={`container ${styles.servicesGrid}`}>
          <div className={styles.servicesCopy}>
            <span className={styles.eyebrow}>What we do</span>
            <h2 className={styles.h2}>Some services we provide for our innovators</h2>
            <p className={styles.prose}>
              Five evidence-to-impact capabilities, turning community insight into policy,
              enterprise and lasting systems change.
            </p>
            <ul className={styles.serviceList}>
              {SERVICES.map((service) => (
                <li key={service.title} className={styles.serviceItem}>
                  <span className={styles.serviceDot} aria-hidden="true" />
                  <div>
                    <h3 className={styles.serviceTitle}>{service.title}</h3>
                    <p className={styles.serviceText}>{service.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <ArrowLink href="/approach">Explore our approach</ArrowLink>
          </div>
          <div className={styles.servicesMedia}>
            <Image
              src="/images/home-agriculture-greenhouse.jpg"
              alt="Young researcher inspecting seedlings in a greenhouse"
              fill
              sizes="(max-width: 900px) 100vw, 42vw"
              className={styles.coverImage}
            />
          </div>
        </div>
      </section>

      {/* 4. PROJECTS */}
      <section className={styles.dark}>
        <div className={`container ${styles.projectsGrid}`}>
          <div className={styles.sectionHead}>
            <span className={styles.eyebrow}>Projects we have done</span>
            <h2 className={styles.h2}>We are creating a place where ideas can thrive</h2>
          </div>
          <div className={styles.projectCards}>
            {PROJECT_CARDS.map((project) => (
              <article key={project.step} className={styles.projectCard}>
                <div className={styles.projectMedia}>
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                    className={styles.coverImage}
                  />
                </div>
                <div className={styles.projectBody}>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectText}>{project.description}</p>
                  <ArrowLink href="/our-work" inverse>
                    Learn more
                  </ArrowLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PRODUCT PORTFOLIO */}
      <section className={styles.dark}>
        <div className={`container ${styles.portfolioGrid}`}>
          <div className={styles.portfolioCopy}>
            <span className={styles.eyebrow}>Product portfolio</span>
            <h2 className={styles.h2}>Everything into five strategic divisions</h2>
            <p className={styles.prose}>
              Instead of disconnected research, incubation and training programmes, our work
              sits in five divisions that feed one continuum, from community evidence to
              continent-wide scale. Resource mobilization and partnerships runs across all
              five as a commercial service.
            </p>
            <ul className={styles.portfolioLegend}>
              {PORTFOLIO_DIVISIONS.map((division) => (
                <li key={division.name} className={styles.legendItem}>
                  <span
                    className={styles.legendBox}
                    style={{ background: division.color }}
                    aria-hidden="true"
                  />
                  <span className={styles.legendText}>
                    <span className={styles.legendName}>{division.name}</span>
                    <span className={styles.legendProducts}>{division.products}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.portfolioChart}>
            <div
              className={styles.portfolioRing}
              style={{ background: PORTFOLIO_RING }}
              aria-hidden="true"
            />
            <p className={styles.portfolioCaption}>
              <strong>5</strong>
              <span>divisions, one continuum</span>
            </p>
          </div>
        </div>
      </section>

      {/* 6. CTA */}
      <section className={styles.cta}>
        <Image
          src="/images/partnerships-meeting.jpg"
          alt=""
          fill
          sizes="100vw"
          className={styles.ctaImage}
        />
        <div className={styles.ctaScrim} aria-hidden="true" />
        <div className={`container ${styles.ctaContent}`}>
          <h2 className={styles.ctaTitle}>
            By 2030, Africa will have the world&rsquo;s largest workforce
          </h2>
          <div className={styles.ctaActions}>
            <ArrowLink href="/partnerships" inverse className={styles.ctaPrimary}>
              Partner with us
            </ArrowLink>
            <ArrowLink href="/programs" inverse className={styles.ctaGhost}>
              Explore our programs
            </ArrowLink>
          </div>
        </div>
      </section>

      {/* 7. EVENTS */}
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

      {/* 8. FOLLOW */}
      <section className={styles.follow}>
        <div className={`container ${styles.followInner}`}>
          <div className={styles.followCopy}>
            <span className={styles.eyebrow}>Stay in the loop</span>
            <h2 className={styles.followTitle}>Follow the work as it happens.</h2>
            <p className={styles.followLead}>
              Field research, cohort milestones and policy dialogues from across the labs —
              shared where our community already is.
            </p>
          </div>
          <SocialLinks />
        </div>
      </section>
    </>
  );
}

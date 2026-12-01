import type { Metadata } from 'next';
import Image from 'next/image';
import ArrowLink from '@/components/ArrowLink';
import SocialLinks from '@/components/SocialLinks';
import PartnerOrganizations from '@/components/PartnerOrganizations';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'About | AfriYouth Innovation Labs',
  description:
    "AfriYouth Innovation Labs is an African research, innovation and policy consulting firm identifying, nurturing and advancing promising ideas from Africa's young innovators.",
};

const AWARDS = [
  { year: '2023', name: 'Excellence in Youth Empowerment', city: 'Kigali, Rwanda' },
  { year: '2022', name: 'Best Policy Research Initiative', city: 'Nairobi, Kenya' },
  { year: '2021', name: 'Innovation for Social Impact', city: 'Accra, Ghana' },
  { year: '2020', name: 'Community Partnership Award', city: 'London, United Kingdom' },
];

const JOURNEY_STATS = [
  { value: '10', label: 'Continuum stages' },
  { value: '05', label: 'Strategic divisions' },
  { value: '2050', label: 'Foresight horizon' },
];

const TEAM_MEMBERS = [
  {
    name: 'Dr. Amina Kwame',
    role: 'Founder & Executive Director',
    image: '/images/home-campus-students.jpg',
    alt: 'Students walking together across a university campus',
  },
  {
    name: 'Kwame Osei',
    role: 'Programs Director',
    image: '/images/contact-conversation.jpg',
    alt: 'Two colleagues reviewing documents together in an office',
  },
  {
    name: 'Fatuma Hassan',
    role: 'Research Lead',
    image: '/images/approach-strategy-board.jpg',
    alt: 'Team mapping a strategy across a board of notes',
  },
  {
    name: 'Peter Mwai',
    role: 'Operations Manager',
    image: '/images/partnerships-meeting.jpg',
    alt: 'Partners in conversation around a meeting table',
  },
  {
    name: 'Dr. Eva Nyiransabose',
    role: 'Policy Fellow',
    image: '/images/faq-laptop-remote.jpg',
    alt: 'Researcher analysing policy models on a laptop',
  },
  {
    name: 'Samuel Ingabire',
    role: 'Communications Officer',
    image: '/images/insights-library-research.jpg',
    alt: 'Researcher reading in a library of reports',
  },
];

const EVENTS = [
  { day: '28', month: 'MAY', title: 'Policy Innovation Demo Day' },
  { day: '15', month: 'JUN', title: 'Employability Bootcamp' },
];

function LaurelMark() {
  return (
    <svg
      className={styles.laurel}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M22 12c-7 7-10 17-7 27 2 6 6 10 11 13" />
      <path d="M42 12c7 7 10 17 7 27-2 6-6 10-11 13" />
      <path d="M21 24c-4 0-6 3-6 6M23 34c-4 0-6 3-6 6M26 45c-4 0-5 3-4 6" />
      <path d="M43 24c4 0 6 3 6 6M41 34c4 0 6 3 6 6M38 45c4 0 5 3 4 6" />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <>
      {/* 1. INTRO + WIDE PHOTO */}
      <section className={styles.intro}>
        <div className={`container ${styles.introGrid}`}>
          <div>
            <span className={styles.eyebrow}>Know about us</span>
            <h1 className={styles.title}>
              We are an African research, innovation and policy lab
            </h1>
          </div>
          <div className={styles.introAside}>
            <p className={styles.lead}>
              AfriYouth Innovation Labs identifies, nurtures and advances promising ideas from
              Africa&rsquo;s young innovators to address the Sustainable Development Goals.
            </p>
            <p className={styles.lead}>
              Through human-centred design, applied research and entrepreneurship, we turn
              community-driven ideas into practical, scalable solutions.
            </p>
          </div>
        </div>

        <div className={`container ${styles.introMedia}`}>
          <Image
            src="/images/about-team-collaboration.jpg"
            alt="AfriYouth colleagues collaborating around a laptop in a bright office"
            fill
            priority
            sizes="100vw"
            className={styles.coverImage}
          />
          <span className={styles.playButton} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 6.5v11l9-5.5-9-5.5z" />
            </svg>
          </span>
        </div>
      </section>

      {/* 2. MISSION & VISION — cream band */}
      <section className={styles.tint}>
        <div className={`container ${styles.mvGrid}`}>
          <div>
            <span className={styles.eyebrow}>Our mission</span>
            <h2 className={styles.mvTitle}>
              Generate evidence, shape policy, develop solutions
            </h2>
            <p className={styles.mvProse}>
              To empower Africa&rsquo;s youth to generate evidence, shape policy and develop
              innovative solutions to the continent&rsquo;s most pressing socio-economic
              challenges through research, human-centred design and entrepreneurship.
            </p>
            <p className={styles.mvProse}>
              Every engagement starts with the people closest to the problem and ends with a
              solution they can own.
            </p>
          </div>
          <div>
            <span className={styles.eyebrow}>Our vision</span>
            <h2 className={styles.mvTitle}>Inclusive, sustainable transformation by 2050</h2>
            <p className={styles.mvProse}>
              An Africa where empowered young people use evidence, innovation and
              entrepreneurship to solve complex challenges, shape policy and drive inclusive,
              sustainable socio-economic transformation by 2050.
            </p>
            <p className={styles.mvProse}>
              Think → Research → Design → Build → Influence → Scale.
            </p>
          </div>
        </div>
      </section>

      {/* 3. SUPPORTERS */}
      <PartnerOrganizations
        compact
        background="subtle"
        title="Organizations we learn and build with"
        lead="Our work connects academic institutions, civil-society organizations, foundations and enterprises around shared evidence goals."
      />

      {/* 4. AWARDS */}
      <section className={styles.awards}>
        <div className="container">
          <header className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Awards &amp; Recognitions</h2>
            <p className={styles.sectionLead}>
              Recognition for work delivered with communities, universities and public
              institutions across the continent.
            </p>
          </header>
          <ul className={styles.awardGrid}>
            {AWARDS.map((award) => (
              <li key={award.year} className={styles.awardItem}>
                <LaurelMark />
                <span className={styles.awardYear}>{award.year}</span>
                <h3 className={styles.awardName}>{award.name}</h3>
                <span className={styles.awardCity}>{award.city}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. JOURNEY — amber feature card */}
      <section className={styles.journey}>
        <div className="container">
          <div className={styles.journeyCard}>
            <div className={styles.journeyCopy}>
              <span className={styles.journeyEyebrow}>Our journey</span>
              <h2 className={styles.journeyTitle}>How we turn evidence into impact</h2>
              <p className={styles.journeyProse}>
                From a first community conversation to a policy instrument or a funded venture,
                each stage hands the work to the people who will carry it.
              </p>
              <dl className={styles.journeyStats}>
                {JOURNEY_STATS.map((stat) => (
                  <div key={stat.label} className={styles.journeyStat}>
                    <dt className={styles.journeyValue}>{stat.value}</dt>
                    <dd className={styles.journeyLabel}>{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className={styles.journeyMedia}>
              <Image
                src="/images/home-design-workshop.jpg"
                alt="Participants sketching ideas during a design workshop"
                fill
                sizes="(max-width: 900px) 100vw, 46vw"
                className={styles.coverImage}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. TEAM */}
      <section className={styles.team}>
        <div className="container">
          <header className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Meet our team</h2>
            <p className={styles.sectionLead}>
              Researchers, designers and programme leads working across five lab divisions.
            </p>
          </header>
          <ul className={styles.teamGrid}>
            {TEAM_MEMBERS.map((member) => (
              <li key={member.name} className={styles.teamMember}>
                <div className={styles.teamMedia}>
                  <Image
                    src={member.image}
                    alt={member.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className={styles.coverImage}
                  />
                </div>
                <h3 className={styles.teamName}>{member.name}</h3>
                <p className={styles.teamRole}>{member.role}</p>
                <SocialLinks variant="icons" dense />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. CTA */}
      <section className={styles.cta}>
        <Image
          src="/images/youth-vr-workshop.jpg"
          alt=""
          fill
          sizes="100vw"
          className={styles.ctaImage}
        />
        <div className={styles.ctaScrim} aria-hidden="true" />
        <div className={`container ${styles.ctaContent}`}>
          <h2 className={styles.ctaTitle}>
            Research, policy, design and enterprise, connected
          </h2>
          <div className={styles.ctaActions}>
            <ArrowLink href="/partnerships" inverse className={styles.ctaPrimary}>
              Partner with us
            </ArrowLink>
            <ArrowLink href="/programs" inverse className={styles.ctaGhost}>
              See our programs
            </ArrowLink>
          </div>
        </div>
      </section>

      {/* 8. EVENTS */}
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

      {/* 9. FOLLOW */}
      <section className={styles.follow}>
        <div className={`container ${styles.followInner}`}>
          <div className={styles.followCopy}>
            <span className={styles.eyebrow}>Stay in the loop</span>
            <h2 className={styles.followTitle}>Follow AfriYouth</h2>
            <p className={styles.followLead}>
              Programme updates, field evidence and policy dialogue from across the five labs —
              published where our community already gathers.
            </p>
          </div>
          <SocialLinks />
        </div>
      </section>
    </>
  );
}

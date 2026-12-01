import type { Metadata } from 'next';
import ContactInquiryForm from '@/components/forms/ContactInquiryForm';
import SocialLinks from '@/components/SocialLinks';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Contact | AfriYouth Innovation Labs',
  description:
    'Contact AfriYouth Innovation Labs in Kigali, Rwanda for research commissions, university employability partnerships, or institutional collaborations.',
};

const OFFICES = [
  {
    label: 'Head office',
    lines: ['Kigali Innovation City, Gasabo District', 'KG 7 Ave, Kigali, Rwanda'],
  },
  {
    label: 'Research & programs desk',
    lines: ['research@afriyouthlabs.org', 'programs@afriyouthlabs.org'],
  },
  {
    label: 'Office hours',
    lines: ['Monday – Friday, 08:30 – 17:30 CAT', 'Inquiries answered within two business days'],
  },
];

export default function ContactPage() {
  return (
    <>
      {/* 1. CREAM INTRO BAND */}
      <section className={styles.intro}>
        <div className={`container ${styles.introGrid}`}>
          <div>
            <span className={styles.eyebrow}>Contact us</span>
            <h1 className={styles.title}>We&rsquo;d love to hear from you</h1>
            <p className={styles.lead}>
              Have a question in mind, or a partnership to explore? Reach us through the form
              below or any of the details alongside — research commissions, cohort partnerships
              and institutional collaborations all start here.
            </p>
          </div>

          <div className={styles.details}>
            <h2 className={styles.detailsTitle}>Let&rsquo;s talk!</h2>

            <div className={styles.contactRow}>
              <a href="tel:+250788123456" className={styles.contactLink}>
                +250 788 123 456
              </a>
              <a href="mailto:info@afriyouthlabs.org" className={styles.contactLink}>
                info@afriyouthlabs.org
              </a>
            </div>

            <dl className={styles.officeList}>
              {OFFICES.map((office) => (
                <div key={office.label} className={styles.office}>
                  <dt className={styles.officeLabel}>{office.label}</dt>
                  <dd className={styles.officeValue}>
                    {office.lines.map((line) => (
                      <span key={line} className={styles.officeLine}>
                        {line}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>

            <SocialLinks variant="icons" />
          </div>
        </div>
      </section>

      {/* 2. FORM */}
      <section className={styles.formSection}>
        <div className={`container ${styles.formInner}`}>
          <ContactInquiryForm />
        </div>
      </section>
    </>
  );
}

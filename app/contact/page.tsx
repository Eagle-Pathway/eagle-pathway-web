import { Metadata } from 'next';
import ContactForm from '../components/ContactForm';
import { site } from '../content/site';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

const FacebookIcon = ({ size = 22 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const InstagramIcon = ({ size = 22 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const YoutubeIcon = ({ size = 22 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"/>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
  </svg>
);

export const metadata: Metadata = {
  title: 'Contact Us | Eagle Pathway — Addis Ababa, Ethiopia',
  description:
    'Contact Eagle Pathway for expert tutoring, SAT/IELTS preparation, and scholarship counseling in Addis Ababa, Ethiopia.',
  alternates: {
    canonical: `${site.url}/contact`,
  },
};

export default function ContactPage() {
  const contactJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Eagle Pathway',
    url: `${site.url}/contact`,
    mainEntity: {
      '@type': 'EducationalOrganization',
      name: site.name,
      email: site.email,
      telephone: site.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'City Square Mall, 7th Floor, Office No. 702',
        addressLocality: 'Addis Ababa',
        addressCountry: 'ET',
      },
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <section className="svc-hero">
        <div className="container">
          <div className="svc-hero-grid">
            <div className="svc-hero-copy">
              <span className="eyebrow">Get in touch</span>
              <h1>Contact Us</h1>
              <p>
                Have a question about scholarships, university admissions, or private tutoring? Reach our advisory and tutoring teams directly or visit our Addis Ababa office.
              </p>
              <div className="svc-hero-ctas">
                <a href={`tel:${site.phoneEth}`} className="btn btn-primary btn-lg">
                  <Phone size={18} /> Call {site.phoneEthDisplay}
                </a>
                <a href={site.socials.telegram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg">
                  <Send size={18} /> Message on Telegram
                </a>
              </div>
            </div>

            <div className="svc-hero-bento">
              <div className="svc-bento-card">
                <div className="svc-bento-top">
                  <div className="svc-trust-icon">
                    <Mail size={14} />
                  </div>
                  <strong>Email Support</strong>
                </div>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
              <div className="svc-bento-card">
                <div className="svc-bento-top">
                  <div className="svc-trust-icon">
                    <Phone size={14} />
                  </div>
                  <strong>Ethiopia Hotline</strong>
                </div>
                <a href={`tel:${site.phoneEth}`}>{site.phoneEthDisplay}</a>
              </div>
              <div className="svc-bento-card">
                <div className="svc-bento-top">
                  <div className="svc-trust-icon">
                    <Phone size={14} />
                  </div>
                  <strong>International Line</strong>
                </div>
                <a href={`tel:${site.phoneIntl}`}>{site.phoneIntlDisplay}</a>
              </div>
              <div className="svc-bento-card">
                <div className="svc-bento-top">
                  <div className="svc-trust-icon">
                    <MapPin size={14} />
                  </div>
                  <strong>Addis Ababa Office</strong>
                </div>
                <span>City Square Mall, 7th Floor, Office No. 702</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-soft contact-section">
        <div className="container">
          <div className="contact-grid">
            
            {/* Left Column: Contact Info & Socials */}
            <div className="contact-info-col">
              <div className="contact-info-list">
                
                {/* Email */}
                <div className="contact-info-item">
                  <div className="contact-icon">
                    <Mail size={26} />
                  </div>
                  <div className="contact-details">
                    <h4>Email Address</h4>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </div>
                </div>

                {/* Phone */}
                <div className="contact-info-item">
                  <div className="contact-icon">
                    <Phone size={26} />
                  </div>
                  <div className="contact-details">
                    <h4>Phone Numbers</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.4rem' }}>
                      <a href={`tel:${site.phoneEth}`}>{site.phoneEthDisplay}</a>
                      <span style={{ color: 'var(--muted)', opacity: 0.5 }}>|</span>
                      <a href={`tel:${site.phoneIntl}`}>{site.phoneIntlDisplay}</a>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div className="contact-info-item">
                  <div className="contact-icon">
                    <MapPin size={26} />
                  </div>
                  <div className="contact-details">
                    <h4>Our Location</h4>
                    <span>{site.location}</span>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="contact-social-section">
                <h4>Connect with us</h4>
                <div className="contact-social-links">
                  <a href={site.socials.telegram} target="_blank" rel="noopener noreferrer" className="social-telegram" aria-label="Telegram">
                    <Send size={22} />
                  </a>
                  <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" className="social-facebook" aria-label="Facebook">
                    <FacebookIcon size={22} />
                  </a>
                  <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="social-instagram" aria-label="Instagram">
                    <InstagramIcon size={22} />
                  </a>
                  <a href={site.socials.youtube} target="_blank" rel="noopener noreferrer" className="social-youtube" aria-label="YouTube">
                    <YoutubeIcon size={22} />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="contact-form-col">
              <div className="contact-form-header">
                <h3>Send a Message</h3>
                <p>Fill out the form below and we&apos;ll get back to you shortly.</p>
              </div>
              <ContactForm />
            </div>
            
          </div>
        </div>
      </section>
    </main>
  );
}

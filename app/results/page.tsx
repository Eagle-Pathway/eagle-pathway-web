import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '../components/Reveal';
import Section from '../components/Section';
import SectionHeader from '../components/SectionHeader';
import CaseStudyCard from '../components/CaseStudyCard';
import PlacementLogos from '../components/PlacementLogos';
import { ArrowRight } from 'lucide-react';
import { stats, testimonials, site } from '../content/site';

export const metadata: Metadata = {
  title: 'Proven Results & Admissions | Eagle Pathway',
  description:
    'Real student outcomes, university admissions (Oxford, McGill, UBC, Edinburgh) and $1M+ scholarships secured for Ethiopian students guided by Eagle Pathway.',
  alternates: {
    canonical: `${site.url}/results`,
  },
};

export default function ResultsPage() {
  return (
    <>
      <section className="svc-hero">
        <div className="container">
          <div className="svc-hero-grid">
            <Reveal className="svc-hero-copy">
              <span className="eyebrow">Proven Results</span>
              <h1>Outcomes that speak for themselves</h1>
              <p>
                We measure success by admissions, funding secured and families who finally had
                visibility into the process.
              </p>
              <div className="svc-hero-ctas">
                <a href="https://forms.gle/NL2oB6mHHUscnZo9A" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
                  Book Consultation <ArrowRight size={18} />
                </a>
                <Link href="/services" className="btn btn-ghost btn-lg">
                  Explore Services
                </Link>
              </div>
            </Reveal>

            <Reveal delay={80} className="svc-hero-bento">
              {stats.map((s) => (
                <div key={s.label} className="svc-bento-card">
                  <strong className="svc-bento-stat">{s.value}</strong>
                  <strong>{s.label}</strong>
                  {'detail' in s && s.detail && <span>{s.detail}</span>}
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <Reveal>
        <PlacementLogos />
      </Reveal>

      <Section soft>
        <Reveal className="section-head">
          <SectionHeader
            eyebrow="Case studies"
            title="Stories from our students"
            description="Names shortened for privacy. Outcomes verified by our advisory team."
          />
        </Reveal>
        <div className="grid-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 60}>
              <CaseStudyCard story={t} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tight>
        <Reveal className="cta">
          <h2>Want results like these?</h2>
          <p>Book a free consultation and we’ll map a realistic pathway for your profile.</p>
          <div className="hero-ctas">
            <a href="https://forms.gle/NL2oB6mHHUscnZo9A" target="_blank" rel="noopener noreferrer" className="btn btn-light btn-lg">Book consultation</a>
          </div>
        </Reveal>
      </Section>
    </>
  );
}

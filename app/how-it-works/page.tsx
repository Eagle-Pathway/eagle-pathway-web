import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import Section from '../components/Section';
import SectionHeader from '../components/SectionHeader';
import AppButtons from '../components/AppButtons';
import { ArrowRight, Check } from 'lucide-react';
import { steps, features, faqs, site } from '../content/site';

export const metadata: Metadata = {
  title: 'How It Works | Eagle Pathway — 4-Step Scholarship Guidance',
  description:
    'Discover our structured 4-step process — discovery, planning, execution and submission — with weekly tracking for Ethiopian students targeting global scholarships.',
  alternates: {
    canonical: `${site.url}/how-it-works`,
  },
};

export default function HowItWorksPage() {
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Secure International Scholarships with Eagle Pathway',
    description: 'A structured 4-step process for Ethiopian students to apply for and secure global university admissions and scholarships.',
    step: steps.map((s, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: s.title,
      text: s.description,
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([howToSchema, faqSchema]) }}
      />
      <section className="svc-hero">
        <div className="container">
          <div className="svc-hero-grid">
            <Reveal className="svc-hero-copy">
              <span className="eyebrow">How it works</span>
              <h1>A clear path, from week one</h1>
              <p>
                No guesswork. Every engagement follows a structured plan with milestones,
                owners and weekly tracking.
              </p>
              <div className="svc-hero-ctas">
                <a href="https://forms.gle/NL2oB6mHHUscnZo9A" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
                  Book Consultation <ArrowRight size={18} />
                </a>
                <Link href="/services" className="btn btn-ghost btn-lg">
                  View Services
                </Link>
              </div>
            </Reveal>

            <Reveal delay={80} className="svc-hero-bento">
              {[
                { title: 'Shared Roadmap', detail: 'Clear milestones, owners, and deadlines from day one' },
                { title: 'Weekly Parent Updates', detail: 'Structured visibility into progress and next steps' },
                { title: 'AI Study Guide', detail: 'Built-in portal assistant for practice and essay outlines' },
                { title: '1-on-1 Advisor Access', detail: 'Direct messaging and live guidance from anywhere' },
              ].map((item) => (
                <div key={item.title} className="svc-bento-card">
                  <div className="svc-bento-top">
                    <div className="svc-trust-icon">
                      <Check size={14} />
                    </div>
                    <strong>{item.title}</strong>
                  </div>
                  <span>{item.detail}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <Section>
        <div className="steps">
          {steps.map((step, i) => (
            <Reveal key={step.title} className="step" delay={i * 60}>
              <span className="step-num">{i + 1}</span>
              <span className="step-week">{step.week}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section soft>
        <div className="split">
          <Reveal>
            <SectionHeader
              eyebrow="The platform"
              title="An app that keeps you moving every day"
              description="Your roadmap, tasks, sessions and advisor messages in one place. Students and parents always know the current stage and what comes next."
              align="left"
            />
            <ul className="check-list">
              <li>Shared roadmap with milestones and owners</li>
              <li>Weekly progress updates for students and families</li>
              <li>Built-in study guide for instant help</li>
              <li>Message your advisor and join sessions anywhere</li>
            </ul>
            <div className="split-actions">
              <AppButtons variant="dark" />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="visual-card">
              <div className="visual-row">
                <span className="dot"><Icon name="strategy" size={18} /></span>
                <div>
                  <b>Application roadmap</b>
                  <small>Week 4 of 8 · On track</small>
                </div>
                <span className="tag tag-success">Active</span>
              </div>
              <div className="visual-row">
                <span className="dot"><Icon name="documents" size={18} /></span>
                <div>
                  <b>SOP draft reviewed</b>
                  <small>Advisor feedback ready</small>
                </div>
                <span className="tag tag-success">Done</span>
              </div>
              <div className="visual-row">
                <span className="dot"><Icon name="tutoring" size={18} /></span>
                <div>
                  <b>IELTS session</b>
                  <small>Thursday · 5:00 PM</small>
                </div>
                <span className="tag tag-pending">Soon</span>
              </div>
              <div className="visual-row">
                <span className="dot"><Icon name="ai" size={18} /></span>
                <div>
                  <b>Study guide</b>
                  <small>“Help me outline my essay”</small>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <Reveal className="section-head">
          <SectionHeader
            eyebrow="Support"
            title="Everything coordinated in one place"
            description="Six capabilities working together — not six disconnected vendors."
          />
        </Reveal>
        <div className="grid-3">
          {features.map((f, i) => (
            <Reveal key={f.title} className="card" delay={i * 40}>
              <div className="card-icon">
                <Icon name={f.icon} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.description}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section soft>
        <Reveal className="section-head">
          <SectionHeader eyebrow="FAQ" title="Common questions" />
        </Reveal>
        <div className="faq">
          {faqs.map((item, i) => (
            <Reveal key={item.question} as="div" delay={i * 40}>
              <details className="faq-item">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tight>
        <Reveal className="cta">
          <h2>Ready to start?</h2>
          <p>Book a free consultation and get your roadmap within the first week.</p>
          <div className="hero-ctas">
            <a href="https://forms.gle/NL2oB6mHHUscnZo9A" target="_blank" rel="noopener noreferrer" className="btn btn-light btn-lg">Book Consultation</a>
            <Link href="/services" className="btn btn-light btn-lg">View services</Link>
          </div>
        </Reveal>
      </Section>
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import ServiceCard from '../components/services/ServiceCard';
import DestinationCard from '../components/services/DestinationCard';
import MentorshipCard from '../components/services/MentorshipCard';
import ProcessTimeline from '../components/services/ProcessTimeline';
import FAQ from '../components/services/FAQ';
import { Check, ArrowRight } from 'lucide-react';
import { site } from '../content/site';

export const metadata: Metadata = {
  title: 'Services | Eagle Pathway — Scholarship & Tutoring Guidance',
  description:
    'From university selection and SAT/IELTS tutoring to scholarship applications and visa preparation, Eagle Pathway provides strategic guidance to help Ethiopian and African students achieve their international education goals.',
  alternates: {
    canonical: `${site.url}/services`,
  },
};

export default function ServicesPage() {
  const services = [
    {
      title: '1-on-1 Academic Tutoring & Home Tutors',
      icon: 'graduation',
      description: 'Personalized private tutoring in Addis Ababa and online for KG–12, National Exams, Cambridge IGCSE, SAT, and IELTS.',
      includes: ['48h tutor matching', 'Vetted subject specialists', 'Weekly parent progress reports', 'In-person home & online'],
      bestFor: 'Students wanting higher grades and exam mastery.',
      ctaText: 'Explore Tutoring',
      ctaLink: '/tutoring',
    },
    {
      title: 'University & Scholarship Strategy Consultation',
      icon: 'target',
      description: 'A personalized consultation where we analyze your academic background, goals, and opportunities to create a clear study-abroad strategy.',
      includes: ['Profile evaluation', 'Suitable countries analysis', 'Scholarship direction', 'Application roadmap'],
      bestFor: "Students who don't know where to start.",
      ctaText: 'Book Consultation',
    },
    {
      title: 'University Research & Selection',
      icon: 'building',
      description: 'We research universities that match your academic profile, intended field, budget, and scholarship opportunities.',
      includes: ['University shortlist', 'Program matching', 'Admission requirements', 'Scholarship opportunities'],
      bestFor: 'Students struggling to choose universities.',
      ctaText: 'Book Consultation',
    },
    {
      title: 'Application Document Support',
      icon: 'fileEdit',
      description: 'Professional support preparing competitive application documents.',
      includes: ['CV improvement', 'Motivation letter', 'Personal statement', 'Recommendation letter guidance'],
      bestFor: 'Students who want stronger applications.',
      ctaText: 'Book Consultation',
    },
    {
      title: 'One-to-One Mentorship',
      icon: 'user',
      description: 'Personal guidance throughout your complete application journey.',
      includes: ['Weekly meetings', 'Application planning', 'Progress tracking', 'Strategy adjustments'],
      bestFor: 'Students who want personal support.',
      ctaText: 'Book Consultation',
    },
    {
      title: 'Full Application Management',
      icon: 'star',
      description: 'Complete support from university selection until submission.',
      includes: ['University applications', 'Scholarship applications', 'Document preparation', 'Deadline management', 'Final review'],
      bestFor: 'Students who want a done-with-you experience.',
      ctaText: 'Book Consultation',
    },
    {
      title: 'Embassy & Visa Preparation',
      icon: 'plane',
      description: 'Prepare confidently for your student visa process.',
      includes: ['Interview preparation', 'Common questions', 'Document checklist', 'Mock interviews'],
      bestFor: 'Students preparing for departure.',
      ctaText: 'Book Consultation',
    },
    {
      title: 'English Test Preparation',
      icon: 'penTool',
      description: 'Improve your English test performance with structured preparation.',
      includes: ['IELTS preparation', 'TOEFL preparation', 'Duolingo preparation', 'Practice strategy'],
      ctaText: 'Book Consultation',
    },
    {
      title: 'Recommendation Letter Writing',
      icon: 'fileEdit',
      description: 'Transform your achievements and experiences into strong recommendation letters aligned with university expectations.',
      includes: ['Content strategy', 'Professional structure', 'University-focused writing'],
      ctaText: 'Book Consultation',
    },
    {
      title: 'High School Scholarship Guidance',
      icon: 'graduation',
      description: 'Support for students targeting international high school scholarships.',
      includes: ['Profile building', 'Leadership development', 'Essay preparation', 'Interview preparation'],
      ctaText: 'Book Consultation',
    },
  ];

  const destinations = [
    { country: 'Europe', flag: '🇪🇺', description: 'Regional scholarships, government grants, and affordable education pathways across the EU.' },
    { country: 'North America', flag: '🌎', description: 'Graduate programs, assistantships, and university scholarships in the USA and Canada.' },
    { country: 'Asia', flag: '🌏', description: 'Fully funded government and university scholarships in China, South Korea, and Japan.' },
    { country: 'Middle East', flag: '🕌', description: 'Fully funded educational opportunities and research programs in the UAE, Qatar, and Saudi Arabia.' },
    { country: 'Oceania', flag: '🇦🇺', description: 'High-quality research programs and international scholarships in Australia and New Zealand.' },
    { country: 'Global Online', flag: '💻', description: 'Affordable, flexible online degree programs from top universities worldwide.' },
  ];

  const mentorships = [
    {
      type: 'Private' as const,
      description: 'Personalized one-on-one guidance for students who want dedicated support.',
      includes: ['University research', 'Application strategy', 'Document review', 'Scholarship guidance', 'Visa preparation'],
      ctaText: 'Enroll Now',
    },
    {
      type: 'Group' as const,
      description: 'Affordable learning program where students receive guidance together.',
      includes: ['Scholarship training', 'Application workshops', 'University research', 'Q&A sessions'],
      ctaText: 'Join Program',
      isPopular: true,
    },
  ];

  const processSteps = [
    { num: '01', title: 'Profile Assessment', description: 'We understand your academic background and goals.' },
    { num: '02', title: 'Strategy Development', description: 'We identify universities and scholarship opportunities.' },
    { num: '03', title: 'Application Preparation', description: 'We build strong documents and applications.' },
    { num: '04', title: 'Submission & Support', description: 'We guide you until completion.' },
  ];

  const faqs = [
    {
      question: 'Do you guarantee admission or scholarships?',
      answer: 'No. Universities and scholarship organizations make final decisions. We provide professional guidance and maximize your chances.',
    },
    {
      question: 'Who can apply?',
      answer: "Students from Ethiopia and Africa applying for undergraduate, master's, and scholarship opportunities.",
    },
    {
      question: 'Do you help with visa preparation?',
      answer: 'Yes, we provide embassy preparation and interview guidance.',
    },
  ];

  const trustIndicators = [
    {
      title: 'Scholarship Strategy',
      detail: 'Tailored university shortlists & full-funding roadmaps',
    },
    {
      title: 'Application Support',
      detail: 'SOPs, CVs, essays & recommendation guidance',
    },
    {
      title: 'Personal Mentorship',
      detail: '1-on-1 weekly tracking with dedicated advisors',
    },
    {
      title: 'Visa & Test Prep',
      detail: 'Mock embassy interviews, SAT, IELTS & TOEFL coaching',
    },
  ];

  const servicesJsonLd = {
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      {/* Hero Section */}
      <section className="svc-hero">
        <div className="container">
          <div className="svc-hero-grid">
            <Reveal className="svc-hero-copy">
              <span className="eyebrow">Global Admissions &amp; Academic Advisory</span>
              <h1>Your Complete Pathway to Global Education Opportunities</h1>
              <p>From university selection to scholarship applications and visa preparation, Eagle Pathway provides strategic guidance to help Ethiopian and African students achieve their international education goals.</p>
              <div className="svc-hero-ctas">
                <a href="https://forms.gle/eUrPE13Gt2GL4D3y9" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
                  Scholarship Bootcamp <ArrowRight size={18} />
                </a>
                <a href="https://forms.gle/NL2oB6mHHUscnZo9A" target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg">
                  Apply with Us
                </a>
              </div>
            </Reveal>

            <Reveal delay={80} className="svc-hero-bento">
              {trustIndicators.map((indicator, i) => (
                <div key={i} className="svc-bento-card">
                  <div className="svc-bento-top">
                    <div className="svc-trust-icon">
                      <Check size={14} />
                    </div>
                    <strong>{indicator.title}</strong>
                  </div>
                  <span>{indicator.detail}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section bg-soft">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Our Services</span>
            <h2>Choose the support level that matches your journey.</h2>
          </Reveal>
          <div className="svc-grid">
            {services.map((svc, i) => (
              <Reveal key={i} delay={i * 50}>
                <ServiceCard {...svc} icon={<Icon name={svc.icon} size={24} />} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head text-center">
            <h2>Scholarship Destinations</h2>
            <p>Explore some of the top countries we help students reach.</p>
          </Reveal>
          <div className="dest-grid">
            {destinations.map((dest, i) => (
              <Reveal key={i} delay={i * 60}>
                <DestinationCard {...dest} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mentorship Section */}
      <section className="section bg-navy text-white">
        <div className="container">
          <Reveal className="section-head text-center">
            <span className="eyebrow eyebrow-light">Mentorship Programs</span>
            <h2 className="text-white">Accelerate Your Success</h2>
          </Reveal>
          <div className="mentor-grid">
            {mentorships.map((mentor, i) => (
              <Reveal key={i} delay={i * 100}>
                <MentorshipCard {...mentor} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head text-center">
            <span className="eyebrow">Process</span>
            <h2>How Eagle Pathway Works</h2>
          </Reveal>
          <Reveal>
            <ProcessTimeline steps={processSteps} />
          </Reveal>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section bg-soft">
        <div className="container">
          <Reveal className="section-head text-center">
            <span className="eyebrow">FAQ</span>
            <h2>Common Questions</h2>
          </Reveal>
          <Reveal>
            <FAQ questions={faqs} />
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section cta-section">
        <div className="container">
          <Reveal className="cta-box text-center">
            <h2>Ready to Start Your Study Abroad Journey?</h2>
            <p>Get expert guidance and build a stronger path toward international education.</p>
            <div className="hero-ctas justify-center">
              <a href="https://forms.gle/eUrPE13Gt2GL4D3y9" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">Scholarship Bootcamp</a>
              <a href="https://forms.gle/NL2oB6mHHUscnZo9A" target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg" style={{ background: '#fff' }}>Apply with Us</a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

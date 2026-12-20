import React from 'react';
import Image from 'next/image';
import DecryptedText from '../../components/DecryptedText';
import SkillsTabbed from '../../components/SkillsTabbed';
import SectionDivider from '../../components/SectionDivider';
import ThemeToggle from '../../components/ThemeToggle';
import CardNav from '../../components/CardNav';
import styles from '../home.module.css';

export const metadata = {
  title: "About Deepak Das – Best Flutter, Python & Django Developer in Kerala",
  description: "Learn about Deepak Das (deepakdas), the best Flutter & Full Stack Developer from Palakkad, Kerala. Expert in Flutter, Python, Django, React, Node.js & DevOps. Building cross-platform apps and scalable backend systems.",
  alternates: {
    canonical: 'https://www.deepakdas.online/about',
  },
  openGraph: {
    title: "About Deepak Das – Best Flutter, Python & Django Developer in Kerala",
    description: "Deepak Das (deepakdas) — Best Flutter, Python, Django & Full Stack Developer from Palakkad, Kerala. Cross-platform apps, REST APIs, cloud deployments.",
    url: "https://www.deepakdas.online/about",
    images: [{ url: "https://www.deepakdas.online/og-image.jpg", width: 1200, height: 630, alt: "Deepak Das - Best Flutter & Full Stack Developer in Kerala" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Deepak Das – Best Flutter & Full Stack Developer in Kerala",
    description: "Deepak Das (deepakdas) — Best Flutter, Python, Django & Full Stack Developer from Palakkad, Kerala.",
    images: ["https://www.deepakdas.online/og-image.jpg"],
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "mainEntity": {
    "@type": "Person",
    "@id": "https://www.deepakdas.online/#person",
    "name": "Deepak Das",
    "alternateName": "deepakdas",
    "jobTitle": "Flutter & Full Stack Developer",
    "description": "Best Flutter, Python, Django & Full Stack developer based in Palakkad, Kerala, India.",
    "url": "https://www.deepakdas.online",
    "image": "https://www.deepakdas.online/images/deepak.jpeg",
    "sameAs": [
      "https://github.com/deepakdas-d",
      "https://www.linkedin.com/in/deepak-das-d/",
      "https://x.com/deepakdasd07"
    ]
  },
  "dateCreated": "2025-01-01T00:00:00+05:30",
  "dateModified": "2026-12-20T00:00:00+05:30"
};

export default function AboutPage() {
  return (
    <div className={styles.root}>
      {/* ProfilePage JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      {/* Nav */}
      <CardNav
        logo=""
        logoAlt="Logo"
        items={[
          {
            label: "Navigation",
            bgColor: "var(--card-bg-solid)",
            textColor: "var(--fg)",
            links: [
              { label: "Home", ariaLabel: "Home Page", href: "/" },
              { label: "Experience", ariaLabel: "Experience", href: "/projects" },
              { label: "Blog", ariaLabel: "Blog", href: "/blog" },
              { label: "Resume", ariaLabel: "Resume", href: "/resume" }
            ]
          }
        ]}
        baseColor="var(--nav-bg)"
        menuColor="var(--fg)"
        buttonBgColor="var(--nav-btn-bg)"
        buttonTextColor="var(--nav-btn-text)"
        ease="power3.out"
      />

      <section id="about" className={styles.sectionAbout} style={{ paddingTop: '150px' }}>
        <div className={`${styles.aboutWrapper} ${styles.glassCard}`}>
          <div className={styles.aboutImageContainer}>
            <Image
              src="/images/deepak.jpeg"
              alt="Deepak Das — Best Flutter, Python and Full Stack Developer from Kerala, India"
              width={400}
              height={400}
              className={styles.aboutImage}
            />
          </div>
          <div className={styles.aboutContent}>
            <h1 className={styles.sectionTitle} style={{ marginBottom: '1.5rem' }}>
              <DecryptedText text="About Deepak Das" animateOn="view" revealDirection="center" />
              <span className={styles.orangeDot}>.</span>
            </h1>
            <div className={styles.aboutBios}>
              <p className={styles.aboutText}>
                I&apos;m a <strong>Software Engineer &amp; Full Stack Developer</strong> based in <strong>Palakkad, Kerala, India</strong> with <strong>2 years of experience</strong> across requirements, design, development, testing, deployment, and production support—strong in <strong>Python, Django, Django REST Framework, PostgreSQL, Flutter, and React.js</strong>.
              </p>
              <p className={styles.aboutText}>
                I&apos;ve built and operated production systems including multi-tenant backends with <strong>FAISS</strong> in-memory vector search for sub-millisecond biometric matching, <strong>WebSocket</strong> and <strong>WebRTC</strong> real-time services, and cross-platform mobile and web applications.
              </p>
              <p className={styles.aboutText}>
                Experienced in <strong>AWS EC2, Docker, Nginx, and GitHub Actions CI/CD</strong>, I take end-to-end ownership of live production applications and oversee multiple mobile apps, applying clean architecture and <strong>AI/LLM tooling</strong> to improve engineering productivity and code quality.
              </p>
            </div>
          </div>
        </div>

        <SectionDivider />

        <h2 className={styles.sectionTitle} style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <DecryptedText text="My Expertise" animateOn="view" revealDirection="center" />
          <span className={styles.orangeDot}>.</span>
        </h2>

        <SkillsTabbed />
      </section>
      <ThemeToggle />
    </div>
  );
}
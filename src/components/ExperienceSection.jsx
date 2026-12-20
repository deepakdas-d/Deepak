'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './ExperienceSection.module.css';

const experiences = [
    {
        id: 1,
        title: "Production Systems & Mobile Application Portfolio",
        company: "Anvin Infosystem WLL",
        role: "Software Engineer",
        duration: "Sep 2026 – Present",
        tech: "Python | Django | Flutter | REST APIs | Clean Architecture",
        description: "Took ownership of an existing production application (Flutter client, Python/Django backend), learning the codebase to maintain, extend, and ship enhancements and releases end to end. Triage and debug live production issues across the Flutter client, Django backend, and server layers with minimal user disruption. Oversee multiple mobile applications across ongoing maintenance, updates, and releases, while building a new Python and Django application applying REST API design and clean architecture from design through delivery."
    },
    {
        id: 2,
        title: "Offixo – AI-Powered Multi-Tenant Biometric Access Platform",
        company: "Techfifo Innovations",
        role: "Full Stack Developer",
        duration: "Apr 2025 – Aug 2026",
        tech: "Python | Django REST Framework | PostgreSQL | FAISS | Docker | APScheduler",
        description: "Architected a multi-tenant backend in Django REST Framework supporting multi-tier RBAC (Superadmin, Maintainer, Member), billing cycles, coupon validation, and automated PDF invoice generation with ReportLab. Integrated an in-memory FAISS (IndexFlatIP) vector similarity search engine achieving sub-millisecond (1:N) biometric matching across hundreds of members per tenant, kept consistent with PostgreSQL via Django post_save and post_delete signals. Implemented 100m Haversine GPS geofencing, EXIF orientation normalization, IoT turnstile device auth, an ONNX/FAISS startup warmup pipeline eliminating a 15-second cold-start penalty, APScheduler checkout auditing, and JWT token blacklisting with custom rate-limiting throttles."
    },
    {
        id: 3,
        title: "Denze – Healthcare Administration & Clinical Platform",
        company: "Techfifo Innovations",
        role: "Full Stack Developer",
        duration: "Apr 2025 – Aug 2026",
        tech: "React.js | Django | DRF | PostgreSQL | JWT",
        description: "Architected a multi-portal healthcare platform (Clinic Admin, Doctor, Receptionist, and Public Website) using React.js and Django, organizing 20+ business domains into modular components with dedicated API layers. Developed secure DRF APIs with role-based permissions, dynamic filtering, transactional operations, soft-delete support, asynchronous email processing, and Swagger documentation. Implemented JWT authentication and RBAC with protected routing, Axios interceptors, and automatic token refresh, alongside an interactive SVG dental charting system, receptionist billing/pharmacy/PDF invoicing workflows, and branch-wise admin analytics."
    },
    {
        id: 4,
        title: "QliqCare (QLIQ) – On-Demand Multi-Role Home Healthcare Platform",
        company: "Techfifo Innovations",
        role: "Full Stack Developer",
        duration: "Apr 2025 – Aug 2026",
        link: "https://play.google.com/store/apps/details?id=com.qliqcare.app",
        tech: "Flutter | Django | DRF | React.js | PostgreSQL | AWS EC2 | Nginx",
        description: "Architected and delivered a complete multi-role home healthcare platform (caretaker, user, admin) end to end within 3 months as sole architect and DevOps engineer. Built the Django/DRF backend with PostgreSQL, JWT authentication, role-based APIs, and WebSocket real-time communication for live chat, audio, and video call coordination. Integrated the Razorpay payment gateway, map-based attendance validation, a cross-platform Flutter app with GetX state management and retry handling, and a React.js Superadmin Dashboard. Deployed on AWS EC2 with Nginx reverse proxy, Gunicorn, systemd services, and Let’s Encrypt SSL/TLS."
    },
    {
        id: 5,
        title: "Helpdesk Ticket Management System",
        company: "Techfifo Innovations",
        role: "Full Stack Developer",
        duration: "Apr 2025 – Aug 2026",
        tech: "React.js | Django | GitHub Actions | Nginx",
        description: "Developed a modular React.js frontend with role-based workflows for issue tracking and resolution management, using reusable components and a clean separation of concerns across feature modules. Automated build and deployment pipelines with GitHub Actions CI/CD, serving the production build efficiently via Nginx static hosting on Linux."
    },
    {
        id: 6,
        title: "DIVYA CRAFT – Multi-Role Business Application",
        company: "Techfifo Innovations",
        role: "Full Stack Developer",
        duration: "Apr 2025 – Aug 2026",
        tech: "Flutter | Firebase | Kotlin",
        description: "Engineered user, maker, and admin Flutter applications leveraging Firebase Authentication, Firestore, and Cloud Storage for real-time data synchronization. Integrated FCM push notifications and native Android background services using Kotlin, managing lifecycle-aware components, runtime permissions, and memory optimization across all operational roles."
    },
    {
        id: 7,
        title: "BRAND BUILDERS – Poster Creation Application",
        company: "Techfifo Innovations",
        role: "Full Stack Developer",
        duration: "Apr 2025 – Aug 2026",
        link: "https://play.google.com/store/apps/details?id=com.techfifo.photomerge",
        tech: "Flutter | Firebase | Play Store",
        description: "Built a cross-platform design and editing application utilizing Flutter, integrated with Firebase Auth, Firestore, and Cloud Storage for cloud synchronization of user projects. Managed app signing, generated optimized release builds (APK/AAB), and published the application to the Google Play Store."
    },
    {
        id: 8,
        title: "AGRITA – IoT Motor Valve Controller",
        company: "Techfifo Innovations",
        role: "Full Stack Developer",
        duration: "Apr 2025 – Aug 2026",
        link: "https://play.google.com/store/apps/details?id=com.agrita.app",
        tech: "Flutter | Django REST Framework | IoT",
        description: "Developed a Flutter-based control interface for IoT device operations integrated with a Django REST Framework backend, implementing secure device communication and real-time status monitoring for motor valve hardware."
    },
    {
        id: 9,
        title: "FineFoods – POS Billing System",
        company: "Freelance",
        role: "Flutter Developer",
        duration: "Freelance",
        tech: "Flutter | Firebase | SQLite | Bluetooth",
        description: "Created a custom POS billing application for Android and Windows as an independent freelance project, featuring Bluetooth thermal printer integration, local inventory and stock management, sales monitoring, and transaction history analytics."
    },
    {
        id: 10,
        title: "Privtalk – Real-Time P2P Communication App",
        company: "Personal Project",
        role: "Flutter Developer",
        duration: "Personal",
        tech: "Flutter | WebRTC | Firebase | BLoC",
        description: "Independently built a real-time peer-to-peer communication application featuring messaging, audio, and video calling using WebRTC and Firebase. Engineered the WebRTC signaling architecture on Firestore, integrated FCM for incoming call notifications, and implemented background call handling, lifecycle management, reconnect logic, BLoC state management, and go_router navigation."
    },
    {
        id: 11,
        title: "Secure Web Application with Blockchain Integration",
        company: "Internship",
        role: "Python Full Stack Intern",
        duration: "Sep 2024 – Jan 2025",
        tech: "Django | JavaScript | Ganache | IPFS",
        description: "Developed a secure web application using Django and JavaScript with role-based access control (RBAC) and authentication workflows. Integrated blockchain simulation using Ganache and decentralized file storage via IPFS, while designing RESTful API endpoints and managing database schema migrations."
    }
];

export default function ExperienceSection() {
    const [isExpanded, setIsExpanded] = useState(false);

    // Show the top 3 highlights initially (current role + top two platforms), or all if expanded
    const visibleExperiences = isExpanded ? experiences : experiences.slice(0, 3);

    return (
        <div className={styles.container}>
            <motion.div layout className={styles.timeline}>
                <AnimatePresence initial={false}>
                    {visibleExperiences.map((exp, index) => (
                        <motion.div 
                            key={exp.id}
                            layout
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                            transition={{ type: "spring", stiffness: 300, damping: 30, delay: index * 0.05 }}
                            className={styles.experienceCardWrapper}
                        >
                            <motion.div 
                                className={styles.experienceCard}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                            >
                                <div className={styles.header}>
                                    <div className={styles.titleWrapper}>
                                        <h3 className={styles.title}>
                                            {exp.link ? (
                                                <a href={exp.link} target="_blank" rel="noopener noreferrer" className={styles.titleLink}>
                                                    {exp.title} <span className={styles.linkArrow}>↗</span>
                                                </a>
                                            ) : (
                                                exp.title
                                            )}
                                        </h3>
                                        <span className={styles.duration}>{exp.duration}</span>
                                    </div>
                                    <div className={styles.companyRole}>
                                        <span className={styles.company}>{exp.company}</span>
                                        <span className={styles.dot}>•</span>
                                        <span className={styles.role}>{exp.role}</span>
                                    </div>
                                </div>

                                <div className={styles.techWrapper}>
                                    {exp.tech.split('|').map((t, idx) => (
                                        <span key={idx} className={styles.techPill}>{t.trim()}</span>
                                    ))}
                                </div>

                                <p className={styles.descriptionText}>
                                    {exp.description}
                                </p>
                            </motion.div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            <motion.div layout className={styles.toggleWrapper}>
                <motion.button
                    layout
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className={styles.toggleBtn}
                    onClick={() => setIsExpanded(!isExpanded)}
                    aria-expanded={isExpanded}
                >
                    {isExpanded ? 'Show Less' : 'Show More +'}
                </motion.button>
            </motion.div>
        </div>
    );
}

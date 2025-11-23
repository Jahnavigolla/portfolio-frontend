import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ParticlesBg from "./ParticlesBg";

export default function App() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('theme') === 'dark'; } catch { return false; }
  });
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };
  const fadeRight = { hidden: { opacity: 0, x: -40 }, visible: { opacity: 1, x: 0 } };

  const skills = [
    "Java","Spring Boot","HTML","CSS","ReactJS",
    "MySQL","Git & GitHub","Problem Solving"
  ];
  const projects = [
    { title: "Medication Reminder App", desc: "Mobile app to remind users to take medications on time; built with Java and Firebase." },
    { title: "Netflix Homepage Clone", desc: "Responsive clone using HTML, CSS and JavaScript." },
    { title: "HematoVision (ML Project)", desc: "Detect blood disorders using image processing + ML." },
  ];

  return (
    <div className="min-h-screen font-sans bg-gradient-to-br from-pink-50 via-white to-pink-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100 scroll-smooth">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50">
        <div className="
          max-w-7xl mx-auto px-6 py-4 
          flex justify-between items-center
          bg-white/30 dark:bg-gray-800/40 backdrop-blur-md 
          rounded-b-2xl shadow-lg border-b border-white/40 dark:border-gray-700">
          <div className="text-2xl font-extrabold">
            <span className="text-gradient">Golla Jahnavi</span>
          </div>
          <div className="flex items-center gap-6">
            <nav className="space-x-4 font-medium hidden md:block">
              {['about','skills','projects','certifications','education','contact'].map(link => (
                <a key={link} href={`#${link}`} className="nav-link text-gray-800 dark:text-gray-100 hover:text-pink-600 dark:hover:text-pink-300">
                  {link.charAt(0).toUpperCase() + link.slice(1)}
                </a>
              ))}
            </nav>
            <button aria-label="Toggle theme" onClick={() => setDark(prev => !prev)}
              className="p-2 rounded-full bg-white/40 dark:bg-gray-700/30 hover:scale-105 transition">
              {dark ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 3v2M12 19v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="#fbbf24" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="12" cy="12" r="3" stroke="#fbbf24" strokeWidth="1.6"/>
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="#111827" strokeWidth="1.4"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="pt-20">
        {/* HERO */}
        <section className="py-24 relative overflow-hidden animated-gradient">
          <ParticlesBg />
          <div className="absolute -top-10 -left-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-spin-slow"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
            <motion.div className="flex justify-center" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeRight} transition={{ duration: 0.8 }}>
              <div className="relative w-56 h-56 md:w-72 md:h-72">
                 <div className="absolute inset-0 blob opacity-60"></div>
                <motion.img src="/me.jpg" alt="Jahnavi"
                  className="relative w-full h-full object-cover rounded-full border-4 border-pink-300 shadow-2xl"
                  initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, ease: 'easeOut' }}/>
              </div>
            </motion.div>
            <motion.div className="text-center md:text-left" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.8 }}>
              <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
                <span className="text-gradient">Hi, I'm Golla Jahnavi</span> 👋
              </h1>
              <p className="text-lg md:text-xl max-w-xl mb-6">
                Entry-level developer building clean and responsive web apps using Java, Spring Boot, ReactJS and MySQL.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <a href="#projects" className="inline-block bg-pink-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition">View My Work</a>
                <a href="#contact" className="inline-block bg-white/40 border border-pink-300 px-8 py-3 rounded-full font-medium hover:bg-pink-100 transition">Contact Me</a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-16 bg-white dark:bg-gray-900/60">
          <motion.div className="max-w-4xl mx-auto px-6 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <h2 className="text-3xl font-bold text-pink-700 dark:text-pink-300 mb-4">About Me</h2>
            <p className="text-lg leading-relaxed">
              Enthusiastic and self-motivated developer with hands-on experience in Java, Spring Boot, HTML, CSS, ReactJS and MySQL. Interested in full stack development roles and working on innovative projects.
            </p>
          </motion.div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="py-16 bg-gradient-to-r from-pink-50 to-white dark:from-gray-800/40 dark:to-gray-900">
          <div className="max-w-5xl mx-auto px-6">
            <motion.h2 className="text-3xl font-bold text-center text-pink-700 dark:text-pink-300 mb-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>Technical Skills</motion.h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {skills.map((s, i) => (
                <motion.div key={s} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.08 }} whileHover={{ scale: 1.03 }}
                  className="bg-white/80 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-6 text-center shadow hover:shadow-xl hover:ring-2 hover:ring-pink-300 hover:ring-offset-2 transition">
                  <div className="font-semibold">{s}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-16 bg-white dark:bg-gray-900/60">
          <div className="max-w-5xl mx-auto px-6">
            <motion.h2 className="text-3xl font-bold text-center text-pink-700 dark:text-pink-300 mb-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>Projects</motion.h2>
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((p, i) => (
                <motion.article key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.12 }} whileHover={{ scale: 1.03 }}
                  className="bg-pink-50/80 dark:bg-gray-800/50 rounded-2xl p-6 shadow hover:shadow-2xl transition">
                  <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                  <p className="text-gray-700 dark:text-gray-200">{p.desc}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS Timeline */}
        <section id="certifications" className="py-16 bg-gradient-to-r from-white to-pink-50 dark:bg-gray-900/60">
          <motion.div className="max-w-4xl mx-auto px-6" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <h2 className="text-3xl font-bold text-pink-700 dark:text-pink-300 mb-10 text-center">Certifications</h2>
            <div className="timeline">
              {[
                "AI & ML Internship – SmartBridge (APSSDC)",
                "Programming in Java – NPTEL",
                "Introduction to Machine Learning – Elite Certification",
                "Data Science – APSSDC"
              ].map((item,i)=>(
                <motion.div
                  key={i}
                  className="timeline-item"
                  initial={{ opacity: 0, x: -30, scale:0.9 }}
                  whileInView={{ opacity: 1, x: 0, scale:1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i*0.1 }}
                >
                  <h3 className="text-lg md:text-xl">{item}</h3>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* EDUCATION Timeline */}
        <section id="education" className="py-16 bg-white dark:bg-gray-900/60">
          <motion.div className="max-w-4xl mx-auto px-6" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <h2 className="text-3xl font-bold text-pink-700 dark:text-pink-300 mb-10 text-center">Education</h2>
            <div className="timeline">
              {[
                {title:"B.Tech (CSE) – JNTUA College of Engineering, Pulivendula",sub:"Expected 2025"},
                {title:"Intermediate (MPC) – Narayana Junior College",sub:"2019 – 2021"},
                {title:"SSC – Wisdom High School",sub:"Completed 2019"}
              ].map((edu,i)=>(
                <motion.div
                  key={i}
                  className="timeline-item"
                  initial={{ opacity: 0, x: -30, scale:0.9 }}
                  whileInView={{ opacity: 1, x: 0, scale:1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i*0.1 }}
                >
                  <h3 className="text-xl font-semibold">{edu.title}</h3>
                  <p className="text-gray-600 dark:text-gray-200">{edu.sub}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-16 bg-gradient-to-r from-pink-50 to-white dark:bg-gray-900/60">
          <motion.div className="max-w-3xl mx-auto px-6 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <h2 className="text-3xl font-bold text-pink-700 dark:text-pink-300 mb-4">Contact</h2>
            <p className="text-lg mb-4">Feel free to reach out to me at:</p>
            <a href="mailto:jahnavigolla01@gmail.com" className="inline-block bg-pink-600 text-white px-6 py-3 rounded-full shadow hover:bg-pink-500 transition">jahnavigolla01@gmail.com</a>
            <div className="mt-4 space-x-4">
              <a href="https://linkedin.com/in/jahnavi-166d6273" className="text-pink-700 dark:text-pink-300 hover:underline" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://github.com/jahnagitla" className="text-pink-700 dark:text-pink-300 hover:underline" target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="py-6 text-center text-sm bg-gray-900 text-gray-300">
        © {new Date().getFullYear()} Golla Jahnavi — All rights reserved.
      </footer>
    </div>
  );
}

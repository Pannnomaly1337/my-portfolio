import { motion } from "framer-motion";
import { projects } from "../lib/data/projects";
import { skillGroups } from "../lib/data/skills";

const projectsBuilt = projects.length;
const techCount = skillGroups.reduce((total, group) => total + group.items.length, 0);
const techDisplay = `${Math.floor((techCount - 1) / 5) * 5}+`;

const STATS = [
    { num: String(projectsBuilt), lbl: "Projects built" },
    { num: techDisplay, lbl: "Technologies" },
];

const SOCIALS = [
    { href: "https://github.com/Pannnomaly1337", label: "GitHub", path: "M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.26-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.39.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.16.57.67.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10z" },
    { href: "https://th.jobsdb.com/th/profiles/ศุภวิชญ์-จังตระกูล-llpkhhnvjw", label: "JobsDB", path: "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95a15.65 15.65 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.92 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.987 7.987 0 0 1 5.08 16zm2.95-8H5.08a7.987 7.987 0 0 1 4.33-3.56A15.65 15.65 0 0 0 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z" },
    { href: "https://www.linkedin.com/in/supawith-jangtrakul-8920173a4/", label: "LinkedIn", path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-1 1.8-2.05 3.7-2.05 4 0 4.7 2.6 4.7 6V21h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V21H9V9Z" },
];

export default function Hero() {
    return (
        <section id="hero">
            <div className="container hero-grid">
                <motion.div
                    className="hero-copy"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                >
                    <span className="status"><span className="dot"></span>Open to Frontend · Backend · Full-Stack roles</span>
                    <p className="eyebrow">Hello, I&apos;m Supawith Jangtrakul</p>
                    <h1>I build polished<br />frontends, end to end.</h1>
                    <p className="hero-lead">
                        A <b>Junior Frontend Developer</b> who turns ideas into polished, responsive UIs — with solid <b>backend &amp; database</b> fundamentals too, and happy to collaborate on full-stack work. Career-changer from biology, eager to keep learning and grow with a great team.
                    </p>
                    <div className="hero-actions">
                        <a href="#work" className="btn btn-primary">
                            View my work
                            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M5.63 19.78 4.22 18.36 15.66 6.93H10.07v-2h9v9h-2V8.34z" /></svg>
                        </a>
                        <a href="/pdf/Supawith Jangtrakul - Resume.pdf" download target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                            Download résumé
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                        </a>
                    </div>
                    <div className="hero-stats">
                        {STATS.map((s) => (
                            <div className="stat" key={s.lbl}>
                                <div className="num">{s.num}</div>
                                <div className="lbl">{s.lbl}</div>
                            </div>
                        ))}
                    </div>

                    <div className="hero-social">
                        {SOCIALS.map((s) => (
                            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                                <svg viewBox="0 0 24 24" fill="currentColor"><path d={s.path} /></svg>
                            </a>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
                >
                    <div className="blob"></div>
                    <div className="hero-portrait">
                        <img src="/hero-pic.PNG" alt="Supawith Jangtrakul" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
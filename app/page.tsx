import styles from './page.module.css'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

const stats = [
  { value: '3+', label: 'Years of experience' },
  { value: '20+', label: 'Projects shipped' },
  { value: '15+', label: 'Technologies used' },
]

const highlights = [
  'Performance-first — fast sites make happy users',
  'Design-minded engineering with attention to detail',
  'Clear communication and dependable delivery',
  'Always learning, always shipping',
]

const skillGroups = [
  {
    title: 'Frontend',
    description: 'Crafting pixel-perfect, accessible interfaces',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux', 'HTML & CSS'],
  },
  {
    title: 'Backend',
    description: 'Designing robust APIs and data layers',
    skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'REST APIs', 'GraphQL'],
  },
  {
    title: 'Tools & DevOps',
    description: 'Shipping reliably, from laptop to production',
    skills: ['Git', 'Docker', 'AWS', 'Vercel', 'CI/CD', 'Linux'],
  },
]

const projects = [
  {
    symbol: '</>',
    artClass: 'artIndigo',
    title: 'Project One',
    description:
      'A full-stack web application with authentication, dashboards and real-time updates. Built for speed and scale.',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL'],
    codeUrl: 'https://github.com',
    demoUrl: '#',
  },
  {
    symbol: '{ }',
    artClass: 'artViolet',
    title: 'Project Two',
    description:
      'A developer tool that automates everyday workflows behind a clean, keyboard-first interface.',
    tech: ['React', 'Node.js', 'Docker'],
    codeUrl: 'https://github.com',
    demoUrl: '#',
  },
  {
    symbol: '::',
    artClass: 'artCyan',
    title: 'Project Three',
    description:
      'A data visualization platform that turns complex datasets into beautiful, interactive stories.',
    tech: ['Next.js', 'D3.js', 'AWS'],
    codeUrl: 'https://github.com',
    demoUrl: '#',
  },
]

const experience = [
  {
    period: '2024 — Present',
    role: 'Full Stack Developer',
    company: 'Your Company',
    description:
      'Leading development of customer-facing features end to end — from database design to polished UI. Improved page load times by 40%.',
  },
  {
    period: '2022 — 2024',
    role: 'Frontend Developer',
    company: 'Previous Company',
    description:
      'Built and maintained component libraries used across multiple products. Championed accessibility and a strong testing culture.',
  },
  {
    period: '2021 — 2022',
    role: 'Freelance Developer',
    company: 'Self-employed',
    description:
      'Delivered websites and web apps for clients across industries, owning everything from scoping to deployment.',
  },
]

function GitHubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function LinkedInIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  )
}

function MailIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function ArrowIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

function ExternalIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  )
}

function CodeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  )
}

function CheckIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

export default function Home() {
  return (
    <>
      <div className={styles.backdrop} aria-hidden="true">
        <div className={`${styles.orb} ${styles.orbA}`} />
        <div className={`${styles.orb} ${styles.orbB}`} />
        <div className={`${styles.orb} ${styles.orbC}`} />
        <div className={styles.gridOverlay} />
      </div>

      <header className={styles.nav}>
        <div className={styles.navInner}>
          <a href="#top" className={styles.logo}>
            ankit<span>.dev</span>
          </a>
          <nav className={styles.navLinks} aria-label="Primary">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className={styles.navCta}>
            Hire me
          </a>
        </div>
      </header>

      <main className={styles.main} id="top">
        <section className={styles.hero}>
          <div className={styles.heroBadge}>
            <span className={styles.dot} />
            Available for new opportunities
          </div>
          <h1 className={styles.heroTitle}>
            Hi, I&apos;m <span className={styles.gradientText}>Ankit</span>.
            <br />
            I build things for the web.
          </h1>
          <p className={styles.heroText}>
            Full stack developer crafting fast, beautiful and accessible web
            experiences. I turn ambitious ideas into polished products people
            love to use.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.btnPrimary} href="#projects">
              View my work <ArrowIcon />
            </a>
            <a className={styles.btnGhost} href="#contact">
              Get in touch
            </a>
          </div>
          <div className={styles.heroSocials}>
            <a
              aria-label="GitHub"
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon />
            </a>
            <a
              aria-label="LinkedIn"
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon />
            </a>
            <a aria-label="Email" href="mailto:your.email@example.com">
              <MailIcon />
            </a>
          </div>
          <div className={styles.stats}>
            {stats.map((stat) => (
              <div className={styles.stat} key={stat.label}>
                <div className={styles.statValue}>{stat.value}</div>
                <div className={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>About</span>
            <h2 className={styles.sectionTitle}>
              A developer who cares about the details
            </h2>
          </div>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutText}>
              <p>
                I&apos;m Ankit, a full stack developer who loves turning complex
                problems into simple, beautiful solutions. My happy place is
                right where thoughtful design meets solid engineering.
              </p>
              <p>
                When I&apos;m not shipping features, you&apos;ll find me
                exploring new tools, contributing to open source, and
                sharpening the details — because the details are what make a
                product feel great.
              </p>
            </div>
            <ul className={styles.aboutList}>
              {highlights.map((item) => (
                <li key={item}>
                  <CheckIcon />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="skills" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>Skills</span>
            <h2 className={styles.sectionTitle}>Technologies I work with</h2>
            <p className={styles.sectionSubtitle}>
              A toolbox built over years of shipping real products — always
              growing, never finished.
            </p>
          </div>
          <div className={styles.skillsGrid}>
            {skillGroups.map((group) => (
              <div className={styles.skillCard} key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className={styles.tags}>
                  {group.skills.map((skill) => (
                    <span className={styles.tag} key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>Projects</span>
            <h2 className={styles.sectionTitle}>Selected work</h2>
            <p className={styles.sectionSubtitle}>
              A few things I&apos;ve designed and shipped recently.
            </p>
          </div>
          <div className={styles.projectsGrid}>
            {projects.map((project) => (
              <article className={styles.projectCard} key={project.title}>
                <div className={`${styles.projectArt} ${styles[project.artClass]}`}>
                  <span>{project.symbol}</span>
                </div>
                <div className={styles.projectBody}>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className={styles.tags}>
                    {project.tech.map((tech) => (
                      <span className={styles.tag} key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className={styles.projectLinks}>
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <CodeIcon /> Code
                    </a>
                    <a href={project.demoUrl}>
                      <ExternalIcon /> Live demo
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>Experience</span>
            <h2 className={styles.sectionTitle}>Where I&apos;ve worked</h2>
          </div>
          <ol className={styles.timeline}>
            {experience.map((item) => (
              <li className={styles.timelineItem} key={item.period}>
                <span className={styles.timelineDot} aria-hidden="true" />
                <span className={styles.timelinePeriod}>{item.period}</span>
                <h3>
                  {item.role} <span className={styles.company}>· {item.company}</span>
                </h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className={styles.section}>
          <div className={styles.contactCard}>
            <span className={styles.sectionTag}>Contact</span>
            <h2>Let&apos;s build something great together</h2>
            <p>
              My inbox is always open — whether you have a project in mind, a
              question, or just want to say hi.
            </p>
            <a className={styles.btnPrimary} href="mailto:your.email@example.com">
              <MailIcon size={18} /> Say hello
            </a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p>© {new Date().getFullYear()} Ankit. Built with Next.js.</p>
          <div className={styles.footerSocials}>
            <a
              aria-label="GitHub"
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon size={18} />
            </a>
            <a
              aria-label="LinkedIn"
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon size={18} />
            </a>
            <a aria-label="Email" href="mailto:your.email@example.com">
              <MailIcon size={18} />
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}

import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1>Ankit</h1>
          <p className={styles.subtitle}>Full Stack Developer</p>
        </header>

        <section className={styles.about}>
          <h2>About Me</h2>
          <p>
            I'm a passionate developer with expertise in building modern web applications.
            I love creating elegant solutions to complex problems.
          </p>
        </section>

        <section className={styles.skills}>
          <h2>Skills</h2>
          <div className={styles.skillsGrid}>
            <div className={styles.skill}>
              <h3>Frontend</h3>
              <p>React, Next.js, TypeScript, CSS</p>
            </div>
            <div className={styles.skill}>
              <h3>Backend</h3>
              <p>Node.js, PostgreSQL, REST APIs</p>
            </div>
            <div className={styles.skill}>
              <h3>Tools</h3>
              <p>Git, Docker, AWS, Vercel</p>
            </div>
          </div>
        </section>

        <section className={styles.projects}>
          <h2>Projects</h2>
          <div className={styles.projectsGrid}>
            <article className={styles.project}>
              <h3>Portfolio Website</h3>
              <p>A modern portfolio built with Next.js and TypeScript</p>
              <a href="#" className={styles.link}>View Project →</a>
            </article>
            <article className={styles.project}>
              <h3>Web Application</h3>
              <p>Full-stack application with React and Node.js</p>
              <a href="#" className={styles.link}>View Project →</a>
            </article>
          </div>
        </section>

        <footer className={styles.footer}>
          <h2>Get In Touch</h2>
          <p>I'd love to hear from you!</p>
          <div className={styles.contact}>
            <a href="mailto:your.email@example.com">Email</a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </footer>
      </div>
    </main>
  )
}

import Sundial from '@/components/Sundial';

const EMAIL = 'contact@saswatsaubhagya.in';

const links = [
  { label: 'Blog', href: 'https://blog.saswatsaubhagya.in/' },
  { label: 'GitHub', href: 'https://github.com/saswatsaubhagya' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/saswatsaubhagya/' },
  { label: 'X', href: 'https://x.com/saswatsaubhagya/' },
  { label: 'Instagram', href: 'https://www.instagram.com/saswatsaubhagyarout' },
];

// Newest first, like `git log`.
const log = [
  { ref: 'HEAD', role: 'Senior Software Developer', org: 'Tech9', place: 'Remote', when: 'Dec 2022 – now' },
  { role: 'Product Developer', org: 'Milk Mantra', place: 'Bhubaneswar', when: 'Apr 2021 – Dec 2022' },
  { role: 'Senior Application Developer', org: 'KBC Inc', place: 'Remote', when: 'Dec 2020 – Apr 2021' },
  { role: 'Senior Software Engineer', org: 'SPARC Pvt Ltd', place: 'Odisha', when: 'Jan 2017 – Oct 2020' },
  { ref: 'merge', role: "Master's in Computer Application", org: 'Trident Academy of Technology', place: 'Bhubaneswar', when: '2014 – 2017' },
  { ref: 'initial commit', role: 'B.Sc. in Information Technology Management', org: 'Ravenshaw University', place: 'Cuttack', when: '2011 – 2014' },
];

const stack = [
  { area: 'Apps', note: 'Cross-platform mobile and web front ends.', tools: ['Flutter', 'Dart', 'React'] },
  { area: 'Backends and data', note: 'APIs, pipelines and the databases under them.', tools: ['Node.js', 'JavaScript', 'SQL', 'PostgreSQL'] },
  { area: 'AI', note: 'Putting models to work inside real products.', tools: ['Generative AI', 'AI integration', 'Microsoft Copilot'] },
  { area: 'Shipping', note: 'Getting it deployed and keeping it there.', tools: ['AWS', 'Docker', 'CI/CD'] },
];

const work = [
  {
    title: 'AI-powered data analytics platform',
    status: 'In development',
    text: 'Real-time data processing with machine-learning insights on top, built so analysts can ask questions of live data.',
    tools: ['React', 'Node.js', 'PostgreSQL', 'AI/ML'],
  },
  {
    title: 'Flutter mobile application',
    status: 'Shipped',
    text: 'A cross-platform app built on clean architecture, tuned for startup time and smooth scrolling on low-end phones.',
    tools: ['Flutter', 'Dart', 'Firebase'],
  },
  {
    title: 'Cloud infrastructure automation',
    status: 'Shipped',
    text: 'A deployment pipeline and infrastructure setup on AWS that turned release day into a merge.',
    tools: ['AWS', 'Docker', 'CI/CD'],
  },
];

// Short, stable pseudo-hash so each log line gets its own commit id.
function sha(s: string) {
  let h = 0x811c9dc5;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 0x01000193);
  return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7);
}

export default function Home() {
  return (
    <>
      <header className="top">
        <a href="#top" className="mark">saswat</a>
        <nav aria-label="Sections">
          <a href="#log">Career</a>
          <a href="#stack">Stack</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
          <a href="https://blog.saswatsaubhagya.in/" target="_blank" rel="noopener noreferrer">Blog</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <h1>Saswat Saubhagya Rout</h1>
            <p className="lede">
              Senior software developer at Tech9. I build backends, Flutter apps and AI-backed data
              pipelines, test first, from Bhubaneswar, India.
            </p>
            <p className="actions">
              <a className="button" href={`mailto:${EMAIL}`}>Email me</a>
              <a href="https://github.com/saswatsaubhagya" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/saswatsaubhagya/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </p>
          </div>
          <Sundial />
        </section>

        <section id="log" className="band">
          <h2>Ten years of commits</h2>
          <p className="intro">
            Close to ten years shipping software, from teams in Odisha to remote product teams in the
            US. Newest first, the way git shows it.
          </p>
          <ol className="log">
            {log.map((c) => (
              <li key={c.org} className={c.ref === 'HEAD' ? 'head' : c.ref ? 'edu' : undefined}>
                <code className="sha">{sha(c.org + c.when)}</code>
                <div>
                  <h3>
                    {c.role} <span className="org">at {c.org}</span>
                    {c.ref && <code className="ref">{c.ref === 'HEAD' ? 'HEAD → main' : c.ref}</code>}
                  </h3>
                  <p className="meta">
                    {c.when}, {c.place}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="stack" className="band">
          <h2>What I build with</h2>
          <dl className="stack">
            {stack.map((s) => (
              <div key={s.area}>
                <dt>{s.area}</dt>
                <dd>
                  <p>{s.note}</p>
                  <ul>
                    {s.tools.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="work" className="band">
          <h2>Selected work</h2>
          <div className="work">
            {work.map((w) => (
              <article key={w.title}>
                <h3>{w.title}</h3>
                <p className={w.status === 'Shipped' ? 'status shipped' : 'status'}>{w.status}</p>
                <p>{w.text}</p>
                <p className="tools">{w.tools.join(', ')}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="band contact">
          <h2>Have something to build?</h2>
          <p className="intro">
            I&apos;m open to new roles, contracts and interesting problems. Email reaches me fastest.
          </p>
          <a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <ul className="reach">
            <li><a href="tel:+919132405989">+91 91324 05989</a></li>
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="foot">
        <p>© {new Date().getFullYear()} Saswat Saubhagya Rout. Built with Next.js in Bhubaneswar.</p>
      </footer>
    </>
  );
}

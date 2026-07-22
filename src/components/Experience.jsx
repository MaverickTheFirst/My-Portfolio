import TiltCard from './TiltCard';
import TerminalHeader from './TerminalHeader';
import TypewriterText from './TypewriterText';
import './Timeline.css';
import './Experience.css';

const EXPERIENCES = [
  {
    date: 'February 2024 — July 2026',
    title: 'Cybersecurity Technical Team Member',
    subtitle: 'GeeksforGeeks KIIT Student Chapter',
    description:
      'Participated in CTF competitions, security research, technical workshops, and community events to promote cybersecurity awareness.',
  },
  {
    date: 'April 2026 — June 2026',
    title: 'Frontend & Cybersecurity Analyst Internship',
    subtitle: 'Ayudyog MetaspeQ',
    description:
      'Gained hands-on industry experience working on real-world projects. Applied technical skills in a professional environment, contributing to development and security initiatives.',
  },
  {
    date: 'July 2026 — Present',
    title: 'Cybersecurity Lead',
    subtitle: 'GeeksforGeeks KIIT Student Chapter',
    description:
      'Leading the cybersecurity domain, orchestrating CTF events, hosting technical sessions, and mentoring student members in offensive and defensive security practices.',
  },
];

export default function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <div className="section-header reveal">
          <TerminalHeader command="git log --oneline --graph" />
          <p className="section-label">// Professional Growth</p>
          <h2 className="section-title">
            <TypewriterText text="Experience" tag="span" />
          </h2>
          <p className="section-subtitle">
            Hands-on industry experience and professional contributions.
          </p>
        </div>

        <div className="experience-timeline">
          {EXPERIENCES.map((item, index) => (
            <div
              key={item.title}
              className={`timeline-item reveal reveal-delay-${index + 1}`}
            >
              <div className="timeline-node" />
              <TiltCard className="timeline-card">
                <span className="timeline-date">{item.date}</span>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-subtitle">{item.subtitle}</p>
                <p className="timeline-desc">{item.description}</p>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

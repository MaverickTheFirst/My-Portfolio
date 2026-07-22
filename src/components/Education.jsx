import TiltCard from './TiltCard';
import TerminalHeader from './TerminalHeader';
import TypewriterText from './TypewriterText';
import './Timeline.css';
import './Education.css';

const EDUCATION = [
  {
    date: '2008 — 2024',
    title: 'Schooling',
    subtitle: 'The Future Foundation School',
    description:
      'Completed primary and secondary education with a strong foundation in science, mathematics, and technology. Developed early interest in computers and programming.',
  },
  {
    date: '2024 — 2028',
    title: 'B.Tech in CSE',
    subtitle: 'Kalinga Institute of Industrial Technology (KIIT)',
    description:
      'Pursuing a Bachelor\'s degree in CSE. Active member of the GeeksforGeeks KIIT Student Chapter — Cybersecurity Department. Participating in CTFs, hackathons, and tech events.',
  },
];

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <div className="section-header reveal">
          <TerminalHeader command="cat /etc/academic_record" />
          <p className="section-label">// Academic Journey</p>
          <h2 className="section-title">
            <TypewriterText text="Education" tag="span" />
          </h2>
          <p className="section-subtitle">
            My academic foundation in science, technology, and computer science.
          </p>
        </div>

        <div className="experience-timeline">
          {EDUCATION.map((item, index) => (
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

import { useEffect, useRef, useState } from 'react';
import { Container } from 'react-bootstrap';
import AppButton from '../AppButton/AppButton';

const Hero = (): JSX.Element => {
  const heroImageUrl = `${import.meta.env.BASE_URL}hero-field.webp`;
  const aboutRef = useRef<HTMLDivElement>(null);
  const [aboutOpen, setAboutOpen] = useState(false);

  useEffect(() => {
    if (!aboutOpen) return;

    const closeIfOutside = (event: PointerEvent): void => {
      if (aboutRef.current && !aboutRef.current.contains(event.target as Node)) {
        setAboutOpen(false);
      }
    };

    document.addEventListener('pointerdown', closeIfOutside);
    return () => document.removeEventListener('pointerdown', closeIfOutside);
  }, [aboutOpen]);

  return (
    <section
      id="home"
      className="position-relative min-vh-100 text-light hero-section"
      style={{
        paddingTop: '9.8rem',
        paddingBottom: '6rem',
        backgroundImage:
          `linear-gradient(180deg, rgba(177, 185, 196, 0.35) 0%, rgb(0, 0, 0) 100%), url("${heroImageUrl}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <Container fluid className="mx-auto px-0" style={{ width: 'min(97%, 1500px)' }}>
        <div className="d-flex flex-column h-100">
          <div className="d-flex flex-column align-items-start hero-content-main">
            <h1
              className="m-0 fw-bold text-white"
              style={{
                fontSize: 'clamp(2.25rem, 7vw, 6rem)',
                lineHeight: '0.96',
                letterSpacing: '0.08em'
              }}
            >
              SOFTWARE
              <br />
              <span className="text-black">ENGINEER</span>
            </h1>
            <p
              className="mb-0 mt-3 fw-semibold"
              style={{
                maxWidth: '65rem',
                color: '#f1f5f9',
                fontSize: 'clamp(1rem, 1.6vw, 2rem)',
                lineHeight: 1.52,
                letterSpacing: '0.08em'
              }}
            >
              <span className="d-inline-block hero-intro-first-line">
                Current Junior @ USC Studying Computer Science + Business Administration.
              </span>
              <br />
              Passionate about <span style={{ color: '#22c55e' }}> Software </span> and <span style={{ color: '#22c55e' }}> Agriculture</span> and <span style={{ color: '#22c55e' }}> Finance</span>.
              <br />
              Developing <span style={{ color: '#22c55e' }}> Full-Stack Applications</span>, <span style={{ color: '#22c55e' }}> Machine Learning</span>, and <span style={{ color: '#22c55e' }}> AI Tools + Automations</span>.
              <br />
              To Help Improve <span style={{ color: '#22c55e' }}>Business Operations</span> and Provide <span style={{ color: '#22c55e' }}>Useful Insights</span>.
            </p>
            <div className="d-flex flex-wrap gap-3 mt-4 pt-1">
              <AppButton
                title="CONTACT"
                href="#contact"
                className="rounded-pill fw-bold"
                action="open_contact_section"
                style={{
                  minWidth: '6.9rem',
                  border: '1px solid rgba(255,255,255,0.72)',
                  background: 'rgba(255,255,255,0.04)',
                  color: '#fff',
                  fontSize: '0.95rem',
                  letterSpacing: '0.08em',
                  padding: '0.55rem 1.3rem'
                }}
              />
              <AppButton
                title="VIEW WORK"
                href="#projects"
                className="rounded-pill fw-bold"
                action="open_projects_section"
                style={{
                  minWidth: '6.9rem',
                  border: '1px solid rgba(255,255,255,0.72)',
                  background: 'rgba(255,255,255,0.04)',
                  color: '#fff',
                  fontSize: '0.95rem',
                  letterSpacing: '0.08em',
                  padding: '0.55rem 1.3rem'
                }}
              />
            </div>
          </div>

          <div
            ref={aboutRef}
            className={`mt-4 align-self-start text-start hero-about-block hero-about-popup${aboutOpen ? ' is-open' : ''}`}
          >
            <button
              type="button"
              className="hero-about-trigger rounded-pill fw-bold"
              aria-expanded={aboutOpen}
              aria-controls="hero-about-card"
              onClick={() => {
                if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                  return;
                }
                setAboutOpen((open) => !open);
              }}
            >
              MORE ABOUT ME
            </button>
            <div id="hero-about-card" className="hero-about-card" role="tooltip">
              <h2 className="mb-2" style={{ fontSize: '1.35em', letterSpacing: '0.06em' }}>
                More About Me:
              </h2>
              <ul className="mb-0 hero-about-list">
                <li>
                  Fourth-generation farmer from <span style={{ color: '#22c55e' }}>Jalisco</span>, Mexico
                </li>
                <li>
                  Making <span style={{ color: '#22c55e' }}>agriculture</span> more sustainable and efficient
                </li>
                <li>
                  Investing in <span style={{ color: '#22c55e' }}>undervalued</span> and{' '}
                  <span style={{ color: '#22c55e' }}>high-risk</span> stocks
                </li>
                <li>
                  Cooking, <span style={{ color: '#22c55e' }}>eating</span>, and trying new restaurants
                </li>
                <li>
                  <span style={{ color: '#22c55e' }}>Strategy games</span> like Rainbow Six Siege and Monopoly
                </li>
                <li>2:00am business ideas with friends</li>
                <li>
                  Exploring the <span style={{ color: '#22c55e' }}>outdoors</span> and nature
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;

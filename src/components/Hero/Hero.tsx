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

  const keepCardOnScreen = (): void => {
    const card = aboutRef.current?.querySelector<HTMLElement>('.hero-about-card');
    const trigger = aboutRef.current?.querySelector<HTMLElement>('.hero-about-trigger');
    if (!card || !trigger) return;

    card.style.marginLeft = '0px';
    card.style.top = '';
    card.style.bottom = '';
    card.style.maxHeight = '';
    card.style.overflowY = '';

    window.requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const viewportWidth = Math.min(
        window.innerWidth,
        document.documentElement.clientWidth,
        window.visualViewport?.width ?? window.innerWidth
      );
      const viewportHeight = Math.min(
        window.innerHeight,
        window.visualViewport?.height ?? window.innerHeight
      );
      const pad = 12;
      let shift = 0;
      if (rect.right > viewportWidth - pad) {
        shift -= rect.right - (viewportWidth - pad);
      }
      if (rect.left + shift < pad) {
        shift += pad - (rect.left + shift);
      }
      card.style.marginLeft = `${shift}px`;

      const triggerRect = trigger.getBoundingClientRect();
      const spaceBelow = viewportHeight - triggerRect.bottom - pad;
      const spaceAbove = triggerRect.top - pad;
      const opensBelow = viewportWidth < 992;
      if (opensBelow && rect.height > spaceBelow && spaceAbove > spaceBelow) {
        card.style.top = 'auto';
        card.style.bottom = 'calc(100% + 0.7rem)';
      }

      const placed = card.getBoundingClientRect();
      const available = viewportHeight - pad * 2;
      if (placed.height > available) {
        card.style.maxHeight = `${available}px`;
        card.style.overflowY = 'auto';
      }
      if (placed.top < pad) {
        card.style.top = `${pad - triggerRect.top}px`;
        card.style.bottom = 'auto';
      }
    });
  };

  useEffect(() => {
    if (!aboutOpen) return;
    keepCardOnScreen();
    window.addEventListener('resize', keepCardOnScreen);
    return () => window.removeEventListener('resize', keepCardOnScreen);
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
                Computer Science & Business Administration Senior{' '}
                <span className="hero-usc-affiliation">
                  @ <span className="hero-usc-mark">USC</span>
                </span>
              </span>
              <br />
              Passionate about <span style={{ color: '#22c55e' }}> Software </span> and <span style={{ color: '#22c55e' }}> Agriculture</span> and <span style={{ color: '#22c55e' }}> Finance</span>.
              <br />
              Developing <span style={{ color: '#22c55e' }}> Full-Stack Applications</span>, <span style={{ color: '#22c55e' }}> Machine Learning</span>, and <span style={{ color: '#22c55e' }}> AI Tools + Automations</span>.
              <br />
              To Help Improve <span style={{ color: '#22c55e' }}>Business Operations</span> and Provide <span style={{ color: '#22c55e' }}>Useful Insights</span>.
            </p>
            <div className="d-flex flex-wrap align-items-center gap-3 mt-4 pt-1 hero-cta-row">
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
              <div
                ref={aboutRef}
                className={`hero-about-block hero-about-popup${aboutOpen ? ' is-open' : ''}`}
                onMouseEnter={keepCardOnScreen}
                onFocus={keepCardOnScreen}
              >
                <AppButton
                  title="ABOUT ME"
                  className="hero-about-trigger rounded-pill fw-bold"
                  action="toggle_about_me"
                  aria-expanded={aboutOpen}
                  aria-controls="hero-about-card"
                  style={{
                    minWidth: '6.9rem',
                    border: '1px solid rgba(255,255,255,0.72)',
                    background: 'rgba(255,255,255,0.04)',
                    color: '#fff',
                    fontSize: '0.95rem',
                    letterSpacing: '0.08em',
                    padding: '0.55rem 1.3rem'
                  }}
                  onClick={() => {
                    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                      return;
                    }
                    setAboutOpen((open) => !open);
                  }}
                />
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
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;

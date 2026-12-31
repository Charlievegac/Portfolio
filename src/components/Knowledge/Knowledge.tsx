import { useEffect, useMemo, useRef, useState } from 'react';
import { Badge, Container } from 'react-bootstrap';

interface SkillCard {
  id: string;
  title: string;
  description: string;
  tags: string[];
}

const PROJECT_ORG_TAGS = new Set(['AGROV', 'CHADI', 'Citadel', 'USC FCCCHR']);

const skillCards: SkillCard[] = [
  {
    id: 'card-01',
    title: 'Full-Stack Development',
    description: 'Building full-stack applications with Python, React.js, Django, and Git.',
    tags: ['Python', 'React.js', 'Django', 'Git', 'Full-stack Development', 'AGROV', 'CHADI']
  },
  {
    id: 'card-02',
    title: 'AI Tools & Automation',
    description: 'Using AI Tools, LLM Skills Development, RAG, MCPs, Machine Learning, and Claude.',
    tags: ['AI Tools', 'RAG', 'MCPs', 'Claude', 'Machine Learning', 'CHADI', 'AGROV']
  },
  {
    id: 'card-03',
    title: 'Backend & API Design',
    description:
      'Designing REST API endpoints for authentication, simulated trades, and portfolio tracking.',
    tags: ['Python', 'Django', 'Flask', 'MySQL', 'API Design', 'AGROV', 'CHADI', 'Citadel']
  },
  {
    id: 'card-04',
    title: 'Frontend Development',
    description:
      'Building interfaces with React.js and designing with Figma, using Cursor and Claude, Git, and MCPs.',
    tags: ['React.js', 'Figma', 'Cursor and Claude', 'Git', 'AGROV']
  },
  {
    id: 'card-05',
    title: 'Data Analytics',
    description:
      'Working with MySQL and Machine Learning, fetching stock prices, and validating flow and hydrostatic tests.',
    tags: ['MySQL', 'Machine Learning', 'Python', 'AGROV', 'USC FCCCHR', 'Citadel']
  },
  {
    id: 'card-06',
    title: 'Documentation',
    description:
      'Developed the skill to document software requirements, from user cases, to the requirements, to the changes and tasks needed to be completed in agile development.',
    tags: ['Microsoft 365']
  }
];

const Knowledge = (): JSX.Element => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const repeatedCards = useMemo(
    () => Array.from({ length: 10 }, () => skillCards).flat(),
    []
  );

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const onScroll = (): void => {
      const firstCard = viewport.firstElementChild as HTMLElement | null;
      if (!firstCard) return;
      const step = firstCard.offsetWidth + 12;
      const rawIndex = Math.round(viewport.scrollLeft / step);
      const normalized = ((rawIndex % skillCards.length) + skillCards.length) % skillCards.length;
      setActiveIndex(normalized);
    };

    viewport.addEventListener('scroll', onScroll);
    return () => viewport.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="knowledge" className="text-light" style={{ background: '#000000', paddingTop: '6rem', paddingBottom: '6rem' }}>
      <Container fluid className="mx-auto" style={{ width: 'min(97%, 1500px)' }}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2
            className="fw-bold mb-0"
            style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', letterSpacing: '0.18em' }}
          >
            WHAT I CAN DO
          </h2>
        </div>

        <div
          ref={viewportRef}
          className="d-flex overflow-auto pb-3"
          style={{
            gap: '0.75rem',
            scrollSnapType: 'x mandatory',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            cursor: 'grab'
          }}
          aria-label="Knowledge cards scroller"
        >
          {repeatedCards.map((card, index) => (
            <article
              key={`${card.id}-${index}`}
              className="h-100 d-flex flex-column flex-shrink-0 knowledge-card"
              style={{
                width: 'min(31%, 23rem)',
                minHeight: '22.5rem',
                padding: '1rem 0.9rem',
                borderRadius: '1.1rem',
                border: '1px solid rgba(220,220,220,0.42)',
                background:
                  'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.08) 100%)',
                backdropFilter: 'blur(4px)',
                WebkitBackdropFilter: 'blur(4px)',
                boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1), 0 6px 30px rgba(0,0,0,0.4)',
                scrollSnapAlign: 'start'
              }}
            >
              <h3
                className="mb-2 fw-bold"
                style={{
                  color: '#22c55e',
                  fontSize: 'clamp(1.1rem, 1.3vw, 1.5rem)',
                  letterSpacing: '0.05em'
                }}
              >
                {card.title}
              </h3>
              <p
                className="mb-3"
                style={{
                  color: '#e2e8f0',
                  fontSize: 'clamp(0.82rem, 0.95vw, 1rem)',
                  lineHeight: 1.45,
                  letterSpacing: '0.03em'
                }}
              >
                {card.description}
              </p>
              <div className="d-flex flex-wrap gap-2 mt-auto">
                {card.tags.map((tag) => {
                  const isProjectOrgTag = PROJECT_ORG_TAGS.has(tag);
                  return (
                    <Badge
                      key={`${card.id}-${index}-${tag}`}
                      bg="secondary"
                      className={`rounded-pill fw-medium${isProjectOrgTag ? ' knowledge-tag-org' : ''}`}
                      style={{
                        background: isProjectOrgTag
                          ? 'rgba(34, 197, 94, 0.22)'
                          : 'rgba(148,163,184,0.34)',
                        color: isProjectOrgTag ? '#22c55e' : '#e5e7eb',
                        fontSize: '0.68rem',
                        letterSpacing: '0.05em',
                        padding: '0.28rem 0.55rem'
                      }}
                    >
                      {tag}
                    </Badge>
                  );
                })}
              </div>
            </article>
          ))}
        </div>

        <div className="d-flex justify-content-center mt-3 gap-2">
          {skillCards.map((card, index) => (
            <span
              key={card.id}
              className="rounded-pill"
              style={{
                width: '2rem',
                height: '0.24rem',
                background: index === activeIndex ? '#ffffff' : 'rgba(255,255,255,0.35)',
                transition: 'background 160ms ease'
              }}
            />
          ))}
        </div>
        <style>
          {`
            #knowledge [aria-label="Knowledge cards scroller"]::-webkit-scrollbar {
              display: none;
            }
          `}
        </style>
      </Container>
    </section>
  );
};

export default Knowledge;

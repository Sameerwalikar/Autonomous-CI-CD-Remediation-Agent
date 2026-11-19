import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { AutoRemedMark } from '../../components/SyntraHero/SyntraHero';
import PhotoDeck, { type DeckPhoto } from '../../components/PhotoDeck/PhotoDeck';
import overallArchImg from '../../assets/overall_architecture.png';
import ciFailureImg from '../../assets/ci_failure.png';
import prReviewImg from '../../assets/pr_review.png';
import './ArchitecturePage.css';

const ARCHITECTURE_DECK: DeckPhoto[] = [
  {
    src: overallArchImg,
    title: 'System Architecture',
    place: 'How the entire remediation platform works',
    note: 'Explore the event-driven architecture connecting GitHub webhooks, repository intelligence, LangGraph agents, persistent memory, and automated repair workflows.',
  },
  {
    src: ciFailureImg,
    title: 'Autonomous CI Remediation',
    place: 'From failed build to fix pull request',
    note: 'Follow how a failed GitHub Actions workflow triggers log collection, repository-aware diagnosis, safety checks, and AI-generated repair pull requests.',
  },
  {
    src: prReviewImg,
    title: 'Intelligent PR Review',
    place: 'Review changes before they reach production',
    note: 'Understand how code changes are evaluated using structural context, blast-radius analysis, scored reviews, and human-controlled remediation decisions.',
  },
];

export default function ArchitecturePage() {
  const navigate = useNavigate();

  return (
    <main className="arch-page">
      <div className="arch-page__bg-grid" aria-hidden="true" />
      <div className="arch-page__glow" aria-hidden="true" />

      <header className="arch-header">
        <nav className="arch-nav" aria-label="Architecture navigation">
          <button
            type="button"
            onClick={() => navigate('/')}
            aria-label="AutoRemed home"
            className="arch-nav__brand"
          >
            <AutoRemedMark className="size-8 sm:size-9" />
            <div className="arch-nav__brand-text">
              <span className="arch-nav__title">AutoRemed</span>
              <span className="arch-nav__subtitle">Autonomous CI/CD Agent</span>
            </div>
          </button>

          <div className="arch-nav__links">
            <button
              type="button"
              className="arch-nav__btn"
              onClick={() => navigate('/about')}
            >
              <ArrowLeft className="size-4" strokeWidth={1.8} aria-hidden />
              <span>About</span>
            </button>
            <button
              type="button"
              className="arch-nav__btn arch-nav__btn--primary"
              onClick={() => navigate('/')}
            >
              <Home className="size-4" strokeWidth={1.8} aria-hidden />
              <span>Home</span>
            </button>
          </div>
        </nav>
      </header>

      <section className="arch-hero">
        <div className="arch-hero__content">
          <div className="arch-hero__badge">
            <span className="arch-hero__badge-dot" aria-hidden="true" />
            SYSTEM ARCHITECTURE
          </div>
          <h1 className="arch-hero__title">
            TECHNICAL <span className="arch-hero__title-accent">BLUEPRINTS</span>
          </h1>
          <p className="arch-hero__subtitle">
            Explore the architecture behind our autonomous DevOps engine, from failure detection and repository intelligence to AI-driven remediation.
          </p>
        </div>
      </section>

      <section className="arch-deck-section" aria-label="Architecture diagrams">
        <PhotoDeck
          photos={ARCHITECTURE_DECK}
          heading="System Blueprints"
        />
      </section>
    </main>
  );
}

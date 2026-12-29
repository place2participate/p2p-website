import { useEffect, useState, type ReactNode } from "react";

type OpenMenu = "sector" | "age" | null;

interface DropdownMenuProps {
  id: Exclude<OpenMenu, null>;
  label: string;
  isOpen: boolean;
  onToggle: (id: Exclude<OpenMenu, null>) => void;
  children: ReactNode;
}

function Icon({ children }: { children: string }) {
  return (
    <span className="material-symbols-outlined" aria-hidden="true">
      {children}
    </span>
  );
}

function BrandMark() {
  return (
    <div className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 120 96">
        <path d="M12 62V20h18c9 0 14 5 14 13s-5 13-14 13h-9v16H12Zm9-24h8c4 0 6-2 6-5s-2-5-6-5h-8v10Z" />
        <path d="M47 32c0-9 7-14 16-14s15 5 15 13c0 7-4 11-14 18l-7 5h21v8H46v-7l14-11c6-5 9-8 9-13 0-4-3-6-7-6s-7 3-7 7h-8Z" />
        <path d="M83 62V20h18c9 0 14 5 14 13s-5 13-14 13h-9v16h-9Zm9-24h8c4 0 6-2 6-5s-2-5-6-5h-8v10Z" />
        <path d="M12 68h90v-5l13 8-13 8v-5H12v-6Z" />
      </svg>
    </div>
  );
}

function SearchForm({ className = "" }: { className?: string }) {
  return (
    <form className={`search-form ${className}`} role="search">
      <input
        type="search"
        aria-label="Search opportunities"
        placeholder="Search opportunities"
      />
      <button type="submit" aria-label="Submit search">
        <Icon>search</Icon>
      </button>
    </form>
  );
}

function DropdownMenu({
  id,
  label,
  isOpen,
  onToggle,
  children,
}: DropdownMenuProps) {
  const menuId = `nav-${id}-menu`;

  return (
    <div className="dropdown">
      <button
        className="nav-link dropdown-trigger"
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => onToggle(id)}
      >
        {label}
        <Icon>expand_more</Icon>
      </button>
      <ul className="dropdown-menu" id={menuId} hidden={!isOpen}>
        {children}
      </ul>
    </div>
  );
}

function Header() {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  function toggleMenu(id: Exclude<OpenMenu, null>) {
    setOpenMenu((currentMenu) => (currentMenu === id ? null : id));
  }

  return (
    <header className="site-header">
      <div className="header-brand-row page-container">
        <a className="brand-link" href="#top">
          <BrandMark />
          <span className="brand-copy">
            <span className="brand-name">Place 2 Participate</span>
            <span className="brand-tagline">
              Every person has something to give
            </span>
          </span>
        </a>

        <div className="header-actions">
          <span className="focus-badge">
            <Icon>award_star</Icon>
            Under 14s • Bronze DofE
          </span>
          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
          >
            <Icon>{isMobileMenuOpen ? "close" : "menu"}</Icon>
          </button>
        </div>
      </div>

      <div className="desktop-nav-row page-container">
        <nav className="primary-nav" aria-label="Primary navigation">
          <DropdownMenu
            id="sector"
            label="Sector"
            isOpen={openMenu === "sector"}
            onToggle={toggleMenu}
          >
            <li>
              <a href="#who-we-are">Nature &amp; Outdoors</a>
            </li>
            <li>
              <a href="#who-we-are">Animals</a>
            </li>
            <li>
              <a href="#who-we-are">Environment</a>
            </li>
            <li>
              <a href="#who-we-are">Remote</a>
            </li>
            <li>
              <a href="#who-we-are">Caring for Others</a>
            </li>
            <li>
              <a href="#who-we-are">Practical</a>
            </li>
            <li>
              <a href="#who-we-are">Fundraising</a>
            </li>
          </DropdownMenu>
          <DropdownMenu
            id="age"
            label="Age"
            isOpen={openMenu === "age"}
            onToggle={toggleMenu}
          >
            <li>
              <a href="#who-we-are">Under 14s (Bronze DofE)</a>
            </li>
            <li>
              <a href="#who-we-are">14 to 16 years</a>
            </li>
          </DropdownMenu>
          <a className="nav-link" href="#who-we-are">
            SEND
          </a>
          <a className="nav-link" href="#contact">
            Contact Us
          </a>
        </nav>
        <SearchForm className="desktop-search" />
      </div>

      <div
        className="mobile-nav-drawer page-container"
        id="mobile-nav-drawer"
        hidden={!isMobileMenuOpen}
      >
        <SearchForm />
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <a href="#who-we-are">
            Sector: Animals, Environment, Remote, Caring, Practical,
            Fundraising
          </a>
          <a href="#who-we-are">Age</a>
          <a href="#who-we-are">SEND</a>
          <a href="#contact">Contact Us</a>
        </nav>
      </div>
    </header>
  );
}

function VideoCard({
  isPlaying,
  onTogglePlayback,
}: {
  isPlaying: boolean;
  onTogglePlayback: () => void;
}) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    const timer = window.setInterval(() => {
      setSeconds((currentSeconds) => (currentSeconds + 1) % 76);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = String(seconds % 60).padStart(2, "0");
  const formattedTime = `${minutes}:${remainingSeconds} / 1:15`;

  return (
    <div className="video-card">
      <img
        className="video-image"
        src="https://lh3.googleusercontent.com/aida/ALJJyrApOvuJvWM7zWegV_0w0A3hJdO6rg2YRCODZONS1-2GYcDTSldDTMfmeqhRBDMibFVhkC0XjiAjLtM2DMt-NoW10jasYcw_imPIldWOU4R6wuKadT9CerrDnj-Li639u-AcZwmCZSsldDDFPG_h24Z10IsRsjPv2r6DgA9cQxOd2eDF60VVajnfLyH_ALPJVIaH4LYKhhudm4YB76BSJPuzwVVgdCfr81hYOoJ8EU1nk9KfKeNXVjcZrt1AbMEuXo_aiIL98w"
        alt="Young volunteers under 14 caring for rabbits and tending a community garden with an adult mentor"
      />
      <button
        className="video-center-play"
        type="button"
        aria-label={
          isPlaying ? "Pause introduction video" : "Play introduction video"
        }
        aria-pressed={isPlaying}
        onClick={onTogglePlayback}
      >
        <span className="play-ring" />
        <span className="center-play-icon">
          <Icon>{isPlaying ? "pause" : "play_arrow"}</Icon>
        </span>
      </button>
      <div className="video-controls">
        <span className="video-time" aria-live="polite">
          {formattedTime}
        </span>
        <progress
          className="video-progress"
          value={seconds}
          max={75}
          aria-label="Video progress"
        />
        <span className="closed-captions">CC</span>
      </div>
    </div>
  );
}

function Hero({
  isPlaying,
  onTogglePlayback,
}: {
  isPlaying: boolean;
  onTogglePlayback: () => void;
}) {
  return (
    <section className="hero" aria-label="Introduction video">
      <div className="hero-content page-container">
        <div className="hero-copy">
          <span className="announcement">
            <Icon>accessibility_new</Icon>
            Coming soon • Inclusive SEND Volunteering
          </span>
          <h1>
            Every person has <span>something to give.</span>
          </h1>
          <p>
            A place dedicated to finding opportunities to volunteer for young
            people under 14 — whatever your age, whatever your skills, you can
            still help.
          </p>
          <div className="hero-actions">
            <button
              className="button button-primary"
              type="button"
              aria-pressed={isPlaying}
              onClick={onTogglePlayback}
            >
              <Icon>{isPlaying ? "pause" : "play_arrow"}</Icon>
              {isPlaying ? "Pause story" : "Watch our story"}
            </button>
            <a className="button button-secondary" href="#who-we-are">
              Who we are
            </a>
          </div>
        </div>
        <div className="hero-video">
          <VideoCard
            isPlaying={isPlaying}
            onTogglePlayback={onTogglePlayback}
          />
        </div>
      </div>
    </section>
  );
}

const focusAreas = [
  "Animals",
  "Environment",
  "Remote",
  "Caring for Others",
  "Practical",
  "Fundraising",
] as const;

function StorySection() {
  return (
    <section
      className="story-section page-container"
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
    >
      <div className="story-copy">
        <span className="section-label">Our Story</span>
        <h2 id="who-we-are-heading">Who we are</h2>
        <p>
          Place 2 Participate is a place dedicated to finding opportunities to
          volunteer. Whatever your age, whatever your skills, you can still help
          — because every person has something to give.
        </p>
        <p className="muted-copy">
          The idea for this charity comes from a young person who has
          neurodiversity, is 13, and couldn&apos;t find any suitable volunteering
          opportunities. Our first focus will be under 14s doing their Bronze
          Duke of Edinburgh Award. Come back to check our progress.
        </p>
      </div>

      <aside className="focus-card">
        <h3>First Focus: Under 14s</h3>
        <p>
          Designed around neurodiversity, clear guidance, and supportive mentors
          for Bronze Duke of Edinburgh volunteers.
        </p>
        <ul className="focus-area-list" aria-label="Volunteering areas">
          {focusAreas.map((area) => (
            <li key={area}>{area}</li>
          ))}
        </ul>
      </aside>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-content page-container">
        <div className="footer-brand">
          <span className="footer-mark">P2P</span>
          <span>Place 2 Participate — Coming soon</span>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#top">Home</a>
          <a href="#who-we-are">Who We Are</a>
          <a href="#who-we-are">SEND</a>
          <a href="mailto:hello@place2participate.org">Contact Us</a>
        </nav>
      </div>
    </footer>
  );
}

export function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const togglePlayback = () => setIsPlaying((playing) => !playing);

  return (
    <>
      <Header />
      <main id="top">
        <Hero isPlaying={isPlaying} onTogglePlayback={togglePlayback} />
        <StorySection />
      </main>
      <SiteFooter />
    </>
  );
}

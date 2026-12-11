import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Command,
  Menu,
  Search,
  X,
} from "lucide-react";
import { faculties } from "@/data/site";
import { readJson, writeJson } from "@/lib/api";

const topLinks = ["Portal", "Admissions", "Library", "Alumni", "Contact"];

export function Crest({ small = false }: { small?: boolean }) {
  return (
    <Link
      to="/"
      className={`brand ${small ? "brand-small" : ""}`}
      aria-label="SACT home"
    >
      <span className="crest">
        <span>SA</span>
        <i>✦</i>
      </span>
      {!small && (
        <span className="brand-wordmark">
          <strong>SILVER-AUTUMN</strong>
          <small>COLLEGE OF TECHNOLOGY</small>
        </span>
      )}
    </Link>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [menu, setMenu] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const searchInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMenu("");
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    if (searchOpen) searchInput.current?.focus();
  }, [searchOpen]);
  useEffect(() => {
    if (searchOpen)
      setRecentSearches(readJson<string[]>("sact-recent-searches", []));
  }, [searchOpen]);
  useEffect(() => {
    if (!searchOpen) return;
    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const dialog = document.querySelector<HTMLElement>(".search-dialog");
      const focusable = dialog?.querySelectorAll<HTMLElement>(
        "button:not(:disabled), input, a[href]",
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", trapFocus);
    return () => window.removeEventListener("keydown", trapFocus);
  }, [searchOpen]);
  const rememberSearch = (term: string) => {
    const searches = [
      term.trim(),
      ...recentSearches.filter((item) => item !== term.trim()),
    ].slice(0, 5);
    setRecentSearches(searches);
    writeJson("sact-recent-searches", searches);
  };

  const nav = [
    { label: "Faculties & Programs", href: "/faculties", mega: true },
    {
      label: "Admissions",
      href: "/admissions",
      menu: [
        "Entry requirements",
        "Application timeline",
        "Tuition & scholarships",
        "How to apply",
      ],
    },
    {
      label: "Research",
      href: "/research",
      menu: ["Research centres", "Publications", "Innovation hub"],
    },
    {
      label: "Campus Life",
      href: "/campus-life",
      menu: ["Housing & dining", "Clubs & societies", "Sports & wellbeing"],
    },
    {
      label: "About",
      href: "/about",
      menu: ["Our history", "Leadership", "Alumni", "Visit SACT"],
    },
  ];

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="utility-bar">
        <div className="utility-inner">
          <div className="utility-links">
            {topLinks.map((item) => (
              <Link
                key={item}
                to={
                  item === "Portal"
                    ? "/portal"
                    : item === "Admissions"
                      ? "/admissions"
                      : item === "Alumni"
                        ? "/alumni"
                        : "/about"
                }
              >
                {item}
              </Link>
            ))}
          </div>
          <div className="utility-contact">
            <span>+234 805 440 1996</span>
            <span className="utility-divider">|</span>
            <span>hello@sact.edu.ng</span>
            <Link className="utility-apply" to="/admissions">
              Apply now <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
      <header className="site-header" onMouseLeave={() => setMenu("")}>
        <div className="header-inner">
          <Crest />
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map((item) => (
              <div
                className="nav-item"
                key={item.label}
                onMouseEnter={() => setMenu(item.label)}
                onFocus={() => setMenu(item.label)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    const firstLink =
                      event.currentTarget.querySelector<HTMLElement>(
                        ".mega-menu a, .nav-popover a",
                      );
                    if (firstLink) {
                      event.preventDefault();
                      firstLink.focus();
                    }
                  }
                  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                    const links = [
                      ...document.querySelectorAll<HTMLElement>(
                        ".desktop-nav > .nav-item > a, .desktop-nav > .nav-portal",
                      ),
                    ];
                    const currentIndex = links.indexOf(
                      event.currentTarget.querySelector("a")!,
                    );
                    const nextIndex =
                      (currentIndex +
                        (event.key === "ArrowRight" ? 1 : links.length - 1)) %
                      links.length;
                    event.preventDefault();
                    links[nextIndex]?.focus();
                  }
                }}
              >
                <Link
                  to={item.href}
                  aria-expanded={menu === item.label}
                  onClick={() => setMenu(menu === item.label ? "" : item.label)}
                >
                  {item.label}
                  {(item.mega || item.menu) && <ChevronDown size={14} />}
                </Link>
                {menu === item.label && item.mega && (
                  <div
                    className="mega-menu"
                    role="region"
                    aria-label="Faculties and programs"
                  >
                    <div className="mega-heading">
                      <span className="eyebrow">DISCOVER YOUR FIELD</span>
                      <Link to="/faculties">
                        All faculties <ArrowRight size={14} />
                      </Link>
                    </div>
                    <div className="mega-columns">
                      {faculties.map((faculty) => (
                        <div key={faculty.slug}>
                          <Link
                            className="mega-title"
                            to="/faculties/$slug"
                            params={{ slug: faculty.slug }}
                          >
                            {faculty.name}
                          </Link>
                          {faculty.programs.map((program) => (
                            <Link
                              key={program}
                              className="mega-program"
                              to="/faculties/$slug"
                              params={{ slug: faculty.slug }}
                            >
                              {program}
                            </Link>
                          ))}
                        </div>
                      ))}
                      <Link
                        className="mega-feature"
                        to="/faculties/$slug"
                        params={{ slug: "computing" }}
                      >
                        <img
                          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80"
                          alt=""
                        />
                        <span>
                          <b>Ideas become impact.</b>
                          <small>
                            Explore our featured programs{" "}
                            <ArrowRight size={13} />
                          </small>
                        </span>
                      </Link>
                    </div>
                  </div>
                )}
                {menu === item.label && item.menu && (
                  <div className="nav-popover">
                    {item.menu.map((entry) => (
                      <Link key={entry} to={item.href}>
                        {entry}
                        <ArrowRight size={13} />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link className="nav-portal" to="/portal">
              Portal <ArrowRight size={14} />
            </Link>
          </nav>
          <button
            className="header-search"
            aria-label="Open search"
            onClick={() => setSearchOpen(true)}
          >
            <Search size={17} />
            <span>Search SACT</span>
            <kbd>
              <Command size={11} /> K
            </kbd>
          </button>
          <button
            className="mobile-menu-button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
        {mobileOpen && (
          <div className="mobile-drawer">
            <button
              className="mobile-search"
              onClick={() => {
                setSearchOpen(true);
                setMobileOpen(false);
              }}
            >
              <Search size={18} /> Search programs, people and more
            </button>
            {nav.map((item) => (
              <details key={item.label}>
                <summary>
                  {item.label}
                  <ChevronDown size={15} />
                </summary>
                <Link to={item.href} onClick={() => setMobileOpen(false)}>
                  Explore {item.label}
                </Link>
              </details>
            ))}
            <Link
              to="/portal"
              className="button button-primary"
              onClick={() => setMobileOpen(false)}
            >
              Portal access <ArrowRight size={15} />
            </Link>
          </div>
        )}
      </header>
      <main id="main-content">{children}</main>
      <Footer />
      {searchOpen && (
        <div
          className="search-overlay"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
        >
          <section
            className="search-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Search SACT"
          >
            <div className="search-field">
              <Search size={21} />
              <input
                ref={searchInput}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && query.trim()) {
                    rememberSearch(query);
                    window.location.href = `/search?q=${encodeURIComponent(query)}`;
                  }
                }}
                placeholder="What are you looking for?"
              />
              <button
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
              >
                <X size={19} />
              </button>
            </div>
            <div className="search-suggestions">
              <span className="eyebrow">
                {query ? "SUGGESTED RESULTS" : "POPULAR SEARCHES"}
              </span>
              {(query
                ? [
                    ...faculties.map((f) => f.name),
                    "Admissions and scholarships",
                    "Student portal",
                  ]
                    .filter(
                      (item) =>
                        item.toLowerCase().includes(query.toLowerCase()) ||
                        query.length > 1,
                    )
                    .slice(0, 5)
                : recentSearches.length
                  ? recentSearches
                  : [
                      "Computer Science",
                      "2026 admissions",
                      "Scholarships",
                      "Academic calendar",
                    ]
              ).map((item) => (
                <Link
                  key={item}
                  to="/search"
                  search={{ q: item }}
                  onClick={() => {
                    rememberSearch(item);
                    setSearchOpen(false);
                  }}
                >
                  <BookOpen size={16} />
                  <span>{item}</span>
                  <ArrowRight size={14} />
                </Link>
              ))}
              <Link
                className="search-all"
                to="/search"
                search={{ q: "all" }}
                onClick={() => setSearchOpen(false)}
              >
                View all search results <ArrowRight size={14} />
              </Link>
            </div>
            <div className="search-hint">
              <span>Search the SACT experience</span>
              <kbd>ESC</kbd>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Crest />
          <p>
            Knowledge with purpose.
            <br />
            Progress with people.
          </p>
          <div className="social-links">
            <a href="https://www.linkedin.com" aria-label="LinkedIn">
              in
            </a>
            <a href="https://www.instagram.com" aria-label="Instagram">
              ig
            </a>
            <a href="https://www.youtube.com" aria-label="YouTube">
              yt
            </a>
          </div>
        </div>
        <div className="footer-column">
          <span className="eyebrow">EXPLORE</span>
          <Link to="/faculties">Faculties & programs</Link>
          <Link to="/research">Research</Link>
          <Link to="/campus-life">Campus life</Link>
          <Link to="/alumni">Alumni community</Link>
        </div>
        <div className="footer-column">
          <span className="eyebrow">YOUR NEXT STEP</span>
          <Link to="/admissions">How to apply</Link>
          <Link to="/admissions">Tuition & scholarships</Link>
          <Link to="/portal">Student portal</Link>
          <Link to="/portal">Staff portal</Link>
          <Link to="/admin/login">Admin access</Link>
        </div>
        <div className="footer-column footer-contact">
          <span className="eyebrow">FIND YOUR WAY</span>
          <p>
            SACT Knowledge Way
            <br />
            Autumn Gardens, Ilaro
            <br />
            Ogun State, Nigeria
          </p>
          <a href="mailto:hello@sact.edu.ng">hello@sact.edu.ng</a>
          <a href="tel:+2348054401996">+234 805 440 1996</a>
        </div>
        <form
          className="newsletter"
          onSubmit={(e) => {
            e.preventDefault();
            setSubscribed(true);
          }}
        >
          <span className="eyebrow">NOTES FROM CAMPUS</span>
          <h3>A little SACT in your inbox.</h3>
          <p>Stories, events and opportunities from our community.</p>
          <div className="newsletter-field">
            <input
              type="email"
              placeholder="Your email address"
              required
              aria-label="Email address"
            />
            <button aria-label="Subscribe">
              <ArrowRight size={17} />
            </button>
          </div>
          {subscribed && (
            <small className="success-text">
              You're on the list. Thank you.
            </small>
          )}
        </form>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Silver-Autumn College of Technology</span>
        <span>Learn with purpose. Lead with distinction.</span>
        <a href="/about">Privacy · Accessibility</a>
      </div>
    </footer>
  );
}

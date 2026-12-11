import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  CirclePlay,
  Compass,
  GraduationCap,
  Landmark,
  Microscope,
  Quote,
  Search,
  Sparkles,
} from "lucide-react";
import { leadership } from "@/data/leadership";
import { campusAddress, faculties, newsSeed } from "@/data/site";
import { Link } from "@tanstack/react-router";
import { useBrowserJson } from "@/lib/use-browser-json";

export function HomePage() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [leaders] = useBrowserJson<(typeof leadership)[number][]>(
    "sact-leadership",
    leadership,
  );
  const [leader, setLeader] = useState<(typeof leadership)[number] | null>(
    null,
  );
  const slides = [
    {
      title: (
        <>
          Where innovation
          <br />
          meets <em>heritage.</em>
        </>
      ),
      sub: "A tradition of learning. A future of possibility.",
      image: "photo-1562774053-701939374585",
    },
    {
      title: (
        <>
          Build what
          <br />
          comes <em>next.</em>
        </>
      ),
      sub: "Learn by doing. Lead with purpose. Make a lasting difference.",
      image: "photo-1498243691581-b145c3f54a5a",
    },
    {
      title: (
        <>
          Your ambition
          <br />
          belongs <em>here.</em>
        </>
      ),
      sub: "Find your people, discover your potential, and shape the future.",
      image: "photo-1523050854058-8df90110c9f1",
    },
  ];
  return (
    <>
      <section className="hero">
        {slides.map((item, index) => (
          <div
            key={item.image}
            className={`hero-slide ${slide === index ? "active" : ""}`}
            style={{
              backgroundImage: `linear-gradient(90deg, rgba(42,8,15,.88) 0%, rgba(63,15,24,.66) 46%, rgba(30,18,20,.14) 100%), url(https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=2200&q=88)`,
            }}
          />
        ))}
        <div className="hero-content">
          <span className="eyebrow light-eyebrow">
            <i /> AN INDEPENDENT COLLEGE FOR THE CURIOUS
          </span>
          <h1>{slides[slide].title}</h1>
          <p>{slides[slide].sub}</p>
          <form
            className="hero-search"
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              window.location.href = `/search?q=${encodeURIComponent(String(data.get("q") || ""))}`;
            }}
          >
            <Search size={20} />
            <input
              name="q"
              placeholder="Search programs, faculties, people..."
              aria-label="Search programs, faculties and people"
            />
            <button aria-label="Search">
              <ArrowRight size={18} />
            </button>
          </form>
          <div className="hero-actions">
            <Link className="button button-gold" to="/admissions">
              Apply to SACT <ArrowRight size={16} />
            </Link>
            <Link className="button button-outline-light" to="/faculties">
              Explore programs <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className="hero-controls">
          <button
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play slides" : "Pause slides"}
          >
            {paused ? (
              <CirclePlay size={16} />
            ) : (
              <span className="pause-icon">Ⅱ</span>
            )}
            {paused ? "Play" : "Pause"}
          </button>
          <div className="hero-dots">
            {slides.map((s, i) => (
              <button
                key={s.image}
                aria-label={`Show slide ${i + 1}`}
                className={slide === i ? "is-active" : ""}
                onClick={() => setSlide(i)}
              />
            ))}
          </div>
          <span>
            0{slide + 1}
            <i>/</i>03
          </span>
        </div>
        {!paused && (
          <SlideTimer onNext={() => setSlide((slide + 1) % slides.length)} />
        )}
        <div className="hero-stamp">
          <span>EST.</span>
          <b>1996</b>
          <i>ILARO · NIGERIA</i>
        </div>
      </section>
      <section className="stats-strip">
        <div className="stats-inner">
          {[
            ["8,400+", "curious minds"],
            ["5", "distinct faculties"],
            ["42", "future-ready programs"],
            ["30", "years of excellence"],
          ].map(([value, label]) => (
            <div className="stat" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="section section-intro">
        <div className="intro-copy">
          <span className="eyebrow">A PLACE TO BECOME</span>
          <h2>
            More than a degree.
            <br />
            <em>A direction.</em>
          </h2>
        </div>
        <div className="intro-body">
          <p>
            At Silver-Autumn, learning reaches beyond the lecture hall. It
            happens in the workshop, in the field, in our studios and in the
            questions we ask together.
          </p>
          <Link className="text-link" to="/about">
            Get to know SACT <ArrowRight size={16} />
          </Link>
        </div>
        <div className="intro-image">
          <img
            src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1400&q=85"
            alt="Students gathering outside a sunlit campus building"
          />
          <span>Curiosity has a home here.</span>
        </div>
      </section>
      <section className="section leadership-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">PEOPLE WHO MOVE US FORWARD</span>
            <h2>
              Our <em>leadership.</em>
            </h2>
          </div>
          <Link className="text-link" to="/about">
            Meet the college <ArrowRight size={16} />
          </Link>
        </div>
        <div className="leader-featured">
          {leaders
            .filter((person) => person.featured)
            .map((person) => (
              <button
                key={person.name}
                className="leader-card"
                onClick={() => setLeader(person)}
              >
                <img
                  src={person.image}
                  alt={`Portrait of ${person.name}`}
                  loading="lazy"
                />
                <span className="leader-caption">
                  <small>{person.title}</small>
                  <strong>{person.name}</strong>
                  <i>
                    Read message <ArrowUpRight size={14} />
                  </i>
                </span>
              </button>
            ))}
        </div>
        <div className="leader-more">
          {leaders
            .filter((person) => !person.featured)
            .map((person) => (
              <button
                key={person.name}
                className="leader-mini"
                onClick={() => setLeader(person)}
              >
                <img src={person.image} alt="" loading="lazy" />
                <span>
                  <strong>{person.name}</strong>
                  <small>{person.title}</small>
                </span>
                <ArrowUpRight size={15} />
              </button>
            ))}
        </div>
      </section>
      <section className="section faculties-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FIND YOUR FIELD</span>
            <h2>
              Make room for <em>what if.</em>
            </h2>
          </div>
          <p>
            Five faculties. A hundred ways to follow a question
            <br className="desktop-only" /> and turn it into a meaningful
            career.
          </p>
        </div>
        <div className="faculty-grid">
          {faculties.map((faculty, i) => (
            <Link
              to="/faculties/$slug"
              params={{ slug: faculty.slug }}
              className="faculty-card"
              key={faculty.slug}
            >
              <span className="faculty-index">0{i + 1}</span>
              <span className="faculty-icon">{faculty.icon}</span>
              <h3>{faculty.name}</h3>
              <p>{faculty.desc}</p>
              <span className="faculty-programs">
                {faculty.programs.slice(0, 2).join(" · ")}
              </span>
              <ArrowUpRight className="faculty-arrow" size={18} />
            </Link>
          ))}
        </div>
      </section>
      <section className="admissions-band">
        <div>
          <span className="eyebrow light-eyebrow">
            YOUR NEXT CHAPTER STARTS HERE
          </span>
          <h2>
            The application journey,
            <br />
            <em>made clear.</em>
          </h2>
          <p>
            From first hello to first lecture, we'll help you find your way.
          </p>
        </div>
        <div className="timeline">
          {[
            ["01", "Applications open", "Jan 12"],
            ["02", "Entrance assessment", "Mar 21"],
            ["03", "Screening", "May 06"],
            ["04", "Admission list", "Jul 18"],
            ["05", "Matriculation", "Sep 14"],
          ].map(([n, title, date]) => (
            <div key={n} className="timeline-item">
              <span>{n}</span>
              <strong>{title}</strong>
              <small>{date}, 2026</small>
            </div>
          ))}
        </div>
        <Link className="button button-gold" to="/admissions">
          Start your application <ArrowRight size={16} />
        </Link>
      </section>
      <section className="section research-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">QUESTIONS WORTH PURSUING</span>
            <h2>
              Research with <em>reach.</em>
            </h2>
          </div>
          <Link className="text-link" to="/research">
            Explore our research <ArrowRight size={16} />
          </Link>
        </div>
        <div className="research-grid">
          {[
            [
              "Clean energy for coastal communities",
              "Sustainable Systems Centre",
              "Solar microgrid pilots across 4 communities",
              "photo-1473341304170-971dccb5ac1e",
            ],
            [
              "Smarter materials, safer structures",
              "Materials Innovation Lab",
              "12 industry research partnerships",
              "photo-1581091226825-a6a2a5aee158",
            ],
            [
              "Growing resilient food futures",
              "Applied Biosciences Centre",
              "3 new climate-resilient crop trials",
              "photo-1500382017468-9049fed747ef",
            ],
          ].map(([title, centre, metric, img]) => (
            <article className="research-card" key={title}>
              <img
                src={`https://images.unsplash.com/${img}?auto=format&fit=crop&w=800&q=80`}
                alt=""
                loading="lazy"
              />
              <div>
                <span className="eyebrow">{centre}</span>
                <h3>{title}</h3>
                <p>
                  <Sparkles size={14} />
                  {metric}
                </p>
              </div>
              <ArrowUpRight className="research-arrow" size={18} />
            </article>
          ))}
        </div>
      </section>
      <section className="section campus-section">
        <div className="campus-copy">
          <span className="eyebrow">A CAMPUS THAT OPENS UP</span>
          <h2>
            Find your place
            <br />
            in <em>the picture.</em>
          </h2>
          <p>
            Room to focus, space to make, and people who will feel like your
            people. This is a campus built for all of it.
          </p>
          <Link className="text-link" to="/campus-life">
            Take a look around <ArrowRight size={16} />
          </Link>
        </div>
        <div className="campus-mosaic">
          <img
            className="mosaic-main"
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80"
            alt="Bright student learning space"
            loading="lazy"
          />
          <img
            src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=650&q=80"
            alt="Friends sharing a meal on campus"
            loading="lazy"
          />
          <img
            src="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=650&q=80"
            alt="Students enjoying sport outdoors"
            loading="lazy"
          />
          <span>Learn. Live. Belong.</span>
        </div>
      </section>
      <section className="section news-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">HAPPENING AT SACT</span>
            <h2>
              Notes from <em>campus.</em>
            </h2>
          </div>
          <Link className="text-link" to="/news">
            All stories & events <ArrowRight size={16} />
          </Link>
        </div>
        <NewsCards />
      </section>
      <section className="alumni-band">
        <div className="alumni-quote">
          <Quote size={28} />
          <blockquote>
            “SACT taught me to see the person behind every problem—and to build
            solutions that make a difference in their lives.”
          </blockquote>
          <div>
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
              alt="Portrait of alumna Kemi Ojo"
            />
            <span>
              <strong>Kemi Ojo</strong>
              <small>Class of 2014 · Product Director, Andela</small>
            </span>
          </div>
        </div>
        <div className="alumni-callout">
          <span className="eyebrow light-eyebrow">A COMMUNITY FOR LIFE</span>
          <h2>
            Once SACT.
            <br />
            <em>Always SACT.</em>
          </h2>
          <Link className="button button-outline-light" to="/alumni">
            Meet our alumni <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <section className="final-cta">
        <div className="cta-mark">
          SACT <span>✦</span>
        </div>
        <span className="eyebrow">THE FUTURE IS A QUESTION</span>
        <h2>
          Begin your journey
          <br />
          at <em>Silver-Autumn.</em>
        </h2>
        <div>
          <Link className="button button-primary" to="/admissions">
            Explore admissions <ArrowRight size={16} />
          </Link>
          <Link className="text-link" to="/faculties">
            Find a program <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      {leader && (
        <div
          className="modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setLeader(null);
          }}
        >
          <section
            className="leader-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Message from ${leader.name}`}
          >
            <button
              className="modal-close"
              onClick={() => setLeader(null)}
              aria-label="Close"
            >
              <ChevronLeft size={18} />
            </button>
            <img src={leader.image} alt="" />
            <span className="eyebrow">{leader.title}</span>
            <h2>{leader.name}</h2>
            <p>
              {leader.bio} At Silver-Autumn, our promise is to create an
              environment where ambition is matched by opportunity, and every
              student is equipped to make their own contribution to a changing
              world.
            </p>
            <button className="text-link" onClick={() => setLeader(null)}>
              Return to the campus <ArrowRight size={16} />
            </button>
          </section>
        </div>
      )}
    </>
  );
}

function SlideTimer({ onNext }: { onNext: () => void }) {
  useEffect(() => {
    const timer = window.setInterval(onNext, 7000);
    return () => window.clearInterval(timer);
  }, [onNext]);
  return null;
}

function NewsCards() {
  const [adminStories] = useBrowserJson<
    Array<{
      title: string;
      category: string;
      date: string;
      description: string;
      image?: string;
      published?: boolean;
    }>
  >("sact-activities", []);
  const stories = [
    ...adminStories.filter((story) => story.published !== false),
    ...newsSeed,
  ].slice(0, 3);
  return (
    <div className="news-grid">
      {stories.map((story) => (
        <Link
          className="news-card"
          to="/news/$slug"
          params={{
            slug: story.title
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)/g, ""),
          }}
          key={`${story.title}-${story.date}`}
        >
          <div className="news-image">
            <img src={story.image || newsSeed[0].image} alt="" loading="lazy" />
            <span>{story.category}</span>
          </div>
          <span className="news-date">{story.date}</span>
          <h3>{story.title}</h3>
          <p>{story.description}</p>
          <span className="text-link">
            Read story <ArrowRight size={15} />
          </span>
        </Link>
      ))}
    </div>
  );
}

const searchIndex = [
  {
    group: "Programs",
    title: "Computer Science",
    summary: "Build software, systems and services for a connected world.",
    href: "/faculties/computing",
  },
  {
    group: "Programs",
    title: "Civil Engineering",
    summary: "Design resilient infrastructure and better-built environments.",
    href: "/faculties/engineering",
  },
  {
    group: "Programs",
    title: "Business Administration",
    summary: "Develop the judgement and skills to lead organisations.",
    href: "/faculties/management",
  },
  {
    group: "Faculties",
    title: "Computing & Information Technology",
    summary:
      "Our programs in computer science, cybersecurity and information systems.",
    href: "/faculties/computing",
  },
  {
    group: "Faculties",
    title: "Engineering",
    summary: "Explore civil, electrical and mechanical engineering.",
    href: "/faculties/engineering",
  },
  {
    group: "People",
    title: "Professor Nneka Okafor",
    summary: "Vice-Chancellor · Office of the Vice-Chancellor",
    href: "/about",
  },
  {
    group: "News & Events",
    title: "SACT welcomes its largest-ever first-year class",
    summary: "Campus News · 12 September 2026",
    href: "/news",
  },
  {
    group: "Pages",
    title: "Admissions and scholarships",
    summary: "Entry requirements, application dates and financial support.",
    href: "/admissions",
  },
  {
    group: "Pages",
    title: "Student and staff portal",
    summary: "Access SACT academic resources and college services.",
    href: "/portal",
  },
];

function SearchResults({ query }: { query: string }) {
  const normalised = query.trim().toLowerCase();
  const results =
    normalised && normalised !== "all"
      ? searchIndex.filter((item) =>
          `${item.title} ${item.summary} ${item.group}`
            .toLowerCase()
            .includes(normalised),
        )
      : searchIndex;
  const groups = [...new Set(results.map((item) => item.group))];
  const highlight = (text: string) =>
    normalised && normalised !== "all"
      ? text
          .split(
            new RegExp(
              `(${normalised.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`,
              "ig",
            ),
          )
          .map((part, index) =>
            part.toLowerCase() === normalised ? (
              <mark key={`${part}-${index}`}>{part}</mark>
            ) : (
              part
            ),
          )
      : text;
  if (!results.length)
    return (
      <div className="search-empty">
        <span className="eyebrow">NO MATCHES JUST YET</span>
        <h3>Try a different search.</h3>
        <p>Search for a program, faculty, person or campus service.</p>
      </div>
    );
  return (
    <div className="search-results">
      {!normalised && <span className="eyebrow">POPULAR DISCOVERIES</span>}
      {groups.map((group) => (
        <section key={group}>
          <h3>{group}</h3>
          {results
            .filter((item) => item.group === group)
            .map((item) => (
              <a href={item.href} key={item.title}>
                <span>
                  <b>{highlight(item.title)}</b>
                  <small>{item.summary}</small>
                </span>
                <ArrowUpRight size={16} />
              </a>
            ))}
        </section>
      ))}
    </div>
  );
}

export function ContentPage({
  page,
  query = "",
}: {
  page: string;
  query?: string;
}) {
  const titles: Record<string, [string, string, string]> = {
    about: [
      "A college with a clear purpose",
      "Our story",
      "A home for ideas, ambition and possibility.",
    ],
    admissions: [
      "Make your next move",
      "Admissions",
      "Everything you need to take the first step towards your SACT story.",
    ],
    faculties: [
      "A field for every curious mind",
      "Faculties & Programs",
      "Explore practical, future-facing study across five distinctive faculties.",
    ],
    research: [
      "Ideas designed to make a difference",
      "Research & Innovation",
      "We bring bright minds and bold questions together to improve lives.",
    ],
    "campus-life": [
      "A place to live, learn and belong",
      "Campus Life",
      "The best learning happens in a community that feels like yours.",
    ],
    alumni: [
      "Your story is part of ours",
      "Alumni",
      "A lifelong community of builders, thinkers and generous leaders.",
    ],
    news: [
      "Stories from our community",
      "News & Events",
      "The ideas, people and moments shaping life at Silver-Autumn.",
    ],
    search: [
      "Find your way to what matters",
      "Search SACT",
      "Search programs, faculties, news and campus resources.",
    ],
  };
  const [title, eyebrow, desc] = titles[page] || titles.about;
  const isFaculties = page === "faculties";
  const [filter, setFilter] = useState("All faculties");
  const alumni = [
    [
      "Kemi Ojo",
      "2014",
      "Computing & IT",
      "Product Director, Andela",
      "Led the team building inclusive pathways into technology.",
      "photo-1534528741775-53994a69daeb",
    ],
    [
      "Tobi Adekunle",
      "2008",
      "Engineering",
      "Founder, GridWorks Africa",
      "Bringing reliable clean power to underserved communities.",
      "photo-1500648767791-00dcc994a43e",
    ],
    [
      "Dr. Mariam Bello",
      "2011",
      "Applied Sciences",
      "Research Fellow, Akinola Institute",
      "Developing low-cost diagnostics for community clinics.",
      "photo-1580489944761-15a19d654956",
    ],
  ];
  return (
    <>
      <section
        className="page-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(44,8,15,.88), rgba(44,8,15,.38)), url(https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1800&q=80)`,
        }}
      >
        <div className="page-hero-inner">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>{eyebrow}</span>
          </div>
          <span className="eyebrow light-eyebrow">
            SILVER-AUTUMN COLLEGE OF TECHNOLOGY
          </span>
          <h1>{title}</h1>
          <p>{desc}</p>
        </div>
      </section>
      <section className="section content-page">
        {page === "about" && (
          <>
            <div className="content-lead">
              <span className="eyebrow">A PROMISE MADE IN 1996</span>
              <h2>
                Progress begins with
                <br />
                <em>people who care.</em>
              </h2>
              <p>
                Founded in Ilaro with a belief that technical education should
                be rigorous, generous and grounded in the real world,
                Silver-Autumn has grown into a community of 8,400 learners and
                30,000 alumni. Our purpose remains simple: give people the
                knowledge and confidence to make things better.
              </p>
            </div>
            <div className="history-grid">
              <div>
                <h3>Thirty years of becoming</h3>
                {[
                  [
                    "1996",
                    "A practical beginning",
                    "Silver-Autumn opens its doors as a college focused on the skills a growing nation needs.",
                  ],
                  [
                    "2004",
                    "A new chapter",
                    "The College earns national accreditation and launches its first engineering degrees.",
                  ],
                  [
                    "2012",
                    "A broader horizon",
                    "Three new faculties join the community, welcoming students from across West Africa.",
                  ],
                  [
                    "2021",
                    "Research takes root",
                    "Our Innovation Hub opens, connecting faculty research with community-led solutions.",
                  ],
                  [
                    "2026",
                    "Forward, together",
                    "SACT marks three decades of learning and launches a new access scholarship programme.",
                  ],
                ].map(([year, label, copy]) => (
                  <div className="history-item" key={year}>
                    <b>{year}</b>
                    <span>
                      <strong>{label}</strong>
                      <small>{copy}</small>
                    </span>
                  </div>
                ))}
              </div>
              <img
                src="https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=950&q=80"
                alt="Historic campus buildings surrounded by green trees"
                loading="lazy"
              />
            </div>
            <div className="values-grid">
              <div>
                <Landmark />
                <span className="eyebrow">OUR MISSION</span>
                <h3>Learning that serves.</h3>
                <p>
                  To empower people with the knowledge, practical skill and
                  integrity to create a more capable and compassionate society.
                </p>
              </div>
              <div>
                <Compass />
                <span className="eyebrow">OUR VISION</span>
                <h3>Progress with purpose.</h3>
                <p>
                  To be a leading home for applied learning and original
                  thinking in Africa and beyond.
                </p>
              </div>
              <div>
                <Award />
                <span className="eyebrow">OUR VALUES</span>
                <h3>Curious. Courageous. Kind.</h3>
                <p>
                  We value honest inquiry, thoughtful action, shared opportunity
                  and care for one another.
                </p>
              </div>
            </div>
            <div className="location-grid">
              <div>
                <span className="eyebrow">COME FIND US</span>
                <h2>
                  Visit <em>Silver-Autumn.</em>
                </h2>
                <p>
                  {campusAddress.street}
                  <br />
                  {campusAddress.city}
                </p>
                <p>
                  <b>Campus gate:</b> Main Gate, open 6:00 am–10:00 pm
                  <br />
                  <b>Parking:</b> Visitor parking available at the Welcome
                  Centre
                  <br />
                  <b>Office hours:</b> {campusAddress.hours}
                </p>
                <a
                  className="button button-primary"
                  href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(campusAddress.mapQuery)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Get directions <ArrowUpRight size={16} />
                </a>
              </div>
              <iframe
                title="Map showing the SACT location in Ilaro, Nigeria"
                loading="lazy"
                src={campusAddress.mapEmbedUrl}
              />
            </div>
          </>
        )}
        {isFaculties && (
          <div className="faculty-page-grid">
            {faculties.map((faculty) => (
              <Link
                className="faculty-card"
                to="/faculties/$slug"
                params={{ slug: faculty.slug }}
                key={faculty.slug}
              >
                <span className="faculty-index">
                  {faculty.slug.toUpperCase()}
                </span>
                <span className="faculty-icon">{faculty.icon}</span>
                <h3>{faculty.name}</h3>
                <p>{faculty.desc}</p>
                <span className="text-link">
                  Explore programs <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        )}
        {!["about", "faculties"].includes(page) && (
          <>
            <div className="content-lead">
              <span className="eyebrow">YOUR SA(C)T JOURNEY STARTS HERE</span>
              <h2>
                {page === "admissions" ? (
                  <>
                    An application with
                    <br />
                    <em>room to breathe.</em>
                  </>
                ) : page === "search" ? (
                  <>
                    What would you like
                    <br />
                    <em>to discover?</em>
                  </>
                ) : (
                  <>
                    A community of
                    <br />
                    <em>possibility.</em>
                  </>
                )}
              </h2>
              <p>
                {desc} Explore the opportunities, support and people that make a
                SACT education distinctive.
              </p>
            </div>
            {page === "admissions" && (
              <div className="admissions-steps">
                {[
                  "Choose a program",
                  "Prepare your documents",
                  "Complete the application",
                  "Join the next chapter",
                ].map((step, i) => (
                  <div key={step}>
                    <span>0{i + 1}</span>
                    <h3>{step}</h3>
                    <p>
                      Our admissions team is here to make the process clear and
                      answer your questions along the way.
                    </p>
                  </div>
                ))}
              </div>
            )}
            {page === "search" && (
              <>
                <form className="site-search-form" action="/search">
                  <Search />
                  <input
                    name="q"
                    defaultValue={query === "all" ? "" : query}
                    placeholder="Try “computer science” or “scholarships”"
                    aria-label="Search SACT"
                  />
                  <button className="button button-primary">Search</button>
                </form>
                <SearchResults query={query} />
              </>
            )}
            {page === "news" && <NewsCards />}
            {page === "research" && (
              <div className="research-grid">
                {[
                  "Sustainable Systems Centre",
                  "Materials Innovation Lab",
                  "Applied Biosciences Centre",
                ].map((label, i) => (
                  <article className="research-card" key={label}>
                    <img
                      src={`https://images.unsplash.com/${["photo-1473341304170-971dccb5ac1e", "photo-1581091226825-a6a2a5aee158", "photo-1500382017468-9049fed747ef"][i]}?auto=format&fit=crop&w=800&q=80`}
                      alt=""
                    />
                    <div>
                      <span className="eyebrow">CENTRE FOR DISCOVERY</span>
                      <h3>{label}</h3>
                      <p>
                        <Microscope size={14} />
                        Applied research for shared futures
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
            {page === "campus-life" && (
              <div className="campus-life-grid">
                {[
                  ["A room of your own", "Housing"],
                  ["Fuel for the day", "Dining"],
                  ["Find your people", "Clubs"],
                  ["Move, play, thrive", "Sport"],
                ].map(([label, tag], i) => (
                  <article key={label}>
                    <img
                      src={`https://images.unsplash.com/${["photo-1555854877-bab0e564b8d5", "photo-1528605248644-14dd04022da1", "photo-1529156069898-49953e39b3ac", "photo-1517649763962-0c623066013b"][i]}?auto=format&fit=crop&w=800&q=80`}
                      alt={label}
                      loading="lazy"
                    />
                    <span className="eyebrow">{tag}</span>
                    <h3>{label}</h3>
                  </article>
                ))}
              </div>
            )}
            {page === "alumni" && (
              <>
                <div className="filter-row">
                  <span>Stories across our community</span>
                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    aria-label="Filter alumni by faculty"
                  >
                    <option>All faculties</option>
                    {faculties.map((f) => (
                      <option key={f.slug}>{f.name}</option>
                    ))}
                  </select>
                </div>
                <div className="alumni-grid">
                  {alumni
                    .filter(
                      (a) =>
                        filter === "All faculties" ||
                        a[2].includes(filter.split(" ")[0]),
                    )
                    .map(([name, year, faculty, role, copy, image]) => (
                      <article key={name}>
                        <img
                          src={`https://images.unsplash.com/${image}?auto=format&fit=crop&w=600&q=80`}
                          alt={`Portrait of ${name}`}
                          loading="lazy"
                        />
                        <span className="eyebrow">
                          {faculty} · CLASS OF {year}
                        </span>
                        <h3>{name}</h3>
                        <b>{role}</b>
                        <p>{copy}</p>
                      </article>
                    ))}
                </div>
              </>
            )}
          </>
        )}
      </section>
      <section className="final-cta compact-cta">
        <span className="eyebrow">YOUR FUTURE IS A QUESTION</span>
        <h2>
          Ready to find out
          <br />
          <em>what comes next?</em>
        </h2>
        <Link className="button button-primary" to="/admissions">
          Start your journey <ArrowRight size={16} />
        </Link>
      </section>
    </>
  );
}

export function FacultyDetail({ slug }: { slug: string }) {
  const faculty = faculties.find((item) => item.slug === slug);
  if (!faculty) return <ContentPage page="faculties" />;
  return (
    <>
      <section
        className="page-hero"
        style={{
          backgroundImage:
            "linear-gradient(90deg,rgba(44,8,15,.88),rgba(44,8,15,.3)),url(https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1800&q=80)",
        }}
      >
        <div className="page-hero-inner">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/faculties">Faculties</Link>
            <span>/</span>
            <span>{faculty.name}</span>
          </div>
          <span className="eyebrow light-eyebrow">FACULTY OF SACT</span>
          <h1>{faculty.name}</h1>
          <p>{faculty.desc}</p>
        </div>
      </section>
      <section className="section content-page">
        <div className="content-lead">
          <span className="eyebrow">LEARN BY MAKING</span>
          <h2>
            Turn curiosity into
            <br />
            <em>capability.</em>
          </h2>
          <p>
            Our programs balance sound theory with purposeful practice. Learn
            from generous mentors, use professional-grade facilities and
            graduate ready to make a meaningful difference.
          </p>
        </div>
        <div className="program-list">
          {faculty.programs.map((program, i) => (
            <article key={program}>
              <span>0{i + 1}</span>
              <div>
                <h3>{program}</h3>
                <p>Undergraduate · Full-time · 4 years</p>
              </div>
              <Link className="text-link" to="/admissions">
                Program details <ArrowRight size={15} />
              </Link>
            </article>
          ))}
        </div>
        <Link className="button button-primary" to="/admissions">
          Explore admissions <ArrowRight size={16} />
        </Link>
      </section>
    </>
  );
}

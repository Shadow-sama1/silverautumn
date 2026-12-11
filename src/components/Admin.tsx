import { useEffect, useState } from "react";
import { Link, redirect, useNavigate } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  ImagePlus,
  LayoutDashboard,
  LogOut,
  Pencil,
  Plus,
  Settings,
  Trash2,
  Upload,
  Users,
  X,
} from "lucide-react";
import { browserStorage, mockRequest, writeJson } from "@/lib/api";
import { leadership as leadershipSeed, type Leader } from "@/data/leadership";
import { useBrowserJson } from "@/lib/use-browser-json";

type ActivityItem = {
  title: string;
  category: string;
  date: string;
  location: string;
  description: string;
  image?: string;
  images?: string[];
  published: boolean;
  cover?: boolean;
};

export function AdminLoginPage() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const data = new FormData(event.currentTarget);
    setBusy(true);
    await mockRequest(null, 850);
    /* Demo only: replace this check with server-side authentication and hashed credentials. */ if (
      String(data.get("username")) === "admin" &&
      String(data.get("password")) === "_SACT1996"
    ) {
      try {
        browserStorage("session")?.setItem("sact-admin-session", "active");
      } catch {}
      await navigate({ to: "/admin/dashboard" });
    } else
      setError(
        "That username and password combination is not recognised. Please try again.",
      );
    setBusy(false);
  }
  return (
    <div className="admin-login-page">
      <div className="admin-login-art">
        <span className="crest">
          <span>SA</span>
          <i>✦</i>
        </span>
        <span className="eyebrow light-eyebrow">
          SILVER-AUTUMN COLLEGE OF TECHNOLOGY
        </span>
        <h1>
          Stewarding a<br />
          <em>place to grow.</em>
        </h1>
        <p>College administration workspace</p>
        <span className="admin-abstract">
          SACT
          <br />
          <i>1996</i>
        </span>
      </div>
      <div className="admin-login-form">
        <Link className="form-back" to="/">
          ← Return to SACT
        </Link>
        <span className="eyebrow">ADMINISTRATOR ACCESS</span>
        <h2>Sign in.</h2>
        <p className="form-subtitle">
          Use your authorised administrator credentials.
        </p>
        <form className="form-fields" onSubmit={submit}>
          <label>
            Username
            <input
              name="username"
              autoComplete="username"
              placeholder="Administrator username"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              placeholder="Your password"
              required
            />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button disabled={busy} className="button button-primary form-submit">
            {busy ? (
              <>
                <span className="spinner" />
                Verifying access…
              </>
            ) : (
              "Enter administration"
            )}
            {!busy && <ArrowRight size={16} />}
          </button>
        </form>
        <small className="admin-confidential">
          Authorised personnel only · This activity may be monitored.
        </small>
      </div>
    </div>
  );
}

export function adminGuard() {
  return () => {
    if (typeof window !== "undefined") {
      try {
        if (!window.sessionStorage.getItem("sact-admin-session"))
          throw redirect({ to: "/admin/login" });
      } catch (error) {
        if (error && typeof error === "object" && "to" in error) throw error;
        throw redirect({ to: "/admin/login" });
      }
    }
  };
}

export function AdminDashboard() {
  const navigate = useNavigate();
  useEffect(() => {
    if (!browserStorage("session")?.getItem("sact-admin-session"))
      void navigate({ to: "/admin/login" });
  }, [navigate]);
  const [section, setSection] = useState("Overview");
  const [items, setItems] = useBrowserJson<ActivityItem[]>(
    "sact-activities",
    [],
  );
  const [editing, setEditing] = useState<number | null>(null);
  const [image, setImage] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);
  const [leaders, setLeaders] = useBrowserJson<Leader[]>(
    "sact-leadership",
    leadershipSeed,
  );
  const [editingLeader, setEditingLeader] = useState<number | null>(null);
  function persist(next: ActivityItem[]) {
    setItems(next);
    writeJson("sact-activities", next);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  }
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const next: ActivityItem = {
      title: String(form.get("title")),
      category: String(form.get("category")),
      date: String(form.get("date")),
      location: String(form.get("location")),
      description: String(form.get("description")),
      image,
      images,
      published: form.get("publish") === "on",
    };
    persist(
      editing === null
        ? [next, ...items]
        : items.map((item, index) => (index === editing ? next : item)),
    );
    setEditing(null);
    setImage("");
    setImages([]);
    event.currentTarget.reset();
  }
  function editItem(index: number) {
    const item = items[index];
    if (!item) return;
    setEditing(index);
    setImage(item.image || "");
    setImages(item.images || (item.image ? [item.image] : []));
    setSection("Activities");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function saveLeader(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (editingLeader === null) return;
    const form = new FormData(event.currentTarget);
    const photo = form.get("photo");
    const current = leaders[editingLeader];
    if (!current) return;
    const next = leaders.map((leader, index) =>
      index === editingLeader
        ? {
            ...leader,
            name: String(form.get("name")),
            title: String(form.get("title")),
            bio: String(form.get("bio")),
            image:
              photo instanceof File && photo.size > 0
                ? URL.createObjectURL(photo)
                : leader.image,
          }
        : leader,
    );
    setLeaders(next);
    writeJson("sact-leadership", next);
    setEditingLeader(null);
    setSaved(true);
  }
  async function logout() {
    try {
      browserStorage("session")?.removeItem("sact-admin-session");
    } catch {}
    await navigate({ to: "/admin/login" });
  }
  const sidebar = [
    ["Overview", LayoutDashboard],
    ["Activities", Activity],
    ["Leadership", Users],
    ["Gallery", ImagePlus],
    ["Users", Users],
    ["Settings", Settings],
  ] as const;
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <Link to="/" className="admin-logo">
          <span className="crest">
            <span>SA</span>
            <i>✦</i>
          </span>
          <span>
            <b>SACT</b>
            <small>ADMINISTRATION</small>
          </span>
        </Link>
        <span className="admin-side-label">WORKSPACE</span>
        <nav>
          {sidebar.map(([label, Icon]) => (
            <button
              key={label}
              className={section === label ? "active" : ""}
              onClick={() => setSection(label)}
            >
              <Icon size={16} />
              {label}
              {label === "Activities" && <small>{items.length}</small>}
            </button>
          ))}
        </nav>
        <div className="admin-side-bottom">
          <span>DEMO ENVIRONMENT</span>
          <button onClick={logout}>
            <LogOut size={15} /> Sign out
          </button>
        </div>
      </aside>
      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <span className="eyebrow">COLLEGE ADMINISTRATION</span>
            <b>Silver-Autumn College of Technology</b>
          </div>
          <button className="admin-user">
            <span>AD</span> Admin <ChevronDown size={14} />
          </button>
        </header>
        <div className="admin-content">
          {section === "Overview" && (
            <>
              <div className="admin-page-heading">
                <div>
                  <span className="eyebrow">MONDAY, 14 SEPTEMBER 2026</span>
                  <h1>
                    Good morning, <em>Admin.</em>
                  </h1>
                  <p>Here's what's happening across your campus today.</p>
                </div>
                <button
                  className="button button-primary"
                  onClick={() => setSection("Activities")}
                >
                  <Plus size={16} /> Add an activity
                </button>
              </div>
              <div className="admin-stat-cards">
                <div>
                  <span>Published activities</span>
                  <strong>
                    {items.filter((i) => i.published).length + 12}
                  </strong>
                  <small>
                    <Activity size={13} /> Up to date
                  </small>
                </div>
                <div>
                  <span>Student community</span>
                  <strong>8,420</strong>
                  <small>Across 5 faculties</small>
                </div>
                <div>
                  <span>Open applications</span>
                  <strong>1,284</strong>
                  <small>2026/27 admissions</small>
                </div>
                <div>
                  <span>Portal accounts</span>
                  <strong>9,104</strong>
                  <small>Students & staff</small>
                </div>
              </div>
              <div className="admin-overview-grid">
                <section className="admin-panel">
                  <div className="admin-panel-title">
                    <div>
                      <span className="eyebrow">CAMPUS PULSE</span>
                      <h2>Activity this month</h2>
                    </div>
                    <select>
                      <option>Last 30 days</option>
                      <option>Last 7 days</option>
                    </select>
                  </div>
                  <div className="mock-chart">
                    <div className="chart-y">
                      <span>40</span>
                      <span>30</span>
                      <span>20</span>
                      <span>10</span>
                      <span>0</span>
                    </div>
                    <div className="chart-bars">
                      {[48, 65, 58, 80, 54, 94, 71, 83, 60, 95, 72, 100].map(
                        (height, index) => (
                          <span key={index} style={{ height: `${height}%` }} />
                        ),
                      )}
                    </div>
                    <div className="chart-x">
                      <span>Aug 16</span>
                      <span>Aug 23</span>
                      <span>Aug 30</span>
                      <span>Sep 06</span>
                      <span>Sep 14</span>
                    </div>
                  </div>
                </section>
                <section className="admin-panel admin-recent">
                  <span className="eyebrow">RECENT UPDATES</span>
                  <h2>Latest activity</h2>
                  {items.slice(0, 3).map((item, index) => (
                    <div
                      className="admin-recent-item"
                      key={`${item.title}-${index}`}
                    >
                      <span className="recent-dot" />
                      <span>
                        <b>{item.title}</b>
                        <small>
                          {item.category} ·{" "}
                          {item.published ? "Published" : "Draft"}
                        </small>
                      </span>
                    </div>
                  ))}
                  {items.length === 0 && (
                    <p className="empty-note">
                      Your latest published activities will appear here.
                    </p>
                  )}
                  <button
                    className="inline-button"
                    onClick={() => setSection("Activities")}
                  >
                    View all activities →
                  </button>
                </section>
              </div>
            </>
          )}
          {section === "Activities" && (
            <>
              <div className="admin-page-heading">
                <div>
                  <span className="eyebrow">CAMPUS STORIES & MOMENTS</span>
                  <h1>
                    Activities <em>manager.</em>
                  </h1>
                  <p>
                    Create a news item, event or announcement for your
                    community.
                  </p>
                </div>
              </div>
              <div className="admin-activities-grid">
                <section className="admin-panel admin-activity-form">
                  <div className="admin-panel-title">
                    <div>
                      <span className="eyebrow">
                        {editing === null ? "NEW CAMPUS STORY" : "UPDATE STORY"}
                      </span>
                      <h2>
                        {editing === null
                          ? "Create an activity"
                          : "Edit activity"}
                      </h2>
                    </div>
                    {editing !== null && (
                      <button
                        className="inline-button"
                        onClick={() => {
                          setEditing(null);
                          setImage("");
                          setImages([]);
                        }}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                  <form
                    key={editing ?? "new"}
                    className="form-fields"
                    onSubmit={handleSubmit}
                  >
                    <label>
                      Activity title
                      <input
                        name="title"
                        placeholder="Give your story a clear title"
                        required
                        defaultValue={
                          editing !== null ? items[editing]?.title : ""
                        }
                      />
                    </label>
                    <div className="admin-form-row">
                      <label>
                        Category
                        <select
                          name="category"
                          defaultValue={
                            editing !== null ? items[editing]?.category : "News"
                          }
                        >
                          {[
                            "Event",
                            "News",
                            "Convocation",
                            "Sports",
                            "Research",
                            "Announcement",
                          ].map((i) => (
                            <option key={i}>{i}</option>
                          ))}
                        </select>
                      </label>
                      <label>
                        Date
                        <input
                          name="date"
                          type="date"
                          required
                          defaultValue={
                            editing !== null ? items[editing]?.date : ""
                          }
                        />
                      </label>
                    </div>
                    <label>
                      Location
                      <input
                        name="location"
                        placeholder="e.g. Innovation Hub"
                        defaultValue={
                          editing !== null ? items[editing]?.location : ""
                        }
                      />
                    </label>
                    <label>
                      Description
                      <textarea
                        name="description"
                        rows={4}
                        placeholder="Share the details your community needs…"
                        required
                        defaultValue={
                          editing !== null ? items[editing]?.description : ""
                        }
                      />
                    </label>
                    <label className="admin-upload">
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => {
                          const added = Array.from(e.target.files || []).map(
                            (file) => URL.createObjectURL(file),
                          );
                          setImages((current) => [...current, ...added]);
                          if (!image && added[0]) setImage(added[0]);
                        }}
                      />
                      <ImagePlus size={22} />
                      <b>
                        {images.length
                          ? `${images.length} image${images.length === 1 ? "" : "s"} selected`
                          : "Add activity images"}
                      </b>
                      <span>Choose an image from your device</span>
                    </label>
                    {images.length > 0 && (
                      <div className="admin-image-choices">
                        {images.map((src, imageIndex) => (
                          <div
                            className={`admin-image-choice ${image === src ? "is-cover" : ""}`}
                            key={src}
                          >
                            <img src={src} alt="" />
                            <button type="button" onClick={() => setImage(src)}>
                              {image === src ? "Cover image" : "Set as cover"}
                            </button>
                            <button
                              type="button"
                              className="remove-image"
                              onClick={() => {
                                setImages((current) =>
                                  current.filter((entry) => entry !== src),
                                );
                                if (image === src)
                                  setImage(
                                    images.find((entry) => entry !== src) || "",
                                  );
                                URL.revokeObjectURL(src);
                              }}
                              aria-label={`Remove image ${imageIndex + 1}`}
                            >
                              <X size={13} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                    <label className="publish-toggle">
                      <input
                        name="publish"
                        type="checkbox"
                        defaultChecked={
                          editing !== null ? items[editing]?.published : true
                        }
                      />
                      <span>
                        <b>Publish immediately</b>
                        <small>
                          Make this activity visible on the college homepage.
                        </small>
                      </span>
                    </label>
                    <button className="button button-primary form-submit">
                      {editing === null ? "Save activity" : "Update activity"}{" "}
                      <ArrowRight size={16} />
                    </button>
                  </form>
                  {saved && (
                    <p className="success-text">
                      <Check size={14} /> Activity saved to this demo.
                    </p>
                  )}
                </section>
                <section className="admin-panel admin-activity-table">
                  <div className="admin-panel-title">
                    <div>
                      <span className="eyebrow">SHARED WITH THE CAMPUS</span>
                      <h2>
                        All activities <small>{items.length}</small>
                      </h2>
                    </div>
                  </div>
                  {items.length === 0 ? (
                    <div className="admin-empty">
                      <Activity size={24} />
                      <b>No activities yet</b>
                      <span>
                        Published stories will appear on the home page.
                      </span>
                    </div>
                  ) : (
                    <div className="activity-list">
                      {items.map((item, index) => (
                        <article key={`${item.title}-${index}`}>
                          <div className="activity-thumb">
                            {item.image ? (
                              <img src={item.image} alt="" />
                            ) : (
                              <Activity size={18} />
                            )}
                          </div>
                          <div className="activity-info">
                            <b>{item.title}</b>
                            <small>
                              {item.category} ·{" "}
                              {item.date || "Date to be confirmed"}
                            </small>
                            <span
                              className={
                                item.published
                                  ? "status-published"
                                  : "status-draft"
                              }
                            >
                              {item.published ? "Published" : "Draft"}
                            </span>
                          </div>
                          <div className="activity-actions">
                            <button
                              onClick={() => editItem(index)}
                              aria-label={`Edit ${item.title}`}
                            >
                              <Pencil size={15} />
                            </button>
                            <button
                              onClick={() =>
                                persist(
                                  items.map((entry, i) =>
                                    i === index
                                      ? {
                                          ...entry,
                                          published: !entry.published,
                                        }
                                      : entry,
                                  ),
                                )
                              }
                              aria-label={`${item.published ? "Unpublish" : "Publish"} ${item.title}`}
                            >
                              <Upload size={15} />
                            </button>
                            <button
                              onClick={() =>
                                persist(items.filter((_, i) => i !== index))
                              }
                              aria-label={`Delete ${item.title}`}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            </>
          )}
          {section === "Leadership" && (
            <>
              <div className="admin-page-heading">
                <div>
                  <span className="eyebrow">PEOPLE AT THE HEART OF SACT</span>
                  <h1>
                    Leadership <em>manager.</em>
                  </h1>
                  <p>
                    Review your leadership directory and portrait placeholder
                    assignments.
                  </p>
                </div>
              </div>
              <section className="admin-panel leadership-manager">
                {leaders.map((leader, index) => (
                  <div key={`${leader.name}-${index}`}>
                    <span className="leader-index">0{index + 1}</span>
                    <img
                      className="leader-manager-avatar"
                      src={leader.image}
                      alt=""
                    />
                    <span>
                      <b>{leader.name}</b>
                      <small>{leader.title}</small>
                    </span>
                    <button onClick={() => setEditingLeader(index)}>
                      <Pencil size={14} /> Edit profile
                    </button>
                  </div>
                ))}
              </section>
              {editingLeader !== null && leaders[editingLeader] && (
                <section className="admin-panel leader-edit-panel">
                  <div className="admin-panel-title">
                    <div>
                      <span className="eyebrow">LEADERSHIP DIRECTORY</span>
                      <h2>Edit profile</h2>
                    </div>
                    <button
                      className="inline-button"
                      onClick={() => setEditingLeader(null)}
                    >
                      Cancel
                    </button>
                  </div>
                  <form
                    key={editingLeader}
                    className="form-fields"
                    onSubmit={saveLeader}
                  >
                    <label>
                      Name
                      <input
                        name="name"
                        required
                        defaultValue={leaders[editingLeader].name}
                      />
                    </label>
                    <label>
                      Title
                      <input
                        name="title"
                        required
                        defaultValue={leaders[editingLeader].title}
                      />
                    </label>
                    <label>
                      Short biography
                      <textarea
                        name="bio"
                        rows={3}
                        required
                        defaultValue={leaders[editingLeader].bio}
                      />
                    </label>
                    <label className="admin-upload">
                      <input name="photo" type="file" accept="image/*" />
                      <ImagePlus size={20} />
                      <b>Replace portrait</b>
                      <span>Choose an image from your device</span>
                    </label>
                    <button className="button button-primary">
                      Save profile <Check size={15} />
                    </button>
                  </form>
                  {saved && (
                    <p className="success-text">
                      Leadership profile saved for this browser.
                    </p>
                  )}
                </section>
              )}
            </>
          )}
          {section === "Gallery" && (
            <>
              <div className="admin-page-heading">
                <div>
                  <span className="eyebrow">A VISUAL RECORD OF CAMPUS</span>
                  <h1>
                    Campus <em>gallery.</em>
                  </h1>
                  <p>
                    Images attached to published activities are shown in this
                    demo gallery.
                  </p>
                </div>
              </div>
              <section className="admin-panel">
                <div className="admin-panel-title">
                  <h2>Recent campus images</h2>
                  <span className="eyebrow">LOCAL DEMO ASSETS</span>
                </div>
                {items.some((i) => i.image) ? (
                  <div className="admin-gallery">
                    {items
                      .filter((i) => i.image)
                      .map((item, index) => (
                        <figure key={`${item.title}-${index}`}>
                          <img src={item.image} alt={item.title} />
                          <figcaption>{item.title}</figcaption>
                        </figure>
                      ))}
                  </div>
                ) : (
                  <div className="admin-empty">
                    <ImagePlus size={24} />
                    <b>No campus images yet</b>
                    <span>Add images while creating an activity.</span>
                  </div>
                )}
              </section>
            </>
          )}
          {section === "Users" && (
            <>
              <div className="admin-page-heading">
                <div>
                  <span className="eyebrow">OUR DIGITAL COMMUNITY</span>
                  <h1>
                    Portal <em>users.</em>
                  </h1>
                  <p>A sample directory of SACT student and staff accounts.</p>
                </div>
              </div>
              <section className="admin-panel">
                <div className="admin-panel-title">
                  <h2>Recent registrations</h2>
                  <span className="eyebrow">DEMO DATA</span>
                </div>
                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Portal number</th>
                        <th>Role</th>
                        <th>Faculty / Department</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Amara Nwankwo</td>
                        <td>SACT/STU/2026/04821</td>
                        <td>Student</td>
                        <td>Computing & IT</td>
                        <td>Active</td>
                      </tr>
                      <tr>
                        <td>Daniel Bakare</td>
                        <td>SACT/STF/2026/0137</td>
                        <td>Staff</td>
                        <td>Engineering</td>
                        <td>Active</td>
                      </tr>
                      <tr>
                        <td>Folake Salami</td>
                        <td>SACT/STU/2026/04789</td>
                        <td>Student</td>
                        <td>Applied Sciences</td>
                        <td>Active</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}
          {section === "Settings" && (
            <>
              <div className="admin-page-heading">
                <div>
                  <span className="eyebrow">
                    YOUR COLLEGE, YOUR CONFIGURATION
                  </span>
                  <h1>
                    Workspace <em>settings.</em>
                  </h1>
                  <p>Demo configuration information for the SACT experience.</p>
                </div>
              </div>
              <section className="admin-panel settings-list">
                {[
                  ["Institution name", "Silver-Autumn College of Technology"],
                  ["Primary palette", "Deep maroon · #7A1F2B"],
                  ["Campus address", "Ilaro, Ogun State, Nigeria"],
                  ["Storage mode", "Local browser demo only"],
                ].map(([key, value]) => (
                  <div key={key}>
                    <span>{key}</span>
                    <b>{value}</b>
                  </div>
                ))}
              </section>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

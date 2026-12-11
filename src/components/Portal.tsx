import { Fragment, useEffect, useState } from "react";
import { Link, redirect, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  Download,
  FileSpreadsheet,
  LockKeyhole,
  LogOut,
  Printer,
  Upload,
  UserRound,
  X,
} from "lucide-react";
import { faculties } from "@/data/site";
import { browserStorage, mockRequest, readJson, writeJson } from "@/lib/api";
import { useBrowserJson } from "@/lib/use-browser-json";
import readXlsxFile from "read-excel-file/browser";

type Account = {
  name: string;
  email: string;
  phone: string;
  role: "Student" | "Staff";
  faculty?: string;
  programme?: string;
  department?: string;
  designation?: string;
  staffId?: string;
  level?: string;
  portalNumber: string;
  password: string;
};

export function PortalLanding() {
  return (
    <section className="portal-landing">
      <div className="portal-welcome">
        <span className="eyebrow light-eyebrow">WELCOME TO YOUR SACT</span>
        <h1>
          Your next chapter
          <br />
          starts <em>here.</em>
        </h1>
        <p>
          One place to find your SACT resources, academic records and community.
        </p>
        <div className="portal-links">
          <Link to="/portal/login" className="button button-gold">
            Log in to your portal <ArrowRight size={16} />
          </Link>
          <Link to="/portal/signup" className="button button-outline-light">
            Create an account
          </Link>
        </div>
      </div>
      <div className="portal-entry-cards">
        <Link to="/portal/login" className="portal-entry">
          <span className="portal-entry-icon">
            <BookOpen />
          </span>
          <span className="eyebrow">FOR LEARNERS</span>
          <h2>
            Student
            <br />
            <em>Portal</em>
          </h2>
          <p>
            Courses, results, fees and everything you need to make the most of
            your time here.
          </p>
          <span className="text-link">
            Enter student portal <ArrowRight size={15} />
          </span>
        </Link>
        <Link to="/portal/login" className="portal-entry">
          <span className="portal-entry-icon">
            <UserRound />
          </span>
          <span className="eyebrow">FOR OUR PEOPLE</span>
          <h2>
            Staff
            <br />
            <em>Portal</em>
          </h2>
          <p>
            Your teaching resources, result submission workspace and college
            announcements.
          </p>
          <span className="text-link">
            Enter staff portal <ArrowRight size={15} />
          </span>
        </Link>
      </div>
    </section>
  );
}

export function SignupPage() {
  const [role, setRole] = useState<"Student" | "Staff">("Student");
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [account, setAccount] = useState<Account | null>(null);
  const strength =
    password.length >= 12
      ? 3
      : password.length >= 8
        ? 2
        : password.length >= 5
          ? 1
          : 0;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    if (password.length < 8) {
      setError("Use at least 8 characters for your password.");
      return;
    }
    if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
      setError("Add at least one capital letter and one number.");
      return;
    }
    if (String(form.get("phone")).replace(/\D/g, "").length < 7) {
      setError("Enter a valid phone number with at least 7 digits.");
      return;
    }
    setBusy(true);
    await mockRequest(null, 1500);
    const name = String(form.get("name"));
    const email = String(form.get("email"));
    const portalNumber =
      role === "Student"
        ? `SACT/STU/2026/${String(Math.floor(10000 + Math.random() * 89999))}`
        : `SACT/STF/2026/${String(Math.floor(1000 + Math.random() * 8999))}`;
    const result: Account = {
      name,
      email,
      phone: String(form.get("phone")),
      role,
      portalNumber,
      password,
      faculty: String(form.get("faculty") || ""),
      programme: String(form.get("programme") || ""),
      level: String(form.get("level") || ""),
      department: String(form.get("department") || ""),
      designation: String(form.get("designation") || ""),
      staffId: String(form.get("staffId") || ""),
    };
    writeJson("sact-demo-account", result);
    writeJson("sact-demo-session", result);
    setAccount(result);
    setBusy(false);
  }

  if (account)
    return (
      <div className="portal-page">
        <div className="portal-success">
          <span className="success-check">
            <Check />
          </span>
          <span className="eyebrow">YOU'RE PART OF THE SACT COMMUNITY</span>
          <h1>
            Registration <em>complete.</em>
          </h1>
          <p>
            Your portal number is your proof of registration and your official
            SACT identification. Keep it safe—you'll use it to access your
            portal
            {account.role === "Staff" ? " and submit student results" : ""}.
          </p>
          <div className="id-card" id="print-card">
            <div className="id-card-head">
              <span className="crest">
                <span>SA</span>
                <i>✦</i>
              </span>
              <span>
                <b>SILVER-AUTUMN</b>
                <small>COLLEGE OF TECHNOLOGY</small>
              </span>
              <span className="id-card-tag">
                2026
                <br />
                {account.role.toUpperCase()}
              </span>
            </div>
            <div className="id-card-body">
              <div className="id-avatar">
                {account.name
                  .split(" ")
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <div>
                <span className="eyebrow">PORTAL HOLDER</span>
                <h3>{account.name}</h3>
                <span>{account.faculty || account.department}</span>
              </div>
            </div>
            <div className="id-number-label">YOUR PORTAL NUMBER</div>
            <div className="id-number">{account.portalNumber}</div>
            <div className="id-card-foot">
              <span>
                {account.programme || account.designation || account.role}
              </span>
              <span>ISSUED 2026</span>
            </div>
          </div>
          <div className="id-actions">
            <button
              className="button button-primary"
              onClick={() => window.print()}
            >
              <Printer size={16} /> Print / Download
            </button>
            <button
              className="button button-outline"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(account.portalNumber);
                } catch {
                  setError("Select and copy your portal number from the card.");
                }
              }}
            >
              <Copy size={16} /> Copy portal number
            </button>
          </div>
          {error && <p className="form-error">{error}</p>}
          <Link
            className="text-link"
            to={
              account.role === "Student" ? "/portal/student" : "/portal/staff"
            }
          >
            Continue to your portal <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );

  return (
    <div className="form-page">
      <div className="form-aside">
        <span className="eyebrow light-eyebrow">YOUR SACT STORY</span>
        <h1>
          Make it
          <br />
          <em>official.</em>
        </h1>
        <p>
          Create your portal account and unlock the tools, information and
          support you need.
        </p>
        <div className="form-aside-note">
          <span>01</span>
          <p>
            Your portal number is your personal SACT identifier. It stays with
            you throughout your journey.
          </p>
        </div>
      </div>
      <div className="form-panel">
        <Link className="form-back" to="/portal">
          ← Back to portal
        </Link>
        <span className="eyebrow">CREATE YOUR ACCOUNT</span>
        <h2>Welcome to SACT.</h2>
        <p className="form-subtitle">
          Tell us a little about yourself to get started.
        </p>
        <div className="role-switch" role="tablist">
          <button
            className={role === "Student" ? "selected" : ""}
            onClick={() => setRole("Student")}
            role="tab"
            aria-selected={role === "Student"}
          >
            Student
          </button>
          <button
            className={role === "Staff" ? "selected" : ""}
            onClick={() => setRole("Staff")}
            role="tab"
            aria-selected={role === "Staff"}
          >
            Staff
          </button>
        </div>
        <form className="form-fields" onSubmit={submit}>
          <label>
            Full name
            <input
              name="name"
              autoComplete="name"
              placeholder="e.g. Adaeze Okoro"
              required
              minLength={3}
            />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            Phone number
            <input
              name="phone"
              type="tel"
              placeholder="+234 800 000 0000"
              required
              minLength={7}
            />
          </label>
          {role === "Student" ? (
            <>
              <label>
                Faculty
                <select name="faculty" required defaultValue="">
                  <option value="" disabled>
                    Select your faculty
                  </option>
                  {faculties.map((f) => (
                    <option key={f.slug}>{f.name}</option>
                  ))}
                </select>
              </label>
              <label>
                Programme
                <select name="programme" required defaultValue="">
                  <option value="" disabled>
                    Select your programme
                  </option>
                  {faculties
                    .flatMap((f) => f.programs)
                    .map((program) => (
                      <option key={program}>{program}</option>
                    ))}
                </select>
              </label>
              <label>
                Level
                <select name="level" required defaultValue="">
                  <option value="" disabled>
                    Select level
                  </option>
                  {["100", "200", "300", "400", "500"].map((level) => (
                    <option key={level}>{level} Level</option>
                  ))}
                </select>
              </label>
            </>
          ) : (
            <>
              <label>
                Department
                <input
                  name="department"
                  required
                  placeholder="e.g. Student Affairs"
                />
              </label>
              <label>
                Designation
                <input
                  name="designation"
                  required
                  placeholder="e.g. Lecturer"
                />
              </label>
              <label>
                Staff ID
                <input
                  name="staffId"
                  required
                  placeholder="e.g. SACT-STA-0042"
                />
              </label>
            </>
          )}
          <label>
            Password
            <div className="password-input">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                placeholder="At least 8 characters"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </label>
          <div className="strength-meter">
            <span className={`strength-${strength}`} />
            <small>
              {
                [
                  "Use 8+ characters, a capital letter and a number",
                  "Getting there",
                  "Good password",
                  "Strong password",
                ][strength]
              }
            </small>
          </div>
          {error && <p className="form-error">{error}</p>}
          <button disabled={busy} className="button button-primary form-submit">
            {busy ? (
              <>
                <span className="spinner" />
                Creating your account…
              </>
            ) : (
              "Create my portal account"
            )}
            {!busy && <ArrowRight size={16} />}
          </button>
        </form>
        <p className="form-switch">
          Already registered? <Link to="/portal/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [forgot, setForgot] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");
    const data = new FormData(event.currentTarget);
    setBusy(true);
    await mockRequest(null, 900);
    const account = readJson<Account | null>("sact-demo-account", null);
    const user = String(data.get("identity")).trim();
    const pass = String(data.get("password"));
    if (
      account &&
      (account.email === user || account.portalNumber === user) &&
      account.password === pass
    ) {
      writeJson("sact-demo-session", account);
      await navigate({
        to: account.role === "Student" ? "/portal/student" : "/portal/staff",
      });
    } else {
      setError(
        "Those details do not match a demo account. Create an account first or try again.",
      );
    }
    setBusy(false);
  }
  return (
    <div className="form-page">
      <div className="form-aside">
        <span className="eyebrow light-eyebrow">WELCOME BACK</span>
        <h1>
          Good to have
          <br />
          you <em>here.</em>
        </h1>
        <p>Your SACT community, resources and next steps are just ahead.</p>
        <div className="form-aside-note">
          <span>✦</span>
          <p>
            Your demo account lives on this device only. Sign up to create a
            sample portal identity.
          </p>
        </div>
      </div>
      <div className="form-panel">
        <Link className="form-back" to="/portal">
          ← Back to portal
        </Link>
        <span className="eyebrow">SACT PORTAL</span>
        <h2>Sign in.</h2>
        <p className="form-subtitle">
          Use your portal number or email address.
        </p>
        <form className="form-fields" onSubmit={submit}>
          <label>
            Portal number or email
            <input
              name="identity"
              autoComplete="username"
              placeholder="SACT/STU/2026/04821 or email"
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
          <div className="remember-row">
            <label>
              <input type="checkbox" name="remember" /> Remember me
            </label>
            <button
              type="button"
              className="inline-button"
              onClick={() => setForgot(!forgot)}
            >
              Forgot password?
            </button>
          </div>
          {forgot && (
            <div className="mock-notice">
              <LockKeyhole size={16} />
              <span>
                For this demo, password recovery is simulated. Contact{" "}
                <a href="mailto:help@sact.edu.ng">help@sact.edu.ng</a> for
                assistance.
              </span>
            </div>
          )}
          {error && <p className="form-error">{error}</p>}
          {notice && <p className="success-text">{notice}</p>}
          <button disabled={busy} className="button button-primary form-submit">
            {busy ? (
              <>
                <span className="spinner" />
                Verifying your details…
              </>
            ) : (
              "Sign in to SACT"
            )}
            {!busy && <ArrowRight size={16} />}
          </button>
        </form>
        <p className="form-switch">
          New to SACT? <Link to="/portal/signup">Create your account</Link>
        </p>
      </div>
    </div>
  );
}

const sampleResults = [
  {
    code: "CSC 401",
    title: "Software Engineering",
    units: 3,
    ca: 28,
    exam: 57,
    total: 85,
    grade: "A",
  },
  {
    code: "CSC 403",
    title: "Database Systems",
    units: 3,
    ca: 25,
    exam: 52,
    total: 77,
    grade: "A",
  },
  {
    code: "CSC 405",
    title: "Computer Networks",
    units: 2,
    ca: 22,
    exam: 46,
    total: 68,
    grade: "B",
  },
  {
    code: "MTH 411",
    title: "Applied Statistics",
    units: 2,
    ca: 18,
    exam: 43,
    total: 61,
    grade: "B",
  },
];
type ScoreRow = { studentId: string; score: string };
const initialScores: ScoreRow[] = [
  { studentId: "SACT/STU/2026/04821", score: "81" },
  { studentId: "SACT/STU/2026/04822", score: "76" },
  { studentId: "SACT/STU/2026/04823", score: "88" },
];

function parseCsvRows(source: string): unknown[][] {
  const rows: unknown[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];
    if (character === '"' && quoted && source[index + 1] === '"') {
      cell += '"';
      index += 1;
    } else if (character === '"') quoted = !quoted;
    else if (character === "," && !quoted) {
      row.push(cell.trim());
      cell = "";
    } else if ((character === "\n" || character === "\r") && !quoted) {
      if (character === "\r" && source[index + 1] === "\n") index += 1;
      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      cell = "";
    } else cell += character;
  }
  row.push(cell.trim());
  if (row.some(Boolean)) rows.push(row);
  return rows;
}

function scoreRowsFromSheet(rows: unknown[][]): ScoreRow[] {
  return rows
    .slice(1)
    .filter((row) => row.some((value) => String(value ?? "").trim()))
    .map((row) => ({
      studentId: String(row[0] ?? "").trim(),
      score: String(row[1] ?? "").trim(),
    }));
}

export function DashboardPage({ role }: { role: "Student" | "Staff" }) {
  const [user, , sessionReady] = useBrowserJson<Account | null>(
    "sact-demo-session",
    null,
  );
  const navigate = useNavigate();
  const [semester, setSemester] = useState("First Semester");
  const [uploadCourse, setUploadCourse] = useState(
    "CSC 401 · Software Engineering",
  );
  const [uploadSession, setUploadSession] = useState("2026/2027");
  const [uploadSemester, setUploadSemester] = useState("First Semester");
  const [uploadAssessment, setUploadAssessment] = useState("Examination");
  const [upload, setUpload] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [busy, setBusy] = useState(false);
  const [score, setScore] = useState("78");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [fileError, setFileError] = useState("");
  const [scoreRows, setScoreRows] = useState<ScoreRow[]>(initialScores);
  const [loadedFile, setLoadedFile] = useState(false);
  const [uploadHistory, setUploadHistory] = useState([
    {
      course: "CSC 401 · Software Engineering",
      assessment: "Examination",
      date: "14 Aug 2026",
      status: "In review",
    },
    {
      course: "CSC 403 · Database Systems",
      assessment: "Continuous assessment",
      date: "02 Aug 2026",
      status: "Approved",
    },
  ]);
  useEffect(() => {
    if (sessionReady && (!user || user.role !== role))
      void navigate({ to: "/portal/login" });
  }, [navigate, role, sessionReady, user?.role]);
  async function loadScoreFile(file: File | undefined) {
    if (!file) return;
    setUpload(file);
    setFileError("");
    try {
      const sheet = file.name.toLowerCase().endsWith(".csv")
        ? parseCsvRows(await file.text())
        : ((await readXlsxFile(file))[0]?.data ?? []);
      const parsed = scoreRowsFromSheet(sheet);
      if (!parsed.length) {
        setFileError(
          "The file has no score rows. Add a header row followed by student portal numbers and scores.",
        );
        setScoreRows([]);
        return;
      }
      setScoreRows(parsed);
      setLoadedFile(true);
    } catch {
      setFileError(
        "We could not read this spreadsheet. Use a valid CSV or Excel file with Student ID and Score columns.",
      );
      setScoreRows([]);
    }
  }
  function updateScoreRow(index: number, key: keyof ScoreRow, value: string) {
    setScoreRows((rows) =>
      rows.map((row, rowIndex) =>
        rowIndex === index ? { ...row, [key]: value } : row,
      ),
    );
  }
  function isValidScore(row: ScoreRow) {
    const scoreValue = Number(row.score);
    return (
      /^SACT\/STU\/\d{4}\/\d{5}$/.test(row.studentId) &&
      row.score !== "" &&
      Number.isFinite(scoreValue) &&
      scoreValue >= 0 &&
      scoreValue <= 100
    );
  }
  if (!user)
    return (
      <div className="portal-empty">
        <span className="eyebrow">PORTAL SESSION REQUIRED</span>
        <h1>Please sign in to continue.</h1>
        <Link className="button button-primary" to="/portal/login">
          Go to sign in <ArrowRight size={16} />
        </Link>
      </div>
    );
  async function logout() {
    try {
      browserStorage()?.removeItem("sact-demo-session");
    } catch {}
    await navigate({ to: "/portal" });
  }
  return (
    <div className="dashboard-page">
      <aside className="dashboard-side">
        <div className="dashboard-brand">
          <span className="crest">
            <span>SA</span>
            <i>✦</i>
          </span>
          <span>
            <b>SACT</b>
            <small>{role} workspace</small>
          </span>
        </div>
        <nav>
          <a className="active" href="#overview">
            Overview
          </a>
          <a href="#academics">
            {role === "Student" ? "My academics" : "Teaching & results"}
          </a>
          <a href="#announcements">Announcements</a>
        </nav>
        <button onClick={logout} className="dashboard-logout">
          <LogOut size={16} />
          Sign out
        </button>
      </aside>
      <div className="dashboard-main">
        <div className="dashboard-top">
          <span className="eyebrow">SACT DIGITAL CAMPUS · 2026/27</span>
          <span className="dashboard-avatar">
            {user.name
              .split(" ")
              .map((p) => p[0])
              .slice(0, 2)
              .join("")}
          </span>
        </div>
        <section id="overview" className="dashboard-welcome">
          <div>
            <span className="eyebrow">YOUR {role.toUpperCase()} PORTAL</span>
            <h1>
              Good morning, <em>{user.name.split(" ")[0]}.</em>
            </h1>
            <p>
              {role === "Student"
                ? "Your next class, your latest results and your SACT community—all in one place."
                : "Your teaching resources and secure result-submission workspace."}
            </p>
          </div>
          <div className="dashboard-id">
            <span>PORTAL NUMBER</span>
            <strong>{user.portalNumber}</strong>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(user.portalNumber);
                } catch {}
              }}
            >
              <Copy size={13} /> Copy
            </button>
          </div>
        </section>
        {role === "Student" ? (
          <>
            <div className="dashboard-stats">
              <div>
                <span>Current GPA</span>
                <strong>
                  3.74 <small>/ 4.00</small>
                </strong>
                <small>Strong standing</small>
              </div>
              <div>
                <span>Registered units</span>
                <strong>
                  18 <small>units</small>
                </strong>
                <small>2026/27 · First semester</small>
              </div>
              <div>
                <span>Fees status</span>
                <strong className="fees-clear">
                  Cleared <Check size={18} />
                </strong>
                <small>All current charges settled</small>
              </div>
            </div>
            <section
              id="academics"
              data-print-target="results"
              className="dashboard-panel"
            >
              <div className="panel-heading">
                <div>
                  <span className="eyebrow">ACADEMIC RECORD</span>
                  <h2>Your results</h2>
                </div>
                <select
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                >
                  <option>First Semester</option>
                  <option>Second Semester</option>
                </select>
              </div>
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Course</th>
                      <th>Course title</th>
                      <th>Units</th>
                      <th>CA</th>
                      <th>Exam</th>
                      <th>Total</th>
                      <th>Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sampleResults.map((item) => (
                      <tr key={item.code}>
                        <td>{item.code}</td>
                        <td>{item.title}</td>
                        <td>{item.units}</td>
                        <td>{item.ca}</td>
                        <td>{item.exam}</td>
                        <td>{item.total}</td>
                        <td>
                          <span className="grade-pill">{item.grade}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="results-summary">
                <span>
                  Semester GPA <b>3.75</b>
                </span>
                <span>
                  Cumulative GPA <b>3.74</b>
                </span>
                <button className="text-link" onClick={() => window.print()}>
                  <Printer size={15} /> Print results
                </button>
              </div>
            </section>
            <div className="dashboard-two-col">
              <section className="dashboard-panel">
                <span className="eyebrow">UP NEXT · TODAY</span>
                <h2>Your timetable</h2>
                <div className="class-item">
                  <time>10:00</time>
                  <span>
                    <b>Software Engineering</b>
                    <small>CSC 401 · Engineering Block, Room 2B</small>
                  </span>
                </div>
                <div className="class-item">
                  <time>14:00</time>
                  <span>
                    <b>Applied Statistics</b>
                    <small>MTH 411 · Science Complex, Lab 1</small>
                  </span>
                </div>
              </section>
              <section id="announcements" className="dashboard-panel">
                <span className="eyebrow">FROM THE REGISTRAR</span>
                <h2>Campus notices</h2>
                <p className="announcement">
                  Course registration closes Friday, 18 September. Confirm your
                  selection before the deadline.
                </p>
                <p className="announcement">
                  The library's extended study hours begin next Monday.
                </p>
              </section>
            </div>
          </>
        ) : (
          <>
            <div className="dashboard-stats">
              <div>
                <span>Assigned courses</span>
                <strong>
                  4 <small>courses</small>
                </strong>
                <small>Current session</small>
              </div>
              <div>
                <span>Results submitted</span>
                <strong>
                  12 <small>this session</small>
                </strong>
                <small>Across 3 semesters</small>
              </div>
              <div>
                <span>Pending review</span>
                <strong>
                  1 <small>upload</small>
                </strong>
                <small>Awaiting academic office</small>
              </div>
            </div>
            <section id="academics" className="dashboard-panel upload-panel">
              <div className="panel-heading">
                <div>
                  <span className="eyebrow">SECURE ACADEMIC WORKSPACE</span>
                  <h2>Submit course results</h2>
                </div>
                <span className="secure-tag">
                  <LockKeyhole size={13} /> Secure mock upload
                </span>
              </div>
              <div className="upload-identity">
                <span>UPLOADED BY · LOCKED IDENTITY</span>
                <strong>{user.portalNumber}</strong>
                <small>{user.name} · Verified staff account</small>
              </div>
              <div className="upload-selects">
                <label>
                  Course
                  <select
                    value={uploadCourse}
                    onChange={(event) => setUploadCourse(event.target.value)}
                  >
                    <option>CSC 401 · Software Engineering</option>
                    <option>CSC 403 · Database Systems</option>
                    <option>CSC 405 · Computer Networks</option>
                  </select>
                </label>
                <label>
                  Session
                  <select
                    value={uploadSession}
                    onChange={(event) => setUploadSession(event.target.value)}
                  >
                    <option>2026/2027</option>
                    <option>2025/2026</option>
                  </select>
                </label>
                <label>
                  Semester
                  <select
                    value={uploadSemester}
                    onChange={(event) => setUploadSemester(event.target.value)}
                  >
                    <option>First Semester</option>
                    <option>Second Semester</option>
                  </select>
                </label>
                <label>
                  Assessment
                  <select
                    value={uploadAssessment}
                    onChange={(event) =>
                      setUploadAssessment(event.target.value)
                    }
                  >
                    <option>Examination</option>
                    <option>Continuous assessment</option>
                  </select>
                </label>
              </div>
              <label
                className="drop-zone"
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  void loadScoreFile(event.dataTransfer.files[0]);
                }}
              >
                <input
                  type="file"
                  accept=".csv,.xlsx"
                  onChange={(e) => void loadScoreFile(e.target.files?.[0])}
                />
                <FileSpreadsheet size={24} />
                <b>{upload ? upload.name : "Choose a CSV or spreadsheet"}</b>
                <span>Drag a file here, or browse to upload · CSV, XLSX</span>
              </label>
              {fileError && <p className="form-error">{fileError}</p>}
              <div className="score-preview">
                <div className="score-preview-heading">
                  <span className="eyebrow">
                    {loadedFile ? "FILE PREVIEW" : "EDIT SCORES"}
                  </span>
                  <small>
                    {scoreRows.filter(isValidScore).length} valid ·{" "}
                    {scoreRows.filter((row) => !isValidScore(row)).length}{" "}
                    require attention
                  </small>
                </div>
                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Student portal number</th>
                        <th>Score / 100</th>
                        <th>Validation</th>
                      </tr>
                    </thead>
                    <tbody>
                      {scoreRows.map((row, index) => {
                        const valid = isValidScore(row);
                        return (
                          <tr
                            key={`${row.studentId}-${index}`}
                            className={valid ? "" : "invalid-row"}
                          >
                            <td>
                              <input
                                aria-label={`Student portal number row ${index + 1}`}
                                value={row.studentId}
                                onChange={(event) =>
                                  updateScoreRow(
                                    index,
                                    "studentId",
                                    event.target.value,
                                  )
                                }
                              />
                            </td>
                            <td>
                              <input
                                aria-label={`Score row ${index + 1}`}
                                type="number"
                                min="0"
                                max="100"
                                value={row.score}
                                onChange={(event) =>
                                  updateScoreRow(
                                    index,
                                    "score",
                                    event.target.value,
                                  )
                                }
                              />
                            </td>
                            <td>
                              <span
                                className={valid ? "row-valid" : "row-invalid"}
                              >
                                {valid
                                  ? "Ready"
                                  : !row.studentId.startsWith("SACT/STU/")
                                    ? "Check ID"
                                    : "Score must be 0–100"}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="upload-divider">
                <span>OR ENTER A QUICK SCORE</span>
              </div>
              <div className="score-entry">
                <span>Student SACT/STU/2026/04821</span>
                <label>
                  Score out of 100
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                  />
                </label>
              </div>
              <button
                className="button button-primary"
                disabled={busy || scoreRows.some((row) => !isValidScore(row))}
                onClick={() => setConfirmOpen(true)}
              >
                {busy ? (
                  <>
                    <span className="spinner" />
                    Submitting securely…
                  </>
                ) : (
                  <>
                    Submit results <ArrowRight size={16} />
                  </>
                )}
              </button>
              {submitted && (
                <div className="success-panel">
                  <Check size={18} />
                  <span>
                    <b>Results received for review.</b>
                    <small>
                      Reference {referenceId} · Uploaded by {user.portalNumber}
                    </small>
                  </span>
                  <button
                    onClick={() => setSubmitted(false)}
                    aria-label="Dismiss"
                  >
                    <X size={15} />
                  </button>
                </div>
              )}
              {confirmOpen && (
                <div className="modal-backdrop">
                  <section
                    className="confirm-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="confirm-title"
                  >
                    <button
                      className="modal-close"
                      onClick={() => setConfirmOpen(false)}
                      aria-label="Close"
                    >
                      <X size={17} />
                    </button>
                    <span className="eyebrow">FINAL REVIEW</span>
                    <h2 id="confirm-title">Submit these results?</h2>
                    <p>
                      You are submitting {scoreRows.length} score records for
                      {` ${uploadCourse}, ${uploadSession} ${uploadSemester.toLowerCase()} (${uploadAssessment.toLowerCase()}). `}
                      This demonstration will mark the file as received for
                      review.
                    </p>
                    <div className="confirm-identity">
                      <span>UPLOADED BY</span>
                      <b>{user.portalNumber}</b>
                    </div>
                    <div className="confirm-actions">
                      <button
                        className="button button-outline"
                        disabled={busy}
                        onClick={() => setConfirmOpen(false)}
                      >
                        Go back
                      </button>
                      <button
                        className="button button-primary"
                        disabled={busy}
                        onClick={async () => {
                          setBusy(true);
                          await mockRequest(null, 1200);
                          const ref = `SACT-RSL-2026-${Math.floor(1000 + Math.random() * 9000)}`;
                          setReferenceId(ref);
                          setUploadHistory((history) => [
                            {
                              course: uploadCourse,
                              assessment: uploadAssessment,
                              date: "Just now",
                              status: "In review",
                            },
                            ...history,
                          ]);
                          setSubmitted(true);
                          setConfirmOpen(false);
                          setBusy(false);
                        }}
                      >
                        {busy ? (
                          <>
                            <span className="spinner" />
                            Submitting…
                          </>
                        ) : (
                          <>
                            Confirm submission <ArrowRight size={15} />
                          </>
                        )}
                      </button>
                    </div>
                  </section>
                </div>
              )}
            </section>
            <section className="dashboard-panel">
              <span className="eyebrow">RECENT ACTIVITY</span>
              <h2>Upload history</h2>
              <div className="history-table">
                <span>Course</span>
                <span>Assessment</span>
                <span>Submitted</span>
                <span>Status</span>
                {uploadHistory.map((entry, index) => (
                  <Fragment key={`${entry.course}-${index}`}>
                    <b>{entry.course}</b>
                    <span>{entry.assessment}</span>
                    <span>{entry.date}</span>
                    <i
                      className={entry.status === "Approved" ? "approved" : ""}
                    >
                      {entry.status}
                    </i>
                  </Fragment>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}

export function portalGuard(role: "Student" | "Staff") {
  return () => {
    if (typeof window !== "undefined") {
      const session = readJson<Account | null>("sact-demo-session", null);
      if (!session || session.role !== role)
        throw redirect({ to: "/portal/login" });
    }
  };
}

"use client";

import { type FormEvent, type ReactNode, useEffect, useMemo, useState } from "react";
import { Job, seedJobs } from "@/lib/jobs";

type Portal = "jobs" | "employer" | "admin";
type Application = {
  id: string;
  jobId: string;
  candidate: string;
  jobTitle: string;
  company: string;
  status: string;
  createdAt: string;
};

const categories = [
  { icon: "✦", name: "Customer support", count: "2.4k jobs", color: "lavender" },
  { icon: "↗", name: "Sales & marketing", count: "1.8k jobs", color: "peach" },
  { icon: "⌘", name: "IT & software", count: "1.2k jobs", color: "blue" },
  { icon: "◷", name: "Data entry", count: "960 jobs", color: "mint" },
  { icon: "♡", name: "Human resources", count: "640 jobs", color: "pink" },
  { icon: "＋", name: "View all categories", count: "50+ categories", color: "butter" },
];
const popularLocations = ["Mumbai", "Bengaluru", "Delhi NCR", "Pune", "Hyderabad"];

function readStored<T>(key: string, fallback: T): T {
  try {
    const stored = window.localStorage.getItem(key);
    return stored ? (JSON.parse(stored) as T) : fallback;
  } catch {
    return fallback;
  }
}

function Icon({
  name,
  size = 18,
}: {
  name: "search" | "pin" | "bookmark" | "briefcase" | "arrow" | "close" | "plus" | "spark" | "menu" | "check" | "bell" | "users" | "chart" | "clock" | "external" | "filter";
  size?: number;
}) {
  const paths: Record<typeof name, ReactNode> = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    bookmark: <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4z" />,
    briefcase: <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2" /></>,
    arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    plus: <><path d="M12 5v14m-7-7h14" /></>,
    spark: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m6-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm6-7.9a4 4 0 0 1 0 7.8M20 15a4 4 0 0 1 2 3.5V21" /></>,
    chart: <><path d="M3 3v18h18M18 17V9m-5 8V5m-5 12v-5" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    external: <><path d="M14 3h7v7m-1-6-9 9" /><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6" /></>,
    filter: <><path d="M4 7h16M7 12h10m-7 5h4" /></>,
  };
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

export default function Home() {
  const [portal, setPortal] = useState<Portal>("jobs");
  const [jobs, setJobs] = useState<Job[]>(seedJobs);
  const [saved, setSaved] = useState<string[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("All job types");
  const [salaryFloor, setSalaryFloor] = useState("Any salary");
  const [category, setCategory] = useState("All categories");
  const [view, setView] = useState<"discover" | "saved" | "applications">("discover");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showPostForm, setShowPostForm] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [candidateName, setCandidateName] = useState("Aarav Sharma");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    queueMicrotask(() => {
      setSaved(readStored("hirely-saved", []));
      setApplications(readStored("hirely-applications", []));
      setCandidateName(readStored("hirely-name", "Aarav Sharma"));
    });
    Promise.all([fetch("/api/jobs"), fetch("/api/applications")])
      .then(async ([jobsResponse, applicationsResponse]) => {
        if (!jobsResponse.ok || !applicationsResponse.ok) {
          throw new Error("The demo API returned an unsuccessful response.");
        }
        const [jobsData, applicationsData] = await Promise.all([
          jobsResponse.json() as Promise<{ jobs?: Job[] }>,
          applicationsResponse.json() as Promise<{ applications?: Application[] }>,
        ]);
        if (jobsData.jobs?.length) setJobs(jobsData.jobs);
        if (applicationsData.applications) setApplications(applicationsData.applications);
      })
      .catch(() => setNotice("Showing browser-saved applications and sample jobs because the demo API is unavailable."));
  }, []);

  useEffect(() => {
    window.localStorage.setItem("hirely-saved", JSON.stringify(saved));
  }, [saved]);
  useEffect(() => {
    window.localStorage.setItem("hirely-applications", JSON.stringify(applications));
  }, [applications]);

  const filteredJobs = useMemo(() => {
    let result = jobs;
    if (view === "saved") result = result.filter((job) => saved.includes(job.id));
    if (view === "applications") result = result.filter((job) => applications.some((application) => application.jobId === job.id));
    return result.filter((job) => {
      const needle = query.trim().toLowerCase();
      const matchesQuery = !needle || [job.title, job.company, job.category, ...job.tags].join(" ").toLowerCase().includes(needle);
      const matchesLocation = !location || job.location.toLowerCase().includes(location.toLowerCase());
      const matchesType = jobType === "All job types" || job.type === jobType;
      const matchesSalary = salaryFloor === "Any salary" || job.minSalary >= Number(salaryFloor);
      const matchesCategory = category === "All categories" || job.category === category;
      return matchesQuery && matchesLocation && matchesType && matchesSalary && matchesCategory;
    });
  }, [jobs, saved, applications, view, query, location, jobType, salaryFloor, category]);

  function toggleSaved(id: string) {
    setSaved((current) => current.includes(id) ? current.filter((savedId) => savedId !== id) : [id, ...current]);
  }

  async function applyToJob(job: Job) {
    if (applications.some((application) => application.jobId === job.id)) {
      setNotice("You’ve already applied to this role.");
      return;
    }
    const localApplication: Application = {
      id: `application-${Date.now()}`,
      jobId: job.id,
      candidate: candidateName,
      jobTitle: job.title,
      company: job.company,
      status: "Applied",
      createdAt: new Date().toISOString(),
    };
    let apiError = false;
    let savedApplication = localApplication;
    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(localApplication),
      });
      if (!response.ok) {
        const data = await response.json() as { error?: string };
        if (response.status === 409) {
          setNotice(data.error || "You have already applied to this job.");
          return;
        }
        throw new Error(data.error || "The application service is unavailable.");
      }
      const data = await response.json() as { application: Application };
      savedApplication = data.application;
    } catch {
      apiError = true;
    }
    setApplications((current) => [savedApplication, ...current]);
    setNotice(apiError ? "Demo application saved in this browser; the API could not record it." : `Application sent to ${job.company}. Good luck!`);
    setSelectedJob(null);
  }

  async function changeApplicationStatus(applicationId: string, status: string) {
    const previous = applications;
    setApplications((current) =>
      current.map((application) =>
        application.id === applicationId ? { ...application, status } : application,
      ),
    );
    try {
      const response = await fetch("/api/applications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: applicationId, status }),
      });
      if (!response.ok) {
        const data = await response.json() as { error?: string };
        throw new Error(data.error || "The application could not be updated.");
      }
    } catch (error) {
      setApplications(previous);
      setNotice(error instanceof Error ? error.message : "The application could not be updated.");
    }
  }

  async function createJob(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = {
      title: String(form.get("title") || ""),
      company: String(form.get("company") || ""),
      location: String(form.get("location") || ""),
      type: String(form.get("type") || ""),
      salary: String(form.get("salary") || ""),
      experience: String(form.get("experience") || "Any experience"),
      category: String(form.get("category") || "Other"),
      description: String(form.get("description") || ""),
      tags: String(form.get("tags") || "").split(",").map((tag) => tag.trim()).filter(Boolean),
      minSalary: Number(form.get("minSalary")) || 0,
    };
    try {
      const response = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not publish job.");
      setJobs((current) => [data.job as Job, ...current]);
      setShowPostForm(false);
      setNotice("Your job is live and ready to receive applications.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Could not publish job.");
    }
  }

  function choosePortal(next: Portal) {
    setPortal(next);
    setMobileMenu(false);
    setView("discover");
  }

  const activeJobCount = jobs.length;
  const applicantCount = applications.length + 1284;

  return (
    <main>
      <header className="topbar">
        <div className="topbar-inner">
          <button className="brand" onClick={() => choosePortal("jobs")} aria-label="Hirely home">
            <span className="brand-mark">h<span>.</span></span><span className="brand-name">hirely</span>
          </button>
          <button className="mobile-menu" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle navigation"><Icon name="menu" /></button>
          <nav className={`main-nav ${mobileMenu ? "nav-open" : ""}`}>
            <button className={portal === "jobs" ? "nav-link nav-active" : "nav-link"} onClick={() => choosePortal("jobs")}>Find jobs</button>
            <button className={portal === "employer" ? "nav-link nav-active" : "nav-link"} onClick={() => choosePortal("employer")}>For employers</button>
            <a className="nav-link" href="#career-tips" onClick={() => setMobileMenu(false)}>Career tips</a>
          </nav>
          <div className="nav-actions">
            <button className="signin-button" onClick={() => setShowProfile(true)}>Sign in</button>
            <button className="primary-button nav-post" onClick={() => { setPortal("employer"); setShowPostForm(true); }}>Post a job <Icon name="arrow" size={15} /></button>
          </div>
        </div>
      </header>

      <div className="portal-strip">
        <div className="portal-inner">
          <span className="portal-label">DEMO PORTAL</span>
          <span className="portal-caption">Explore the platform as</span>
          <div className="portal-switch" role="group" aria-label="Select demo portal">
            <button className={portal === "jobs" ? "portal-option selected" : "portal-option"} onClick={() => choosePortal("jobs")}>Job seeker</button>
            <button className={portal === "employer" ? "portal-option selected" : "portal-option"} onClick={() => choosePortal("employer")}>Employer</button>
            <button className={portal === "admin" ? "portal-option selected" : "portal-option"} onClick={() => choosePortal("admin")}>Admin</button>
          </div>
          <span className="demo-note">Demo data · no account needed</span>
        </div>
      </div>

      {portal === "jobs" && (
        <>
          <section className="hero">
            <div className="hero-inner">
              <div className="hero-copy">
                <div className="eyebrow"><span className="eyebrow-dot" /> INDIA’S JOBS, ALL IN ONE PLACE</div>
                <h1>Find work that<br /> <span>works for you.</span></h1>
                <p className="hero-subtitle">A better job is closer than you think. Explore trusted opportunities from companies that are hiring right now.</p>
                <div className="search-panel">
                  <label className="search-field">
                    <Icon name="search" size={19} />
                    <input aria-label="Search jobs, skills, or companies" placeholder="Job title, skill, or company" value={query} onChange={(event) => setQuery(event.target.value)} />
                  </label>
                  <span className="search-divider" />
                  <label className="search-field location-field">
                    <Icon name="pin" size={19} />
                    <input aria-label="Job location" placeholder="City or locality" value={location} onChange={(event) => setLocation(event.target.value)} />
                  </label>
                  <button className="primary-button search-button" onClick={() => { setView("discover"); document.getElementById("job-results")?.scrollIntoView({ behavior: "smooth" }); }}>Search jobs <Icon name="arrow" size={16} /></button>
                </div>
                <div className="popular-searches"><span>Popular:</span>{popularLocations.map((city) => <button key={city} onClick={() => setLocation(city === "Delhi NCR" ? "Delhi" : city)}>{city}</button>)}</div>
              </div>
              <div className="hero-visual" aria-hidden="true">
                <div className="hero-blob" />
                <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
                <div className="hero-person"><div className="person-hair" /><div className="person-face"><span /><i /></div><div className="person-body"><div className="person-shirt"><span>✦</span></div></div></div>
                <div className="floating-card card-match"><span className="match-icon"><Icon name="spark" size={17} /></span><span><b>Great match!</b><small>Your skills are in demand</small></span><span className="match-score">92%</span></div>
                <div className="floating-card card-hired"><span className="hired-icon">✓</span><span><b>New opportunity</b><small>Frontend Developer · Bengaluru</small></span></div>
                <div className="visual-caption"><span className="caption-dot" /> Good things happen here</div>
              </div>
              <div className="hero-stats"><div><strong>50k<span>+</span></strong><small>active jobs</small></div><i /><div><strong>12k<span>+</span></strong><small>companies hiring</small></div><i /><div><strong>4.8<span>/5</span></strong><small>job seeker rating</small></div></div>
            </div>
          </section>

          <section className="category-section content-width">
            <div className="section-heading"><div><div className="eyebrow">A LITTLE SOMETHING FOR EVERYONE</div><h2>Explore by category</h2></div><button className="text-link" onClick={() => { setCategory("All categories"); document.getElementById("job-results")?.scrollIntoView({ behavior: "smooth" }); }}>See all categories <Icon name="arrow" size={15} /></button></div>
            <div className="category-grid">{categories.map((item) => <button className="category-card" key={item.name} onClick={() => { setCategory(item.name === "View all categories" ? "All categories" : item.name); setView("discover"); document.getElementById("job-results")?.scrollIntoView({ behavior: "smooth" }); }}><span className={`category-icon ${item.color}`}>{item.icon}</span><span className="category-name">{item.name}</span><span className="category-count">{item.count}</span><span className="category-arrow">↗</span></button>)}</div>
          </section>

          <section className="jobs-section" id="job-results">
            <div className="content-width">
              <div className="section-heading jobs-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> HANDPICKED FOR YOU</div><h2>{view === "saved" ? "Your saved jobs" : view === "applications" ? "Your applications" : "Jobs worth a closer look"}</h2><p className="section-subtitle">Good roles, fair pay, and teams that care. Your next step could be right here.</p></div><button className="text-link desktop-link" onClick={() => setView("applications")}>Track applications <Icon name="arrow" size={15} /></button></div>
              <div className="job-toolbar">
                <div className="view-tabs"><button className={view === "discover" ? "view-tab active" : "view-tab"} onClick={() => setView("discover")}>All jobs <span>{jobs.length}</span></button><button className={view === "saved" ? "view-tab active" : "view-tab"} onClick={() => setView("saved")}>Saved <span>{saved.length}</span></button><button className={view === "applications" ? "view-tab active" : "view-tab"} onClick={() => setView("applications")}>Applied <span>{applications.length}</span></button></div>
                <div className="filter-row">
                  <label className="filter-select"><Icon name="filter" size={16} /><select aria-label="Filter by job type" value={jobType} onChange={(event) => setJobType(event.target.value)}><option>All job types</option><option>Full-time</option><option>Part-time</option><option>Internship</option><option>Work from home</option></select></label>
                  <label className="filter-select"><select aria-label="Filter by minimum salary" value={salaryFloor} onChange={(event) => setSalaryFloor(event.target.value)}><option>Any salary</option><option value="2">₹2 LPA+</option><option value="4">₹4 LPA+</option><option value="8">₹8 LPA+</option></select></label>
                </div>
              </div>
              {(category !== "All categories" || query || location) && <div className="active-filters"><span>Showing: {category !== "All categories" ? category : "All categories"}{location ? ` · ${location}` : ""}{query ? ` · “${query}”` : ""}</span><button onClick={() => { setCategory("All categories"); setQuery(""); setLocation(""); setJobType("All job types"); setSalaryFloor("Any salary"); }}>Clear filters ×</button></div>}
              <div className="job-grid">
                {filteredJobs.map((job) => <article className="job-card" key={job.id}>
                  <div className="job-card-top"><div className="company-logo" style={{ backgroundColor: job.color }}>{job.initials}</div><button className={`save-button ${saved.includes(job.id) ? "is-saved" : ""}`} onClick={() => toggleSaved(job.id)} aria-label={saved.includes(job.id) ? "Remove saved job" : "Save job"}><Icon name="bookmark" size={18} /></button></div>
                  <div className="job-title-row">{job.featured && <span className="featured-pill"><span /> Featured</span>}<span className="job-posted">{job.posted}</span></div>
                  <button className="job-title" onClick={() => setSelectedJob(job)}>{job.title}</button><div className="job-company">{job.company}<span className="verified-mark">✓</span></div>
                  <div className="job-meta"><span><Icon name="pin" size={14} />{job.location}</span><span><Icon name="briefcase" size={14} />{job.experience}</span></div>
                  <div className="job-salary">{job.salary}</div>
                  <div className="job-tags">{job.tags.slice(0, 2).map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <div className="job-card-footer"><span>{job.applicants} applied</span><button onClick={() => setSelectedJob(job)}>View job <Icon name="arrow" size={14} /></button></div>
                </article>)}
              </div>
              {filteredJobs.length === 0 && <div className="empty-state"><span className="empty-icon"><Icon name="search" size={22} /></span><h3>No jobs found just yet</h3><p>Try a different search or clear some filters to see more opportunities.</p><button className="secondary-button" onClick={() => { setQuery(""); setLocation(""); setCategory("All categories"); setJobType("All job types"); setSalaryFloor("Any salary"); setView("discover"); }}>Clear search</button></div>}
              {view === "discover" && <div className="load-more"><span>Showing {filteredJobs.length} of {activeJobCount} great opportunities</span><button className="secondary-button" onClick={() => { setQuery(""); setLocation(""); setJobType("All job types"); setSalaryFloor("Any salary"); setCategory("All categories"); }}>Browse all jobs <Icon name="arrow" size={15} /></button></div>}
            </div>
          </section>

          <section className="career-section" id="career-tips"><div className="content-width career-inner"><div className="career-icon"><Icon name="spark" size={25} /></div><div><div className="eyebrow">A LITTLE HELP GOES A LONG WAY</div><h2>Your career, with a side of good advice.</h2><p>Practical tips for your resume, interviews, and everything in between.</p></div><button className="secondary-button" onClick={() => setNotice("Career guides are coming soon. Stay tuned!")}>Explore career guides <Icon name="arrow" size={15} /></button></div></section>
          <footer className="footer"><div className="content-width footer-inner"><span className="footer-brand">hirely<span>.</span></span><span>Made for every kind of career in India.</span><span>© 2026 Hirely · Demo marketplace</span></div></footer>
        </>
      )}

      {portal === "employer" && <section className="dashboard-page"><div className="content-width">
        <div className="dashboard-welcome"><div><div className="eyebrow"><span className="eyebrow-dot" /> EMPLOYER WORKSPACE</div><h1>Good morning, <span>team.</span></h1><p>Your hiring journey, all in one place. Here&apos;s how things are looking.</p></div><button className="primary-button" onClick={() => setShowPostForm(true)}><Icon name="plus" size={17} /> Create a job</button></div>
        <div className="metric-grid"><div className="metric-card"><span className="metric-icon blue"><Icon name="briefcase" /></span><span className="metric-label">Active job posts</span><strong>{activeJobCount}</strong><small><b>+2</b> this month</small></div><div className="metric-card"><span className="metric-icon purple"><Icon name="users" /></span><span className="metric-label">Total applicants</span><strong>{applicantCount.toLocaleString("en-IN")}</strong><small><b>+18%</b> from last month</small></div><div className="metric-card"><span className="metric-icon green"><Icon name="chart" /></span><span className="metric-label">Profile views</span><strong>3,842</strong><small><b>+12%</b> from last month</small></div><div className="metric-card"><span className="metric-icon peach"><Icon name="clock" /></span><span className="metric-label">Shortlisted</span><strong>{applications.filter((application) => application.status === "Shortlisted").length + 24}</strong><small>Ready for next steps</small></div></div>
        <div className="dashboard-columns"><div className="dashboard-panel applicants-panel"><div className="panel-heading"><div><h2>Recent applicants</h2><p>Keep the conversation moving.</p></div><span className="panel-count">{applications.length} new</span></div>{applications.length ? <div className="applicant-list">{applications.map((application) => <div className="applicant-row" key={application.id}><div className="avatar">{application.candidate.slice(0, 1)}</div><div className="applicant-info"><strong>{application.candidate}</strong><span>{application.jobTitle} · {application.company}</span></div><select className="application-status-select" aria-label={`Update ${application.candidate}'s application status`} value={application.status} onChange={(event) => changeApplicationStatus(application.id, event.target.value)}><option>Applied</option><option>Shortlisted</option><option>Interview</option><option>Rejected</option></select><button className="icon-button" aria-label="View applicant" onClick={() => setNotice(`Viewing ${application.candidate}'s application.`)}><Icon name="arrow" size={16} /></button></div>)}</div> : <div className="panel-empty"><span className="empty-icon"><Icon name="users" /></span><strong>Your next great hire starts here.</strong><p>Publish a role to meet qualified candidates.</p><button className="text-link" onClick={() => setShowPostForm(true)}>Post your first job <Icon name="arrow" size={14} /></button></div>}</div><div className="dashboard-panel quick-panel"><div className="panel-heading"><div><h2>Hiring snapshot</h2><p>A quick look at your workspace.</p></div><span className="snapshot-mark">✦</span></div><div className="snapshot-row"><span>Jobs accepting applications</span><b>{activeJobCount}</b></div><div className="snapshot-row"><span>Applications to review</span><b>{applications.length || 12}</b></div><div className="snapshot-row"><span>Interviews this week</span><b>4</b></div><div className="snapshot-tip"><span>✦</span><p><strong>A small tip</strong> Jobs with salary details get 2× more relevant applicants.</p></div></div></div>
        <div className="dashboard-panel manage-panel"><div className="panel-heading"><div><h2>Your job posts</h2><p>Manage your open roles and the people applying.</p></div><button className="secondary-button" onClick={() => setShowPostForm(true)}><Icon name="plus" size={15} /> New listing</button></div><div className="table-wrap"><table className="jobs-table"><thead><tr><th>JOB TITLE</th><th>LOCATION</th><th>APPLICANTS</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>{jobs.slice(0, 7).map((job) => <tr key={job.id}><td><strong>{job.title}</strong><span>{job.company} · {job.type}</span></td><td>{job.location}</td><td>{job.applicants}</td><td><span className="status-pill status-live">● Live</span></td><td><button className="table-action" onClick={() => setSelectedJob(job)}>Manage <Icon name="arrow" size={14} /></button></td></tr>)}</tbody></table></div></div>
      </div></section>}

      {portal === "admin" && <section className="dashboard-page admin-page"><div className="content-width">
        <div className="dashboard-welcome"><div><div className="eyebrow"><span className="eyebrow-dot" /> PLATFORM ADMINISTRATION</div><h1>Good morning, <span>admin.</span></h1><p>Your marketplace at a glance. Keep the community safe and growing.</p></div><button className="secondary-button" onClick={() => setNotice("Your analytics report is ready to export.")}>Export report <Icon name="external" size={15} /></button></div>
        <div className="metric-grid"><div className="metric-card"><span className="metric-icon blue"><Icon name="users" /></span><span className="metric-label">Registered job seekers</span><strong>24,680</strong><small><b>+8.4%</b> this month</small></div><div className="metric-card"><span className="metric-icon purple"><Icon name="briefcase" /></span><span className="metric-label">Employer accounts</span><strong>3,240</strong><small><b>+5.2%</b> this month</small></div><div className="metric-card"><span className="metric-icon green"><Icon name="chart" /></span><span className="metric-label">Live job listings</span><strong>{activeJobCount}</strong><small><b>+12.1%</b> this month</small></div><div className="metric-card"><span className="metric-icon peach"><Icon name="clock" /></span><span className="metric-label">Need your attention</span><strong>7</strong><small>4 companies · 3 job posts</small></div></div>
        <div className="dashboard-columns"><div className="dashboard-panel applicants-panel"><div className="panel-heading"><div><h2>Review queue</h2><p>Items waiting for a quick check.</p></div><span className="panel-count">7 pending</span></div>{[["Aster Labs", "Company verification", "2 hours ago"], ["Bright Path Retail", "Company verification", "5 hours ago"], ["Marketing Associate", "Job listing review", "Yesterday"], ["Remote Data Entry", "Job listing review", "Yesterday"]].map(([name, task, time], index) => <div className="review-row" key={name}><span className={`review-icon ${index < 2 ? "review-company" : "review-job"}`}>{index < 2 ? "C" : "J"}</span><span className="review-info"><strong>{name}</strong><small>{task} · {time}</small></span><button className="review-approve" onClick={(event) => { event.currentTarget.textContent = "Approved"; event.currentTarget.classList.add("approved"); }}>Approve</button><button className="review-details" onClick={() => setNotice(`Reviewing ${name}.`)}>Review <Icon name="arrow" size={14} /></button></div>)}</div><div className="dashboard-panel quick-panel"><div className="panel-heading"><div><h2>Marketplace health</h2><p>Community and platform signals.</p></div><span className="snapshot-mark">✦</span></div><div className="health-score"><strong>98.6<span>%</span></strong><span>Trust & safety score</span><div className="health-bar"><i /></div></div><div className="snapshot-row"><span>Successful applications</span><b>6,842</b></div><div className="snapshot-row"><span>Candidate satisfaction</span><b>4.8 / 5</b></div><div className="snapshot-row"><span>Reports to resolve</span><b>3</b></div></div></div>
        <div className="dashboard-panel manage-panel"><div className="panel-heading"><div><h2>Latest job listings</h2><p>Monitor published roles across the marketplace.</p></div><button className="secondary-button" onClick={() => choosePortal("jobs")}>View job board <Icon name="arrow" size={15} /></button></div><div className="table-wrap"><table className="jobs-table"><thead><tr><th>JOB TITLE</th><th>COMPANY</th><th>LOCATION</th><th>APPLICANTS</th><th>STATUS</th></tr></thead><tbody>{jobs.slice(0, 6).map((job) => <tr key={job.id}><td><strong>{job.title}</strong><span>{job.type} · {job.posted}</span></td><td>{job.company}</td><td>{job.location}</td><td>{job.applicants}</td><td><span className="status-pill status-live">● Approved</span></td></tr>)}</tbody></table></div></div>
      </div></section>}

      {showPostForm && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowPostForm(false); }}><section className="modal post-modal" role="dialog" aria-modal="true" aria-labelledby="post-title"><button className="modal-close" onClick={() => setShowPostForm(false)} aria-label="Close"><Icon name="close" /></button><div className="modal-eyebrow">FIND YOUR NEXT GREAT HIRE</div><h2 id="post-title">Create a job listing</h2><p className="modal-intro">Share a few details to get your role in front of the right people.</p><form className="post-form" onSubmit={createJob}><label>Job title<input name="title" placeholder="e.g. Customer Support Executive" required /></label><div className="form-two-col"><label>Company name<input name="company" placeholder="Your company" required /></label><label>Location<input name="location" placeholder="City, state" required /></label></div><div className="form-two-col"><label>Job type<select name="type"><option>Full-time</option><option>Part-time</option><option>Internship</option><option>Work from home</option></select></label><label>Salary range<input name="salary" placeholder="e.g. ₹4 – 6 LPA" required /></label></div><div className="form-two-col"><label>Experience<input name="experience" placeholder="e.g. 0–2 years" /></label><label>Category<select name="category">{categories.slice(0, 5).map((item) => <option key={item.name}>{item.name}</option>)}<option>Design</option><option>Accounting</option><option>Delivery</option><option>Other</option></select></label></div><label>What will they do?<textarea name="description" rows={3} placeholder="A short overview of the role and your team…" /></label><label>Skills <span className="optional-label">Optional · separate with commas</span><input name="tags" placeholder="Communication, Excel, customer care" /></label><button className="primary-button form-submit" type="submit">Publish job <Icon name="arrow" size={16} /></button><p className="demo-disclaimer">Demo listing · Visible in this preview session</p></form></section></div>}

      {selectedJob && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedJob(null); }}><section className="modal detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title"><button className="modal-close" onClick={() => setSelectedJob(null)} aria-label="Close"><Icon name="close" /></button><div className="detail-company-row"><div className="company-logo large-logo" style={{ backgroundColor: selectedJob.color }}>{selectedJob.initials}</div><div><span className="detail-company-name">{selectedJob.company}<span className="verified-mark">✓</span></span><span className="detail-posted">Posted {selectedJob.posted}</span></div><button className={`save-button detail-save ${saved.includes(selectedJob.id) ? "is-saved" : ""}`} onClick={() => toggleSaved(selectedJob.id)} aria-label="Save job"><Icon name="bookmark" /></button></div><h2 id="detail-title">{selectedJob.title}</h2><div className="detail-meta"><span><Icon name="pin" size={16} />{selectedJob.location}</span><span><Icon name="briefcase" size={16} />{selectedJob.experience}</span><span><Icon name="clock" size={16} />{selectedJob.type}</span></div><div className="detail-salary">{selectedJob.salary}<small>Salary</small></div><div className="detail-divider" /><h3>About the role</h3><p className="detail-description">{selectedJob.description}</p><h3>What you’ll bring</h3><div className="detail-tags">{selectedJob.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="detail-bottom"><span><Icon name="users" size={15} /> {selectedJob.applicants} people applied</span><button className="primary-button" onClick={() => applyToJob(selectedJob)}>{applications.some((application) => application.jobId === selectedJob.id) ? "Already applied" : "Apply now"} <Icon name="arrow" size={16} /></button></div><p className="demo-disclaimer">Your demo application is saved to this browser.</p></section></div>}

      {showProfile && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowProfile(false); }}><section className="modal profile-modal" role="dialog" aria-modal="true" aria-labelledby="profile-title"><button className="modal-close" onClick={() => setShowProfile(false)} aria-label="Close"><Icon name="close" /></button><div className="profile-art"><span>h.</span></div><div className="modal-eyebrow">WELCOME TO HIRELY</div><h2 id="profile-title">Make yourself at home.</h2><p className="modal-intro">This preview works without an account. Set a name to personalize your demo applications.</p><form onSubmit={(event) => { event.preventDefault(); const data = new FormData(event.currentTarget); const name = String(data.get("name") || "Aarav Sharma").trim(); setCandidateName(name); window.localStorage.setItem("hirely-name", JSON.stringify(name)); setShowProfile(false); setNotice(`Welcome, ${name}! Your profile is ready.`); }} className="post-form"><label>Your name<input name="name" defaultValue={candidateName} required /></label><label>Email address<input name="email" type="email" placeholder="you@example.com" /></label><button className="primary-button form-submit" type="submit">Continue <Icon name="arrow" size={16} /></button><p className="demo-disclaimer">Demo sign-in only · OTP, Google login, and account security need provider setup.</p></form></section></div>}

      {notice && <div className="toast" role="status"><span className="toast-check"><Icon name="check" size={16} /></span>{notice}<button onClick={() => setNotice("")} aria-label="Dismiss notification"><Icon name="close" size={15} /></button></div>}
    </main>
  );
}

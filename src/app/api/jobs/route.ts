import { NextResponse } from "next/server";
import { createJob, getJobs } from "@/lib/demo-store";
import type { Job } from "@/lib/jobs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim().toLowerCase();
  const location = searchParams.get("location")?.trim().toLowerCase();
  const type = searchParams.get("type");
  const category = searchParams.get("category");

  const results = (await getJobs()).filter((job) => {
    const matchesQuery =
      !query ||
      [job.title, job.company, job.category, ...job.tags]
        .join(" ")
        .toLowerCase()
        .includes(query);
    const matchesLocation =
      !location || job.location.toLowerCase().includes(location);
    return (
      matchesQuery &&
      matchesLocation &&
      (!type || type === "All job types" || job.type === type) &&
      (!category || category === "All categories" || job.category === category)
    );
  });

  return NextResponse.json({ jobs: results });
}

export async function POST(request: Request) {
  const body = await request.json() as Record<string, unknown>;
  const text = (value: unknown) => typeof value === "string" ? value.trim() : "";
  const required = ["title", "company", "location", "type", "salary"] as const;
  if (required.some((field) => !text(body[field]))) {
    return NextResponse.json(
      { error: "Job title, company, location, job type, and salary are required." },
      { status: 400 },
    );
  }
  if (
    body.tags !== undefined &&
    (!Array.isArray(body.tags) || body.tags.some((tag) => typeof tag !== "string"))
  ) {
    return NextResponse.json({ error: "Skills must be a list of text values." }, { status: 400 });
  }

  const job: Job = {
    id: `job-${Date.now()}`,
    title: text(body.title),
    company: text(body.company),
    initials: text(body.company).slice(0, 1).toUpperCase(),
    color: "#e9eaff",
    location: text(body.location),
    type: text(body.type),
    salary: text(body.salary),
    minSalary: Number.isFinite(Number(body.minSalary)) && Number(body.minSalary) > 0 ? Number(body.minSalary) : 0,
    experience: text(body.experience) || "Any experience",
    category: text(body.category) || "Other",
    posted: "Just now",
    applicants: 0,
    tags: Array.isArray(body.tags) ? body.tags.map((tag) => (tag as string).trim()).filter(Boolean) : [],
    description: text(body.description) || "More details coming soon.",
  };
  const createdJob = await createJob(job);
  return NextResponse.json({ job: createdJob }, { status: 201 });
}

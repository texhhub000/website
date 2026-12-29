import { NextResponse } from "next/server";
import {
  createApplication,
  getApplications,
  updateApplicationStatus,
  type DemoApplication,
} from "@/lib/demo-store";

export async function GET() {
  return NextResponse.json({ applications: await getApplications() });
}

export async function POST(request: Request) {
  const body = await request.json() as Record<string, unknown>;
  const text = (value: unknown) => typeof value === "string" ? value.trim() : "";
  if (!text(body.jobId) || !text(body.candidate) || !text(body.jobTitle)) {
    return NextResponse.json(
      { error: "Job and candidate details are required to apply." },
      { status: 400 },
    );
  }
  const application: DemoApplication = {
    id: `application-${Date.now()}`,
    jobId: text(body.jobId),
    candidate: text(body.candidate),
    jobTitle: text(body.jobTitle),
    company: text(body.company) || "Company",
    status: "Applied",
    createdAt: new Date().toISOString(),
  };
  const createdApplication = await createApplication(application);
  if (!createdApplication) {
    return NextResponse.json(
      { error: "You have already applied to this job." },
      { status: 409 },
    );
  }
  return NextResponse.json({ application: createdApplication }, { status: 201 });
}

export async function PATCH(request: Request) {
  const body = await request.json() as Record<string, unknown>;
  const text = (value: unknown) => typeof value === "string" ? value.trim() : "";
  const id = text(body.id);
  const status = text(body.status);
  const allowedStatuses = ["Applied", "Shortlisted", "Interview", "Rejected"] as const;
  if (!id || !allowedStatuses.includes(status as (typeof allowedStatuses)[number])) {
    return NextResponse.json(
      { error: "A valid application ID and status are required." },
      { status: 400 },
    );
  }
  const application = await updateApplicationStatus(
    id,
    status as (typeof allowedStatuses)[number],
  );
  if (!application) {
    return NextResponse.json({ error: "Application not found." }, { status: 404 });
  }
  return NextResponse.json({ application });
}

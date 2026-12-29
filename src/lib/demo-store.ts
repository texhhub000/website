import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { seedJobs, type Job } from "@/lib/jobs";

export type DemoApplication = {
  id: string;
  jobId: string;
  candidate: string;
  jobTitle: string;
  company: string;
  status: "Applied" | "Shortlisted" | "Interview" | "Rejected";
  createdAt: string;
};

type DemoStore = { jobs: Job[]; applications: DemoApplication[] };

const storePath = join(process.cwd(), ".data", "portal-store.json");
let writeQueue: Promise<void> = Promise.resolve();

async function readStore(): Promise<DemoStore> {
  try {
    const raw = await readFile(storePath, "utf8");
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed !== "object" ||
      parsed === null ||
      !("jobs" in parsed) ||
      !Array.isArray(parsed.jobs) ||
      !("applications" in parsed) ||
      !Array.isArray(parsed.applications)
    ) {
      throw new Error("The demo data file has an invalid format.");
    }
    return parsed as DemoStore;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return { jobs: [...seedJobs], applications: [] };
    }
    throw error;
  }
}

async function updateStore<T>(update: (store: DemoStore) => T): Promise<T> {
  const operation = writeQueue.then(async () => {
    const store = await readStore();
    const result = update(store);
    await mkdir(join(process.cwd(), ".data"), { recursive: true });
    const temporaryPath = `${storePath}.${process.pid}.tmp`;
    await writeFile(temporaryPath, JSON.stringify(store, null, 2), "utf8");
    await rename(temporaryPath, storePath);
    return result;
  });
  writeQueue = operation.then(() => undefined, () => undefined);
  return operation;
}

export async function getJobs() {
  return (await readStore()).jobs;
}

export async function createJob(job: Job) {
  return updateStore((store) => {
    store.jobs.unshift(job);
    return job;
  });
}

export async function getApplications() {
  return (await readStore()).applications;
}

export async function createApplication(application: DemoApplication) {
  return updateStore((store) => {
    if (store.applications.some((item) => item.jobId === application.jobId)) {
      return null;
    }
    store.applications.unshift(application);
    return application;
  });
}

export async function updateApplicationStatus(
  id: string,
  status: DemoApplication["status"],
) {
  return updateStore((store) => {
    const application = store.applications.find((item) => item.id === id);
    if (!application) return null;
    application.status = status;
    return application;
  });
}

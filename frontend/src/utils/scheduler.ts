import { Job, Machine, Schedule, Worker } from "@/types/scheduling";

const PRIORITY_WEIGHT: Record<string, number> = { High: 3, Medium: 2, Low: 1 };

export function generateSchedule(
  jobs: Job[],
  workers: Worker[],
  machines: Machine[]
): Schedule[] {
  const pendingJobs = jobs
    .filter((j) => j.status === "Pending" || j.status === "Waiting")
    .sort((a, b) => {
      const pw = PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
      if (pw !== 0) return pw;
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    });

  const availableWorkers = new Set(
    workers.filter((w) => w.availability === "Available").map((w) => w.worker_id)
  );
  const freeMachines = new Set(
    machines.filter((m) => m.status === "FREE").map((m) => m.machine_id)
  );

  const schedules: Schedule[] = [];
  const now = new Date();

  for (const job of pendingJobs) {
    // Find a matching worker (skill match)
    const matchedWorker = workers.find(
      (w) => availableWorkers.has(w.worker_id) && w.skill.toLowerCase() === job.required_skill.toLowerCase()
    );
    if (!matchedWorker) continue;

    // Find a matching machine (type match)
    const matchedMachine = machines.find(
      (m) => freeMachines.has(m.machine_id) && m.type.toLowerCase() === job.machine_type.toLowerCase()
    );
    if (!matchedMachine) continue;

    const start = new Date(now.getTime() + schedules.length * 60 * 60 * 1000);
    const durationHours = job.priority === "High" ? 1 : job.priority === "Medium" ? 2 : 3;
    const end = new Date(start.getTime() + durationHours * 60 * 60 * 1000);

    schedules.push({
      job_id: job.job_id,
      worker_id: matchedWorker.worker_id,
      machine_id: matchedMachine.machine_id,
      start_time: start.toISOString(),
      end_time: end.toISOString(),
    });

    availableWorkers.delete(matchedWorker.worker_id);
    freeMachines.delete(matchedMachine.machine_id);
  }

  return schedules;
}

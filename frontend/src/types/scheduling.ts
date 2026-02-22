export type WorkerAvailability = "Available" | "Assigned" | "Unavailable";
export type MachineStatus = "FREE" | "BUSY" | "MAINTENANCE";
export type JobStatus = "Pending" | "Running" | "Completed" | "Waiting";
export type JobPriority = "High" | "Medium" | "Low";

export interface Worker {
  worker_id: string;
  name: string;
  skill: string;
  availability: WorkerAvailability;
}

export interface Machine {
  machine_id: string;
  type: string;
  status: MachineStatus;
}

export interface Job {
  job_id: string;
  priority: JobPriority;
  required_skill: string;
  machine_type: string;
  deadline: string;
  status: JobStatus;
}

export interface Schedule {
  job_id: string;
  worker_id: string;
  machine_id: string;
  start_time: string;
  end_time: string;
}

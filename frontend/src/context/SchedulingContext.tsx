import React, { createContext, useContext, useState, useCallback, useRef } from "react";
import { Job, Machine, Schedule, Worker, JobStatus, MachineStatus, WorkerAvailability } from "@/types/scheduling";
import { generateSchedule } from "@/utils/scheduler";

interface SchedulingState {
  workers: Worker[];
  machines: Machine[];
  jobs: Job[];
  schedules: Schedule[];
  isSimulating: boolean;
  addWorker: (w: Omit<Worker, "worker_id">) => void;
  updateWorker: (id: string, w: Partial<Worker>) => void;
  deleteWorker: (id: string) => void;
  addMachine: (m: Omit<Machine, "machine_id">) => void;
  updateMachine: (id: string, m: Partial<Machine>) => void;
  deleteMachine: (id: string) => void;
  addJob: (j: Omit<Job, "job_id">) => void;
  updateJob: (id: string, j: Partial<Job>) => void;
  deleteJob: (id: string) => void;
  runScheduler: () => void;
  startSimulation: () => void;
  stopSimulation: () => void;
}

const SchedulingContext = createContext<SchedulingState | null>(null);

let idCounter = 100;
const nextId = (prefix: string) => `${prefix}-${++idCounter}`;

const INITIAL_WORKERS: Worker[] = [
  { worker_id: "W-001", name: "Rajesh Kumar", skill: "Welding", availability: "Available" },
  { worker_id: "W-002", name: "Priya Sharma", skill: "CNC", availability: "Available" },
  { worker_id: "W-003", name: "Amit Verma", skill: "Assembly", availability: "Available" },
  { worker_id: "W-004", name: "Sunita Devi", skill: "Welding", availability: "Available" },
  { worker_id: "W-005", name: "Vikram Singh", skill: "CNC", availability: "Available" },
];

const INITIAL_MACHINES: Machine[] = [
  { machine_id: "M-001", type: "CNC", status: "FREE" },
  { machine_id: "M-002", type: "Welding", status: "FREE" },
  { machine_id: "M-003", type: "Assembly", status: "FREE" },
  { machine_id: "M-004", type: "CNC", status: "FREE" },
];

const INITIAL_JOBS: Job[] = [
  { job_id: "J-001", priority: "High", required_skill: "CNC", machine_type: "CNC", deadline: "2026-02-18", status: "Pending" },
  { job_id: "J-002", priority: "Medium", required_skill: "Welding", machine_type: "Welding", deadline: "2026-02-19", status: "Pending" },
  { job_id: "J-003", priority: "Low", required_skill: "Assembly", machine_type: "Assembly", deadline: "2026-02-20", status: "Pending" },
  { job_id: "J-004", priority: "High", required_skill: "CNC", machine_type: "CNC", deadline: "2026-02-18", status: "Pending" },
];

export function SchedulingProvider({ children }: { children: React.ReactNode }) {
  const [workers, setWorkers] = useState<Worker[]>(INITIAL_WORKERS);
  const [machines, setMachines] = useState<Machine[]>(INITIAL_MACHINES);
  const [jobs, setJobs] = useState<Job[]>(INITIAL_JOBS);
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const simRef = useRef<number | null>(null);

  const addWorker = useCallback((w: Omit<Worker, "worker_id">) => {
    setWorkers((prev) => [...prev, { ...w, worker_id: nextId("W") }]);
  }, []);
  const updateWorker = useCallback((id: string, data: Partial<Worker>) => {
    setWorkers((prev) => prev.map((w) => (w.worker_id === id ? { ...w, ...data } : w)));
  }, []);
  const deleteWorker = useCallback((id: string) => {
    setWorkers((prev) => prev.filter((w) => w.worker_id !== id));
  }, []);

  const addMachine = useCallback((m: Omit<Machine, "machine_id">) => {
    setMachines((prev) => [...prev, { ...m, machine_id: nextId("M") }]);
  }, []);
  const updateMachine = useCallback((id: string, data: Partial<Machine>) => {
    setMachines((prev) => prev.map((m) => (m.machine_id === id ? { ...m, ...data } : m)));
  }, []);
  const deleteMachine = useCallback((id: string) => {
    setMachines((prev) => prev.filter((m) => m.machine_id !== id));
  }, []);

  const addJob = useCallback((j: Omit<Job, "job_id">) => {
    setJobs((prev) => [...prev, { ...j, job_id: nextId("J") }]);
  }, []);
  const updateJob = useCallback((id: string, data: Partial<Job>) => {
    setJobs((prev) => prev.map((j) => (j.job_id === id ? { ...j, ...data } : j)));
  }, []);
  const deleteJob = useCallback((id: string) => {
    setJobs((prev) => prev.filter((j) => j.job_id !== id));
  }, []);

  const runScheduler = useCallback(() => {
    const newSchedules = generateSchedule(jobs, workers, machines);
    setSchedules(newSchedules);

    // Update statuses based on schedule
    const scheduledJobIds = new Set(newSchedules.map((s) => s.job_id));
    const scheduledWorkerIds = new Set(newSchedules.map((s) => s.worker_id));
    const scheduledMachineIds = new Set(newSchedules.map((s) => s.machine_id));

    setJobs((prev) =>
      prev.map((j) => {
        if (scheduledJobIds.has(j.job_id)) return { ...j, status: "Waiting" as JobStatus };
        return j;
      })
    );
    setWorkers((prev) =>
      prev.map((w) => {
        if (scheduledWorkerIds.has(w.worker_id)) return { ...w, availability: "Assigned" as WorkerAvailability };
        return w;
      })
    );
    setMachines((prev) =>
      prev.map((m) => {
        if (scheduledMachineIds.has(m.machine_id)) return { ...m, status: "BUSY" as MachineStatus };
        return m;
      })
    );
  }, [jobs, workers, machines]);

  const startSimulation = useCallback(() => {
    if (schedules.length === 0) return;
    setIsSimulating(true);
    let step = 0;
    const scheduleCopy = [...schedules];

    // Start first job immediately
    if (scheduleCopy.length > 0) {
      const first = scheduleCopy[0];
      setJobs((prev) => prev.map((j) => (j.job_id === first.job_id ? { ...j, status: "Running" as JobStatus } : j)));
    }

    simRef.current = window.setInterval(() => {
      if (step < scheduleCopy.length) {
        const current = scheduleCopy[step];
        // Complete current job
        setJobs((prev) =>
          prev.map((j) => (j.job_id === current.job_id ? { ...j, status: "Completed" as JobStatus } : j))
        );
        setWorkers((prev) =>
          prev.map((w) => (w.worker_id === current.worker_id ? { ...w, availability: "Available" as WorkerAvailability } : w))
        );
        setMachines((prev) =>
          prev.map((m) => (m.machine_id === current.machine_id ? { ...m, status: "FREE" as MachineStatus } : m))
        );

        step++;

        // Start next job
        if (step < scheduleCopy.length) {
          const next = scheduleCopy[step];
          setJobs((prev) => prev.map((j) => (j.job_id === next.job_id ? { ...j, status: "Running" as JobStatus } : j)));
          setWorkers((prev) =>
            prev.map((w) => (w.worker_id === next.worker_id ? { ...w, availability: "Assigned" as WorkerAvailability } : w))
          );
          setMachines((prev) =>
            prev.map((m) => (m.machine_id === next.machine_id ? { ...m, status: "BUSY" as MachineStatus } : m))
          );
        }
      } else {
        if (simRef.current) clearInterval(simRef.current);
        setIsSimulating(false);
      }
    }, 3000);
  }, [schedules]);

  const stopSimulation = useCallback(() => {
    if (simRef.current) clearInterval(simRef.current);
    setIsSimulating(false);
  }, []);

  return (
    <SchedulingContext.Provider
      value={{
        workers, machines, jobs, schedules, isSimulating,
        addWorker, updateWorker, deleteWorker,
        addMachine, updateMachine, deleteMachine,
        addJob, updateJob, deleteJob,
        runScheduler, startSimulation, stopSimulation,
      }}
    >
      {children}
    </SchedulingContext.Provider>
  );
}

export function useScheduling() {
  const ctx = useContext(SchedulingContext);
  if (!ctx) throw new Error("useScheduling must be used within SchedulingProvider");
  return ctx;
}

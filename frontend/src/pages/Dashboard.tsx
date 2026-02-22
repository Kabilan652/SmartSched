import { useScheduling } from "@/context/SchedulingContext";
import SummaryCard from "@/components/SummaryCard";
import StatusBadge, { jobStatusVariant, machineStatusVariant, workerAvailabilityVariant, priorityVariant } from "@/components/StatusBadge";
import { Briefcase, Cpu, Users, Activity, Play, Square, Zap } from "lucide-react";

export default function Dashboard() {
  const { jobs, machines, workers, schedules, isSimulating, runScheduler, startSimulation, stopSimulation } = useScheduling();

  const activeJobs = jobs.filter((j) => j.status === "Running").length;
  const freeMachines = machines.filter((m) => m.status === "FREE").length;
  const busyMachines = machines.filter((m) => m.status === "BUSY").length;
  const availableWorkers = workers.filter((w) => w.availability === "Available").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Workforce & Machine Allocation Overview</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={runScheduler}
            disabled={isSimulating}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 disabled:opacity-50 transition-colors"
          >
            <Zap className="w-4 h-4" />
            Generate Schedule
          </button>
          {!isSimulating ? (
            <button
              onClick={startSimulation}
              disabled={schedules.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-info text-info-foreground text-sm font-semibold hover:bg-info/90 disabled:opacity-50 transition-colors"
            >
              <Play className="w-4 h-4" />
              Simulate
            </button>
          ) : (
            <button
              onClick={stopSimulation}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-destructive text-destructive-foreground text-sm font-semibold hover:bg-destructive/90 transition-colors"
            >
              <Square className="w-4 h-4" />
              Stop
            </button>
          )}
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryCard title="Total Jobs" value={jobs.length} icon={Briefcase} variant="info" />
        <SummaryCard title="Active Jobs" value={activeJobs} icon={Activity} variant="warning" />
        <SummaryCard title="Free Machines" value={freeMachines} icon={Cpu} variant="success" />
        <SummaryCard title="Busy Machines" value={busyMachines} icon={Cpu} variant="destructive" />
      </div>

      {/* Job table */}
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="px-4 py-3 border-b border-border">
          <h2 className="text-sm font-semibold text-card-foreground">Job Queue</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-4 py-2 text-muted-foreground font-mono text-xs uppercase">Job ID</th>
                <th className="text-left px-4 py-2 text-muted-foreground font-mono text-xs uppercase">Priority</th>
                <th className="text-left px-4 py-2 text-muted-foreground font-mono text-xs uppercase">Skill</th>
                <th className="text-left px-4 py-2 text-muted-foreground font-mono text-xs uppercase">Machine</th>
                <th className="text-left px-4 py-2 text-muted-foreground font-mono text-xs uppercase">Deadline</th>
                <th className="text-left px-4 py-2 text-muted-foreground font-mono text-xs uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job.job_id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-2.5 font-mono text-foreground">{job.job_id}</td>
                  <td className="px-4 py-2.5"><StatusBadge label={job.priority} variant={priorityVariant(job.priority)} /></td>
                  <td className="px-4 py-2.5 text-muted-foreground">{job.required_skill}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{job.machine_type}</td>
                  <td className="px-4 py-2.5 font-mono text-muted-foreground text-xs">{job.deadline}</td>
                  <td className="px-4 py-2.5"><StatusBadge label={job.status} variant={jobStatusVariant(job.status)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Machine & Worker panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Machines */}
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
            <h2 className="text-sm font-semibold text-card-foreground">Machine Status</h2>
          </div>
          <div className="p-4 space-y-2">
            {machines.map((m) => (
              <div key={m.machine_id} className="flex items-center justify-between px-3 py-2 rounded-md bg-muted/50">
                <div>
                  <span className="font-mono text-sm text-foreground">{m.machine_id}</span>
                  <span className="text-muted-foreground text-xs ml-2">({m.type})</span>
                </div>
                <StatusBadge label={m.status} variant={machineStatusVariant(m.status)} />
              </div>
            ))}
          </div>
        </div>

        {/* Workers */}
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
            <h2 className="text-sm font-semibold text-card-foreground">Worker Allocation</h2>
          </div>
          <div className="p-4 space-y-2">
            {workers.map((w) => (
              <div key={w.worker_id} className="flex items-center justify-between px-3 py-2 rounded-md bg-muted/50">
                <div>
                  <span className="text-sm text-foreground">{w.name}</span>
                  <span className="text-muted-foreground text-xs ml-2">• {w.skill}</span>
                </div>
                <StatusBadge label={w.availability} variant={workerAvailabilityVariant(w.availability)} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

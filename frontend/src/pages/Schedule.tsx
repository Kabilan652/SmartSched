import { useScheduling } from "@/context/SchedulingContext";
import { CalendarClock, Zap } from "lucide-react";

export default function SchedulePage() {
  const { schedules, jobs, workers, machines, runScheduler } = useScheduling();

  const getJobPriority = (id: string) => jobs.find((j) => j.job_id === id)?.priority || "—";
  const getWorkerName = (id: string) => workers.find((w) => w.worker_id === id)?.name || id;
  const getMachineType = (id: string) => machines.find((m) => m.machine_id === id)?.type || id;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Schedule</h1>
          <p className="text-sm text-muted-foreground">Generated allocation plan</p>
        </div>
        <button onClick={runScheduler} className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
          <Zap className="w-4 h-4" /> Regenerate
        </button>
      </div>

      {schedules.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-card border border-border rounded-lg">
          <CalendarClock className="w-12 h-12 text-muted-foreground mb-4" />
          <p className="text-muted-foreground text-sm">No schedule generated yet.</p>
          <p className="text-muted-foreground text-xs mt-1">Click "Generate Schedule" to allocate jobs.</p>
        </div>
      ) : (
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left px-4 py-2 text-muted-foreground font-mono text-xs uppercase">Job</th>
                  <th className="text-left px-4 py-2 text-muted-foreground font-mono text-xs uppercase">Priority</th>
                  <th className="text-left px-4 py-2 text-muted-foreground font-mono text-xs uppercase">Worker</th>
                  <th className="text-left px-4 py-2 text-muted-foreground font-mono text-xs uppercase">Machine</th>
                  <th className="text-left px-4 py-2 text-muted-foreground font-mono text-xs uppercase">Start</th>
                  <th className="text-left px-4 py-2 text-muted-foreground font-mono text-xs uppercase">End</th>
                </tr>
              </thead>
              <tbody>
                {schedules.map((s, i) => (
                  <tr key={i} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-2.5 font-mono text-foreground">{s.job_id}</td>
                    <td className="px-4 py-2.5 text-muted-foreground">{getJobPriority(s.job_id)}</td>
                    <td className="px-4 py-2.5 text-foreground">{getWorkerName(s.worker_id)}</td>
                    <td className="px-4 py-2.5 text-muted-foreground">{s.machine_id} ({getMachineType(s.machine_id)})</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">{new Date(s.start_time).toLocaleTimeString()}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">{new Date(s.end_time).toLocaleTimeString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

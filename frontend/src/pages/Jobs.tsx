import { useState } from "react";
import { useScheduling } from "@/context/SchedulingContext";
import StatusBadge, { jobStatusVariant, priorityVariant } from "@/components/StatusBadge";
import { Plus, Trash2 } from "lucide-react";
import type { JobPriority, JobStatus } from "@/types/scheduling";

export default function Jobs() {
  const { jobs, addJob, deleteJob } = useScheduling();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ priority: "Medium" as JobPriority, required_skill: "", machine_type: "", deadline: "", status: "Pending" as JobStatus });

  const handleAdd = () => {
    if (!form.required_skill || !form.machine_type || !form.deadline) return;
    addJob(form);
    setForm({ priority: "Medium", required_skill: "", machine_type: "", deadline: "", status: "Pending" });
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Job Management</h1>
          <p className="text-sm text-muted-foreground">Create and manage job orders</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" /> Add Job
        </button>
      </div>

      {showForm && (
        <div className="bg-card border border-border rounded-lg p-4 space-y-3">
          <h3 className="text-sm font-semibold text-card-foreground">New Job Order</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Priority</label>
              <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as JobPriority })} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground">
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Required Skill</label>
              <input value={form.required_skill} onChange={(e) => setForm({ ...form, required_skill: e.target.value })} placeholder="e.g. CNC" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Machine Type</label>
              <input value={form.machine_type} onChange={(e) => setForm({ ...form, machine_type: e.target.value })} placeholder="e.g. CNC" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Deadline</label>
              <input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground" />
            </div>
          </div>
          <button onClick={handleAdd} className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">Create Job</button>
        </div>
      )}

      <div className="bg-card rounded-lg border border-border overflow-hidden">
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
                <th className="text-left px-4 py-2 text-muted-foreground font-mono text-xs uppercase">Actions</th>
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
                  <td className="px-4 py-2.5">
                    <button onClick={() => deleteJob(job.job_id)} className="text-muted-foreground hover:text-destructive transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

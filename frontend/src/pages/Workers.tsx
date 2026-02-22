import { useState } from "react";
import { useScheduling } from "@/context/SchedulingContext";
import StatusBadge, { workerAvailabilityVariant } from "@/components/StatusBadge";
import { Plus, Trash2 } from "lucide-react";
import type { WorkerAvailability } from "@/types/scheduling";

export default function Workers() {
  const { workers, addWorker, deleteWorker } = useScheduling();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", skill: "", availability: "Available" as WorkerAvailability });

  const handleAdd = () => {
    if (!form.name || !form.skill) return;
    addWorker(form);
    setForm({ name: "", skill: "", availability: "Available" });
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Workers</h1>
          <p className="text-sm text-muted-foreground">Manage workforce and skills</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" /> Add Worker
        </button>
      </div>

      {showForm && (
        <div className="bg-card border border-border rounded-lg p-4 space-y-3">
          <h3 className="text-sm font-semibold text-card-foreground">New Worker</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Name</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Worker name" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Skill</label>
              <input value={form.skill} onChange={(e) => setForm({ ...form, skill: e.target.value })} placeholder="e.g. Welding" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Availability</label>
              <select value={form.availability} onChange={(e) => setForm({ ...form, availability: e.target.value as WorkerAvailability })} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground">
                <option value="Available">Available</option>
                <option value="Unavailable">Unavailable</option>
              </select>
            </div>
          </div>
          <button onClick={handleAdd} className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">Add Worker</button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {workers.map((w) => (
          <div key={w.worker_id} className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-semibold text-card-foreground">{w.name}</p>
                <p className="text-xs font-mono text-muted-foreground">{w.worker_id}</p>
              </div>
              <button onClick={() => deleteWorker(w.worker_id)} className="text-muted-foreground hover:text-destructive transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Skill: <span className="text-foreground font-medium">{w.skill}</span></span>
              <StatusBadge label={w.availability} variant={workerAvailabilityVariant(w.availability)} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useState } from "react";
import { useScheduling } from "@/context/SchedulingContext";
import StatusBadge, { machineStatusVariant } from "@/components/StatusBadge";
import { Plus, Trash2, Cpu } from "lucide-react";
import type { MachineStatus } from "@/types/scheduling";

export default function Machines() {
  const { machines, addMachine, deleteMachine } = useScheduling();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ type: "", status: "FREE" as MachineStatus });

  const handleAdd = () => {
    if (!form.type) return;
    addMachine(form);
    setForm({ type: "", status: "FREE" });
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Machines</h1>
          <p className="text-sm text-muted-foreground">Manage machine inventory and status</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" /> Add Machine
        </button>
      </div>

      {showForm && (
        <div className="bg-card border border-border rounded-lg p-4 space-y-3">
          <h3 className="text-sm font-semibold text-card-foreground">New Machine</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Type</label>
              <input value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} placeholder="e.g. CNC, Welding" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as MachineStatus })} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground">
                <option value="FREE">FREE</option>
                <option value="MAINTENANCE">MAINTENANCE</option>
              </select>
            </div>
          </div>
          <button onClick={handleAdd} className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">Add Machine</button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {machines.map((m) => (
          <div key={m.machine_id} className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-8 h-8 rounded-md bg-muted">
                  <Cpu className="w-4 h-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-mono text-sm font-semibold text-card-foreground">{m.machine_id}</p>
                  <p className="text-xs text-muted-foreground">{m.type}</p>
                </div>
              </div>
              <button onClick={() => deleteMachine(m.machine_id)} className="text-muted-foreground hover:text-destructive transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <StatusBadge label={m.status} variant={machineStatusVariant(m.status)} />
          </div>
        ))}
      </div>
    </div>
  );
}

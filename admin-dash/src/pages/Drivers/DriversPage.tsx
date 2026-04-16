import PageLayout from "@/components/PageLayout";
import StatCard from "@/components/StatCard";
import StatusBadge from "@/components/StatusBadge";
import { Users, UserCheck, UserX, Shield, Search, Plus, MapPin, Save } from "lucide-react";
import { useState } from "react";

const drivers = [
  { id: "DR_1001", name: "John Smith", phone: "555-0101", bus: "BUS_12", duty: "On Duty", availability: "Available" },
  { id: "DR_1002", name: "John Smith", phone: "555-0101", bus: "BUS_—", duty: "On Duty", availability: "Busy" },
  { id: "DR_1003", name: "Marx Smith", phone: "555-0101", bus: "BUS_12", duty: "Eig Duty", availability: "Available" },
  { id: "DR_1005", name: "John Smith", phone: "555-0101", bus: "Unassigned", duty: "On Duty", availability: "Available" },
  { id: "DR_1006", name: "John Smith", phone: "555-0101", bus: "BUS_12", duty: "Eig Duty", availability: "Busy" },
  { id: "DR_1007", name: "Jane Cooper", phone: "555-0101", bus: "BUS_—", duty: "Off Duty", availability: "Offline" },
  { id: "DR_1009", name: "John Smith", phone: "555-0101", bus: "", duty: "Offline", availability: "" },
  { id: "DR_1010", name: "Jane Cooper", phone: "555-0101", bus: "BUS_12", duty: "Off Duty", availability: "Offline" },
];

const dutyVariant = (s: string) => s === "On Duty" ? "success" : s === "Off Duty" ? "neutral" : s === "Offline" ? "danger" : "warning";
const availVariant = (s: string) => s === "Available" ? "success" : s === "Busy" ? "warning" : s === "Offline" ? "neutral" : "neutral";

const DriversPage = () => {
  const [selected, setSelected] = useState(drivers[0]);

  return (
    <PageLayout>
      <div className="flex items-center justify-between shrink-0">
        <h1 className="text-xl font-bold text-foreground">Driver Overview</h1>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
        <StatCard title="Total Drivers" value={25} icon={Users} />
        <StatCard title="Active Drivers" value={18} icon={UserCheck} />
        <StatCard title="Unassigned Drivers" value={5} icon={UserX} />
        <StatCard title="Drivers On Duty" value={14} icon={Shield} />
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden">
        {/* Table - Main Panel */}
        <div className="lg:col-span-2 flex flex-col overflow-hidden">
          <div className="flex flex-wrap gap-3 items-center shrink-0 mb-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input className="w-full bg-card border border-border rounded-lg pl-10 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring" placeholder="Search by Driver Name or ID" />
            </div>
            <select className="bg-card border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring">
              <option>On Duty</option>
              <option>Off Duty</option>
              <option>All</option>
            </select>
            <select className="bg-card border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring">
              <option>Assigned Bus</option>
              <option>BUS_12</option>
              <option>BUS_05</option>
            </select>
            <button className="flex items-center gap-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium">
              <Plus className="h-4 w-4" /> Add Driver
            </button>
          </div>

          <div className="flex-1 bg-card border border-border rounded-lg overflow-hidden flex flex-col">
            <div className="flex-1 overflow-y-auto">
              <table className="w-full text-sm">
                <thead className="sticky top-0 bg-card z-10 border-b border-border">
                  <tr className="text-muted-foreground">
                    <th className="text-left p-3 font-medium">Driver ID</th>
                    <th className="text-left p-3 font-medium">Name</th>
                    <th className="text-left p-3 font-medium">Phone</th>
                    <th className="text-left p-3 font-medium">Assigned Bus</th>
                    <th className="text-left p-3 font-medium">Duty Status</th>
                    <th className="text-left p-3 font-medium">Availability</th>
                    <th className="text-left p-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {drivers.map((d, i) => (
                    <tr key={i} className={`border-b border-border last:border-0 cursor-pointer ${selected.id === d.id ? "bg-accent/40" : "hover:bg-accent/20"}`} onClick={() => setSelected(d)}>
                      <td className="p-3 text-foreground">{d.id}</td>
                      <td className="p-3 text-foreground">{d.name}</td>
                      <td className="p-3 text-foreground">{d.phone}</td>
                      <td className="p-3 text-foreground">{d.bus || "—"}</td>
                      <td className="p-3"><StatusBadge label={d.duty} variant={dutyVariant(d.duty)} /></td>
                      <td className="p-3">{d.availability ? <StatusBadge label={d.availability} variant={availVariant(d.availability)} /> : "—"}</td>
                      <td className="p-3 text-muted-foreground">View Edit</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Details Panel - Right Panel */}
        <div className="flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            <div className="bg-card border border-border rounded-lg p-4">
              <h2 className="font-semibold text-foreground mb-3">Driver Info</h2>
              <div className="space-y-2 text-sm">
                <div><span className="text-muted-foreground">Name</span><p className="text-foreground font-medium text-lg">{selected.name}</p></div>
                <div><span className="text-muted-foreground">Phone</span><p className="text-foreground">{selected.phone}</p></div>
              </div>
              <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg flex items-start gap-2">
                <span className="text-warning text-lg">⚠</span>
                <p className="text-sm text-foreground">Alert: Driver is inactive during duty hours</p>
              </div>
              <div className="mt-4">
                <p className="text-sm text-muted-foreground mb-1">Live Status</p>
                <StatusBadge label={selected.duty} variant={dutyVariant(selected.duty)} />
              </div>
              <div className="mt-4 bg-secondary rounded-lg h-24 flex items-center justify-center">
                <MapPin className="h-6 w-6 text-muted-foreground opacity-40" />
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <h2 className="font-semibold text-foreground mb-3">Controls</h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-muted-foreground">Assign / Change Bus</label>
                  <select className="w-full mt-1 bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring">
                    <option>BUS_12</option>
                    <option>BUS_05</option>
                    <option>BUS_08</option>
                  </select>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">Toggle Duty Status</span>
                  <span className="text-sm text-muted-foreground">On Duty</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">Mark Availability</span>
                  <div className="h-5 w-9 bg-primary rounded-full relative">
                    <div className="h-4 w-4 bg-primary-foreground rounded-full absolute right-0.5 top-0.5" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 p-4 shrink-0 border-t border-border">
            <button className="w-full px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium flex items-center justify-center gap-1">
              <Save className="h-4 w-4" /> Save Changes
            </button>
            <button className="w-full px-4 py-2 bg-secondary text-foreground rounded-lg text-sm font-medium border border-border">Remove Assignment</button>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default DriversPage;

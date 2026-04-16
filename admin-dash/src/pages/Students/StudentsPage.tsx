import PageLayout from "@/components/PageLayout";
import StatusBadge from "@/components/StatusBadge";
import { Search, Plus, Edit, Trash2, AlertTriangle } from "lucide-react";

const students = [
  { id: "1234567", name: "Alan Smith", bus: "BUS_12", stop: "Science Hall", status: "Active" },
  { id: "1234567", name: "Alan Smith", bus: "BUS_12", stop: "Bus_12", status: "Blocked" },
  { id: "1234568", name: "Jane Cooper", bus: "BUS_12", stop: "Science Hall", status: "Active" },
  { id: "1234567", name: "Alan Smith", bus: "BUS_12", stop: "Bus_12", status: "Blocked", alert: true },
  { id: "1234567", name: "Alan Smith", bus: "BUS_12", stop: "Science Hall", status: "Blocked" },
  { id: "1234568", name: "Jane Cooper", bus: "BUS_05", stop: "BUS_12", status: "Active" },
  { id: "1234568", name: "Jane Cooper", bus: "BUS_05", stop: "Rams Stop", status: "Active" },
  { id: "1234569", name: "Jane Cooper", bus: "BUS_08", stop: "Unassigned", status: "Active" },
];

const StudentsPage = () => (
  <PageLayout>
    <h1 className="text-xl font-bold text-foreground shrink-0">Student Management</h1>
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden">
      {/* Table - Left/Main Panel */}
      <div className="lg:col-span-2 flex flex-col overflow-hidden">
        <div className="flex flex-wrap gap-3 items-center shrink-0 mb-4">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input className="w-full bg-card border border-border rounded-lg pl-10 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring" placeholder="Search by Student ID or Name" />
          </div>
          <select className="bg-card border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring">
            <option>BUS_12</option>
            <option>BUS_05</option>
            <option>BUS_08</option>
          </select>
          <select className="bg-card border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring">
            <option>Status Filter</option>
            <option>Active</option>
            <option>Blocked</option>
          </select>
          <button className="flex items-center gap-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium">
            <Plus className="h-4 w-4" /> Add Student
          </button>
        </div>
        <div className="flex-1 bg-card border border-border rounded-lg overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-card z-10 border-b border-border">
                <tr className="text-muted-foreground">
                  <th className="text-left p-3 font-medium">Student ID</th>
                  <th className="text-left p-3 font-medium">Name</th>
                  <th className="text-left p-3 font-medium">Assigned Bus</th>
                  <th className="text-left p-3 font-medium">Boarding Stop</th>
                  <th className="text-left p-3 font-medium">Status</th>
                  <th className="text-left p-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s, i) => (
                  <tr key={i} className="border-b border-border last:border-0 hover:bg-accent/30">
                    <td className="p-3 text-foreground">{s.id}</td>
                    <td className="p-3 text-foreground">{s.name}</td>
                    <td className="p-3 text-foreground">{s.bus}</td>
                    <td className="p-3 text-foreground">{s.stop}</td>
                    <td className="p-3 flex items-center gap-1">
                      <StatusBadge label={s.status} variant={s.status === "Active" ? "success" : "danger"} />
                      {s.alert && <AlertTriangle className="h-4 w-4 text-warning" />}
                    </td>
                    <td className="p-3">
                      <div className="flex gap-1">
                        <button className="p-1 text-muted-foreground hover:text-foreground"><Edit className="h-4 w-4" /></button>
                        <button className="p-1 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add/Edit Panel - Right Panel */}
      <div className="bg-card border border-border rounded-lg overflow-hidden flex flex-col">
        <div className="p-4 shrink-0 border-b border-border">
          <h2 className="font-semibold text-foreground">Add / Edit Student Details</h2>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <div>
            <label className="text-sm text-muted-foreground">Student ID</label>
            <input className="w-full mt-1 bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring" placeholder="Student ID" />
          </div>
          <div>
            <label className="text-sm text-muted-foreground">Name</label>
            <input className="w-full mt-1 bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring" placeholder="Name" />
          </div>
          <div>
            <label className="text-sm text-muted-foreground">Bus Assignment</label>
            <select className="w-full mt-1 bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring">
              <option>BUS_12</option>
              <option>BUS_05</option>
              <option>BUS_08</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-muted-foreground">Boarding Stop</label>
            <select className="w-full mt-1 bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring">
              <option>Campus Hall</option>
              <option>Science Hall</option>
              <option>Library</option>
              <option>Rams Stop</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-muted-foreground">Status</label>
            <div className="flex gap-4 mt-2">
              <label className="flex items-center gap-2 text-sm text-foreground">
                <input type="radio" name="status" defaultChecked className="accent-primary" /> Active
              </label>
              <label className="flex items-center gap-2 text-sm text-foreground">
                <input type="radio" name="status" className="accent-destructive" /> Blocked
              </label>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 p-4 shrink-0 border-t border-border">
          <button className="w-full px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium">Save Student</button>
          <button className="w-full px-4 py-2 bg-secondary text-foreground rounded-lg text-sm font-medium">Cancel</button>
        </div>
      </div>
    </div>
  </PageLayout>
);

export default StudentsPage;

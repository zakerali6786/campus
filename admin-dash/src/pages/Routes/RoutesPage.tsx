import PageLayout from "@/components/PageLayout";
import StatusBadge from "@/components/StatusBadge";
import { Plus, Trash2, Edit, MapPin, Save, RotateCcw } from "lucide-react";

const busList = [
  { id: "BUS_12", route: "Route A", driver: "John Doe", status: "Active" },
  { id: "BUS_05", route: "Route B", driver: "Jane Cooper", status: "Maintenance" },
  { id: "BUS_08", route: "Unassigned", driver: "None", status: "Inactive" },
  { id: "BUS_03", route: "Route A", driver: "John Doe", status: "Active" },
  { id: "BUS_10", route: "Route B", driver: "Jane Cooper", status: "Maintenance" },
  { id: "BUS_07", route: "Unassigned", driver: "None", status: "Inactive" },
  { id: "BUS_15", route: "Route B", driver: "John Doe", status: "Active" },
];

const stops = [
  { name: "Science Hall", coords: "Latitude / Longitude (optional)" },
  { name: "Library", coords: "Latitude / Longitude (optional)" },
  { name: "Tech Hub", coords: "Latitude / Longitude (optional)" },
  { name: "Rams Stop", coords: "Latitude / Longitude (optional)" },
  { name: "Sensate", coords: "Latitude / Longitude (optional)" },
];

const statusVariant = (s: string) => s === "Active" ? "success" : s === "Maintenance" ? "warning" : "neutral";

const RoutesPage = () => (
  <PageLayout>
    <h1 className="text-xl font-bold text-foreground shrink-0">Routes & Bus Management</h1>
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 overflow-hidden">
      {/* Bus List - Left Panel */}
      <div className="bg-card border border-border rounded-lg flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-4 shrink-0 border-b border-border">
          <h2 className="font-semibold text-foreground">Bus List</h2>
          <button className="flex items-center gap-1 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium">
            <Plus className="h-4 w-4" /> Add Bus
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-card z-10 border-b border-border">
              <tr className="text-muted-foreground">
                <th className="text-left p-3 font-medium">Bus ID</th>
                <th className="text-left p-3 font-medium">Route</th>
                <th className="text-left p-3 font-medium">Driver</th>
                <th className="text-left p-3 font-medium">Status</th>
                <th className="text-left p-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {busList.map((b, i) => (
                <tr key={i} className="border-b border-border last:border-0">
                  <td className="p-3 text-foreground">{b.id}</td>
                  <td className="p-3 text-foreground">{b.route}</td>
                  <td className="p-3 text-foreground">{b.driver}</td>
                  <td className="p-3"><StatusBadge label={b.status} variant={statusVariant(b.status)} /></td>
                  <td className="p-3 flex gap-1">
                    <button className="p-1 text-muted-foreground hover:text-foreground"><Edit className="h-4 w-4" /></button>
                    <button className="p-1 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Route Config - Right Panel */}
      <div className="flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          <div className="bg-card border border-border rounded-lg p-4">
            <h2 className="font-semibold text-foreground mb-4">Route Configuration</h2>
            <div className="space-y-2">
              {stops.map((stop, i) => (
                <div key={i} className="flex items-center gap-3 p-2 bg-secondary rounded-lg">
                  <MapPin className="h-4 w-4 text-primary shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{stop.name}</p>
                    <p className="text-xs text-muted-foreground">{stop.coords}</p>
                  </div>
                  <button className="text-muted-foreground hover:text-foreground">⋮</button>
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-4">
              <button className="flex items-center gap-1 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium">
                <Plus className="h-4 w-4" /> Add Stop
              </button>
              <button className="flex items-center gap-1 px-3 py-1.5 bg-secondary text-foreground rounded-lg text-sm font-medium">
                <Trash2 className="h-4 w-4" /> Remove Stop
              </button>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-4">
            <label className="text-sm text-muted-foreground">Assign Driver to Bus</label>
            <select className="w-full mt-1 bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring">
              <option>John Doe</option>
              <option>Jane Cooper</option>
              <option>Robert Fox</option>
            </select>
          </div>

          <div className="bg-card border border-border rounded-lg p-4">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Route Map</h3>
            <div className="bg-secondary rounded-lg h-32 flex items-center justify-center">
              <MapPin className="h-8 w-8 text-muted-foreground opacity-40" />
            </div>
            <div className="flex gap-2 mt-4">
              <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium">
                <Save className="h-4 w-4" /> Save Route
              </button>
              <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-secondary text-foreground rounded-lg text-sm font-medium">
                <RotateCcw className="h-4 w-4" /> Reset Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </PageLayout>
);

export default RoutesPage;

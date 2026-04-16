import PageLayout from "@/components/PageLayout";
import StatusBadge from "@/components/StatusBadge";
import { Search, MapPin, AlertTriangle, Info } from "lucide-react";

const buses = [
  { id: "BUS_12", driver: "Robert Fox", eta: "3 mins", occupancy: 32, capacity: 50, status: "On Time" as const },
  { id: "BUS_05", driver: "Jane Cooper", eta: "5 mins", occupancy: 41, capacity: 50, status: "Delayed" as const },
  { id: "BUS_08", driver: "John Doe", eta: "8 mins", occupancy: 50, capacity: 50, status: "Full" as const },
  { id: "BUS_03", driver: "Alan Smith", eta: "2 mins", occupancy: 18, capacity: 50, status: "On Time" as const },
];

const notifications = [
  { icon: MapPin, text: "BUS_12 reached Stop A", time: "3 mins", color: "text-success" },
  { icon: Info, text: "Student 2305251 boarded BUS_5", time: "5 mins", color: "text-primary" },
  { icon: AlertTriangle, text: "Delay detected on BUS_8", time: "7 mins", color: "text-warning" },
  { icon: AlertTriangle, text: "Error: Bus 4 & offline", time: "10 mins", color: "text-destructive" },
];

const statusVariant = (s: string) => s === "On Time" ? "success" : s === "Delayed" ? "warning" : "danger";

const HomePage = () => (
  <PageLayout>
    {/* Notifications */}
    <div className="bg-card border border-border rounded-lg p-3 flex items-center gap-6 overflow-x-auto text-sm shrink-0">
      {notifications.map((n, i) => (
        <div key={i} className="flex items-center gap-2 shrink-0">
          <n.icon className={`h-4 w-4 ${n.color}`} />
          <span className="text-muted-foreground">{n.text}</span>
          <span className="text-muted-foreground/60">{n.time}</span>
        </div>
      ))}
      <button className="ml-auto text-primary text-sm shrink-0 hover:underline">View All Notifications</button>
    </div>

    <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden">
      {/* Bus List - Left Panel */}
      <div className="lg:col-span-1 flex flex-col overflow-hidden">
        <div className="relative shrink-0 mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input className="w-full bg-card border border-border rounded-lg pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring" placeholder="Search by bus ID" />
        </div>
        <div className="flex gap-2 shrink-0 mb-3">
          <button className="px-3 py-1.5 bg-primary text-primary-foreground rounded-md text-xs font-medium">ALL BUSES</button>
          <button className="px-3 py-1.5 bg-secondary text-secondary-foreground rounded-md text-xs font-medium">STATUS</button>
          <button className="px-3 py-1.5 bg-secondary text-secondary-foreground rounded-md text-xs font-medium">CAPACITY</button>
        </div>
        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
          {buses.map((bus) => {
            const pct = (bus.occupancy / bus.capacity) * 100;
            const barColor = bus.status === "Full" ? "bg-destructive" : bus.status === "Delayed" ? "bg-warning" : "bg-success";
            return (
              <div key={bus.id} className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-foreground">{bus.id}</span>
                    <span className={`h-2 w-2 rounded-full ${bus.status === "On Time" ? "bg-success" : bus.status === "Delayed" ? "bg-warning" : "bg-destructive"}`} />
                  </div>
                  <StatusBadge label={bus.status} variant={statusVariant(bus.status)} />
                </div>
                <p className="text-sm text-muted-foreground">Driver: {bus.driver}</p>
                <p className="text-sm text-muted-foreground">ETA: {bus.eta} to next stop</p>
                <div className="mt-3 flex items-center gap-3">
                  <span className="text-sm font-semibold text-foreground">{bus.occupancy}/{bus.capacity}</span>
                  <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${barColor}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Map Placeholder - Right Panel */}
      <div className="lg:col-span-2 bg-card border border-border rounded-lg p-6 flex flex-col overflow-hidden">
        <div className="flex-1 bg-secondary/50 rounded-lg flex items-center justify-center overflow-hidden">
          <div className="text-center text-muted-foreground">
            <MapPin className="h-12 w-12 mx-auto mb-3 opacity-40" />
            <p className="text-lg font-medium">Live Map View</p>
            <p className="text-sm">Campus route map with real-time bus positions</p>
          </div>
        </div>
        <div className="mt-4 bg-secondary rounded-lg p-4 shrink-0">
          <p className="font-bold text-foreground">BUS_12</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2 text-sm">
            <div><span className="text-muted-foreground">Driver:</span> <span className="text-foreground">Robert Fox</span></div>
            <div><span className="text-muted-foreground">Status:</span> <span className="text-success">Moving</span></div>
            <div><span className="text-muted-foreground">Speed:</span> <span className="text-foreground">35 km/h</span></div>
            <div><span className="text-muted-foreground">Next Stop:</span> <span className="text-foreground">Science Hall</span></div>
          </div>
        </div>
      </div>
    </div>
  </PageLayout>
);

export default HomePage;

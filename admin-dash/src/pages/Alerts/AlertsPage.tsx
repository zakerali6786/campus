import PageLayout from "@/components/PageLayout";
import StatusBadge from "@/components/StatusBadge";
import { Search, AlertTriangle, Shield, Bell, MapPin, Phone, CheckCircle } from "lucide-react";
import { useState } from "react";

const alerts = [
  { id: 1, type: "emergency", title: "Emergency button pressed on BUS_12", time: "12 Mar 3:33 AM", busId: "BUS_12", studentId: "2305301", priority: "High", description: "This emergency button pressed on BUS_12 alert required immediate attention. Driver and campus security have been notified." },
  { id: 2, type: "complaint", title: "Complaint from Student 2305301", time: "12 Mar 3:29 AM", busId: "BUS_12", studentId: "2305301", priority: "Medium", description: "Student reported uncomfortable ride conditions and delayed arrival at campus stop." },
  { id: 3, type: "complaint", title: "Complaint from Student 2305302", time: "12 Mar 3:37 AM", busId: "BUS_05", studentId: "2305302", priority: "Medium", description: "Student reported driver was not following designated route." },
  { id: 4, type: "system", title: "System Alert for BUS_08", time: "12 Mar 1:13 AM", busId: "BUS_08", studentId: "2305308", priority: "Low", description: "ESP32 module on BUS_08 went offline momentarily. Auto-reconnected after 45 seconds." },
];

const typeIcon = (t: string) => t === "emergency" ? Shield : t === "complaint" ? AlertTriangle : Bell;
const priorityVariant = (p: string) => p === "High" ? "danger" : p === "Medium" ? "warning" : "info";

const AlertsPage = () => {
  const [selected, setSelected] = useState(alerts[0]);

  return (
    <PageLayout>
      <h1 className="text-xl font-bold text-foreground shrink-0">Alerts / Emergency / Complaints</h1>

      {/* Filters */}
      <div className="bg-card border border-border rounded-lg p-4 flex flex-wrap gap-4 items-center shrink-0">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input className="w-full bg-secondary border border-border rounded-lg pl-10 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring" placeholder="Search alerts or student ID" />
        </div>
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium flex items-center gap-1">Find <Search className="h-3 w-3" /></button>
        <div className="flex gap-2 text-xs">
          <span className="text-muted-foreground">Type</span>
          {["Emergency", "Complaint", "System Alert"].map(t => (
            <button key={t} className="px-2 py-1 bg-secondary rounded text-foreground hover:bg-accent">{t}</button>
          ))}
        </div>
        <div className="flex gap-2 text-xs">
          <span className="text-muted-foreground">Status</span>
          <button className="px-2 py-1 bg-secondary rounded text-foreground">Open</button>
          <button className="px-2 py-1 bg-secondary rounded text-foreground">Resolved</button>
        </div>
        <div className="flex gap-2 text-xs">
          <span className="text-muted-foreground">Priority</span>
          {["High", "Medium", "Low"].map(p => (
            <button key={p} className="px-2 py-1 bg-secondary rounded text-foreground">{p}</button>
          ))}
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 overflow-hidden">
        {/* Alert List - Left Panel */}
        <div className="flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto space-y-3 pr-2">
            {alerts.map((alert) => {
              const Icon = typeIcon(alert.type);
              return (
                <button key={alert.id} onClick={() => setSelected(alert)} className={`w-full text-left bg-card border rounded-lg p-4 transition-colors ${selected.id === alert.id ? "border-primary" : "border-border hover:border-muted-foreground/30"}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <Icon className={`h-5 w-5 mt-0.5 ${alert.type === "emergency" ? "text-destructive" : alert.type === "complaint" ? "text-warning" : "text-success"}`} />
                      <div>
                        <p className="text-xs text-muted-foreground">{alert.type}</p>
                        <p className="font-medium text-foreground">{alert.title}</p>
                        <p className="text-xs text-muted-foreground mt-1">{alert.time} · Bus ID: {alert.busId} · Student ID: {alert.studentId}</p>
                      </div>
                    </div>
                    <StatusBadge label={alert.priority} variant={priorityVariant(alert.priority)} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detail Panel - Right Panel */}
        <div className="bg-card border border-border rounded-lg p-6 overflow-y-auto flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Alert type</span>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <AlertTriangle className="h-5 w-5 text-warning" />
            <h2 className="text-lg font-bold text-foreground">{selected.title}</h2>
          </div>
          <div className="mt-4">
            <p className="text-sm text-muted-foreground mb-1">Full description</p>
            <p className="text-sm text-foreground">{selected.description}</p>
          </div>
          <div className="mt-4 bg-secondary rounded-lg p-4 min-h-[120px] flex items-center justify-center">
            <div className="text-center text-muted-foreground text-sm">
              <MapPin className="h-8 w-8 mx-auto mb-2 opacity-40" />
              Campus map placeholder
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Bus</p>
              <p className="text-foreground font-medium">{selected.busId}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Student</p>
              <p className="text-foreground font-medium">{selected.studentId}</p>
            </div>
          </div>
          <div className="mt-6 flex gap-3 pt-4 border-t border-border">
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-success text-success-foreground rounded-lg text-sm font-medium">
              <CheckCircle className="h-4 w-4" /> Mark as Resolved
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium">
              <Phone className="h-4 w-4" /> Contact
            </button>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default AlertsPage;

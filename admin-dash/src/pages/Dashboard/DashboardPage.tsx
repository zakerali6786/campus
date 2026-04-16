import PageLayout from "@/components/PageLayout";
import StatCard from "@/components/StatCard";
import StatusBadge from "@/components/StatusBadge";
import { Bus, Users, Gauge, AlertTriangle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from "recharts";

const usageData = [
  { day: "Sun", value: 5 }, { day: "Mon", value: 18 }, { day: "Tue", value: 15 },
  { day: "Wed", value: 20 }, { day: "Thu", value: 12 }, { day: "Fri", value: 8 }, { day: "Sat", value: 3 },
];

const peakData = [
  { time: "Morning", value: 85 }, { time: "Afternoon", value: 60 }, { time: "Evening", value: 40 },
];

const stopsData = [
  { name: "Science Hall", value: 30 }, { name: "Library", value: 25 },
  { name: "Tech Hub", value: 20 }, { name: "Rams Stop", value: 15 }, { name: "Sensate", value: 10 },
];

const COLORS = ["hsl(213,94%,55%)", "hsl(142,76%,36%)", "hsl(45,93%,47%)", "hsl(0,84%,60%)", "hsl(215,20%,65%)"];

const healthData = [
  { id: "BUS_12", esp32: "Online", gps: "Strong", battery: 88, network: "Good", occupancy: "34/50" },
  { id: "BUS_05", esp32: "Online", gps: "Weak", battery: 62, network: "Good", occupancy: "41/50" },
  { id: "BUS_08", esp32: "Offline", gps: "Strong", battery: 94, network: "Good", occupancy: "0/0" },
];

const recentActivity = [
  { text: "Student boarded (2305251) - BUS_12", time: "1m ago" },
  { text: "Bus reached stop (BUS_05 at Library)", time: "3m ago" },
  { text: "Alert triggered (BUS_08 Offline)", time: "5m ago" },
];

const DashboardPage = () => (
  <PageLayout>
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto space-y-6 pr-2">
        <h1 className="text-xl font-bold text-foreground">Dashboard / Analytics / System Health</h1>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Active Buses" value={12} icon={Bus} />
          <StatCard title="Students Boarded Today" value={645} icon={Users} />
          <StatCard title="Avg Bus Occupancy" value="72%" icon={Gauge} />
          <StatCard title="Active Alerts" value={3} icon={AlertTriangle} />
        </div>

        <h2 className="text-lg font-semibold text-foreground">1. Analytics Section</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-card border border-border rounded-lg p-4">
            <h3 className="text-sm font-medium text-muted-foreground mb-4">Bus Usage Over Time (Daily)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(217,33%,25%)" />
                <XAxis dataKey="day" tick={{ fill: "hsl(215,20%,65%)", fontSize: 12 }} />
                <YAxis tick={{ fill: "hsl(215,20%,65%)", fontSize: 12 }} />
                <Tooltip contentStyle={{ background: "hsl(217,33%,17%)", border: "1px solid hsl(217,33%,25%)", borderRadius: 8, color: "hsl(210,40%,98%)" }} />
                <Area type="monotone" dataKey="value" stroke="hsl(213,94%,55%)" fill="hsl(213,94%,55%)" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <h3 className="text-sm font-medium text-muted-foreground mb-4">Peak Occupancy by Time</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={peakData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(217,33%,25%)" />
                <XAxis dataKey="time" tick={{ fill: "hsl(215,20%,65%)", fontSize: 12 }} />
                <YAxis tick={{ fill: "hsl(215,20%,65%)", fontSize: 12 }} />
                <Tooltip contentStyle={{ background: "hsl(217,33%,17%)", border: "1px solid hsl(217,33%,25%)", borderRadius: 8, color: "hsl(210,40%,98%)" }} />
                <Bar dataKey="value" fill="hsl(213,94%,55%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <h3 className="text-sm font-medium text-muted-foreground mb-4">Most Used Bus Stops</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={stopsData} cx="50%" cy="50%" outerRadius={70} dataKey="value" label={({ name }) => name}>
                  {stopsData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "hsl(217,33%,17%)", border: "1px solid hsl(217,33%,25%)", borderRadius: 8, color: "hsl(210,40%,98%)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold text-foreground mb-4">2. Bus Health Section</h2>
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-muted-foreground">
                    <th className="text-left p-3 font-medium">Bus ID</th>
                    <th className="text-left p-3 font-medium">ESP32 Status</th>
                    <th className="text-left p-3 font-medium">GPS Signal</th>
                    <th className="text-left p-3 font-medium">Battery (%)</th>
                    <th className="text-left p-3 font-medium">Network</th>
                    <th className="text-left p-3 font-medium">Occupancy</th>
                  </tr>
                </thead>
                <tbody>
                  {healthData.map((b) => (
                    <tr key={b.id} className="border-b border-border last:border-0">
                      <td className="p-3 text-foreground font-medium">{b.id}</td>
                      <td className="p-3"><StatusBadge label={b.esp32} variant={b.esp32 === "Online" ? "success" : "danger"} /></td>
                      <td className="p-3 text-foreground">{b.gps}</td>
                      <td className="p-3 text-foreground">{b.battery}%</td>
                      <td className="p-3 text-foreground">{b.network}</td>
                      <td className="p-3 text-foreground">{b.occupancy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4">3. Recent Activity</h2>
            <div className="bg-card border border-border rounded-lg p-4 space-y-3">
              {recentActivity.map((a, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary mt-1.5 shrink-0" />
                  <div>
                    <p className="text-sm text-foreground">{a.text}</p>
                    <p className="text-xs text-muted-foreground">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </PageLayout>
);

export default DashboardPage;

import { Bell, Bus } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Logs", path: "/logs" },
  { label: "Alerts", path: "/alerts" },
  { label: "Dashboard", path: "/dashboard" },
  { label: "Routes", path: "/routes" },
  { label: "Students", path: "/students" },
  { label: "Drivers", path: "/drivers" },
];

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="flex items-center justify-between px-6 py-3 border-b border-border bg-card">
      <div className="flex items-center gap-8">
        <Link to="/" className="flex items-center gap-2">
          <Bus className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold text-foreground">CampusRide Control</span>
        </Link>
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                location.pathname === item.path
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative text-muted-foreground hover:text-foreground">
          <Bell className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-[10px] flex items-center justify-center text-destructive-foreground">3</span>
        </button>
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center text-sm font-medium text-foreground">JC</div>
          <span className="text-sm text-foreground hidden sm:block">Jane Cooper</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

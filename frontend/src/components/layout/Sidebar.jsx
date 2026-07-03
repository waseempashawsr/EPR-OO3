import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Users, PlusCircle, Layers, Package, Ruler,
  Sparkles, Factory, CalendarDays, BarChart3, Settings2, Scissors,
} from "lucide-react";
import { motion } from "framer-motion";

const NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, testId: "nav-dashboard" },
  { to: "/customers", label: "Customers", icon: Users, testId: "nav-customers" },
  { to: "/orders/new", label: "New Order", icon: PlusCircle, testId: "nav-new-order", featured: true },
  { to: "/fabrics", label: "Fabric Inventory", icon: Layers, testId: "nav-fabrics" },
  { to: "/accessories", label: "Accessories", icon: Package, testId: "nav-accessories" },
  { to: "/measurements", label: "Measurements", icon: Ruler, testId: "nav-measurements" },
  { to: "/style-configurator", label: "Style Configurator", icon: Sparkles, testId: "nav-style" },
  { to: "/production", label: "Production", icon: Factory, testId: "nav-production" },
  { to: "/calendar", label: "Calendar", icon: CalendarDays, testId: "nav-calendar" },
  { to: "/reports", label: "Reports", icon: BarChart3, testId: "nav-reports" },
  { to: "/settings", label: "Settings", icon: Settings2, testId: "nav-settings" },
];

export default function Sidebar() {
  return (
    <aside
      className="hidden lg:flex flex-col w-[268px] shrink-0 h-screen sticky top-0 text-white"
      style={{ background: "var(--tf-sidebar)", borderRight: "1px solid var(--tf-sidebar-border)" }}
      data-testid="app-sidebar"
    >
      {/* Brand */}
      <div className="px-6 pt-8 pb-6 border-b" style={{ borderColor: "var(--tf-sidebar-border)" }}>
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ background: "var(--tf-gold)" }}
          >
            <Scissors className="w-5 h-5 text-black" strokeWidth={2.2} />
          </div>
          <div>
            <div className="font-display text-lg leading-tight">TailorFlow</div>
            <div className="text-[10px] uppercase tracking-[0.24em] text-neutral-400">
              Bespoke ERP
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 tf-scroll-hide">
        <div className="px-4 pt-2 pb-3 text-[10px] uppercase tracking-[0.2em] text-neutral-500">
          Workspace
        </div>
        {NAV.map((n) => (
          <NavLink
            key={n.to}
            to={n.to}
            end={n.to === "/"}
            data-testid={n.testId}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 mx-3 my-1 px-3 py-2.5 rounded-md text-sm transition-all ${
                isActive
                  ? "text-white bg-white/5"
                  : "text-neutral-400 hover:text-white hover:bg-white/[0.04]"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="side-active"
                    className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r"
                    style={{ background: "var(--tf-gold)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <n.icon className="w-[18px] h-[18px]" strokeWidth={1.75} />
                <span className="font-medium">{n.label}</span>
                {n.featured && (
                  <span
                    className="ml-auto text-[9px] uppercase tracking-widest px-1.5 py-0.5 rounded"
                    style={{ background: "var(--tf-gold-soft)", color: "var(--tf-gold)" }}
                  >
                    Hot
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-6 py-5 border-t" style={{ borderColor: "var(--tf-sidebar-border)" }}>
        <div className="flex items-center gap-3">
          <img
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&q=70"
            className="w-9 h-9 rounded-full object-cover"
            alt="user"
          />
          <div className="text-xs">
            <div className="text-white font-medium">Rohan Malhotra</div>
            <div className="text-neutral-500">Store Owner · Mumbai</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

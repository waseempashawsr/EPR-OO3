import React from "react";
import { Search, Bell, PlusCircle, Command } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Topbar({ title, subtitle, breadcrumbs, actions }) {
  const navigate = useNavigate();
  return (
    <div className="glass-header sticky top-0 z-30" data-testid="app-topbar">
      <div className="px-8 py-5 flex items-center gap-6">
        <div className="min-w-0 flex-1">
          {breadcrumbs && (
            <div className="text-[11px] uppercase tracking-[0.18em] text-neutral-500 mb-1">
              {breadcrumbs}
            </div>
          )}
          <div className="flex items-baseline gap-3">
            <h1
              className="font-display text-2xl lg:text-[28px] tracking-tight text-tf-text truncate"
              data-testid="page-title"
            >
              {title}
            </h1>
            {subtitle && (
              <span className="text-sm text-tf-textMuted hidden md:inline">{subtitle}</span>
            )}
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-md bg-white border border-tf-borderLight w-[300px] text-sm text-tf-textMuted">
          <Search className="w-4 h-4" />
          <input
            data-testid="global-search"
            placeholder="Search orders, customers, fabrics…"
            className="bg-transparent outline-none flex-1 text-tf-text placeholder:text-neutral-400"
          />
          <span className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded border border-tf-borderLight text-neutral-500">
            <Command className="w-3 h-3" /> K
          </span>
        </div>

        <button
          data-testid="notifications-btn"
          className="relative p-2 rounded-md hover:bg-tf-surfaceHover transition"
        >
          <Bell className="w-[18px] h-[18px] text-tf-text" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-tf-gold" />
        </button>

        {actions ?? (
          <button
            data-testid="topbar-new-order-btn"
            onClick={() => navigate("/orders/new")}
            className="tf-gold-btn inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium"
          >
            <PlusCircle className="w-4 h-4" />
            New Order
          </button>
        )}
      </div>
    </div>
  );
}

import React from "react";
import Topbar from "@/components/layout/Topbar";
import KpiCard from "@/components/common/KpiCard";
import SectionCard from "@/components/common/SectionCard";
import { useApp } from "@/context/AppContext";
import { formatINR, formatDate, relativeTime, initials } from "@/lib/format";
import {
  ShoppingBag, IndianRupee, Truck, Factory, PackageX, Ruler,
  ArrowUpRight, CalendarDays, Clock,
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar,
} from "recharts";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const chartColors = ["#121212", "#B68D40", "#6B6B6B", "#EAE7E0", "#957332"];

export default function Dashboard() {
  const { kpis, revenueSeries, orders, activities, employees, productionStages } = useApp();
  const navigate = useNavigate();

  const productionCounts = productionStages.map((s) => ({
    stage: s,
    count: orders.filter((o) => o.stage === s).length,
  }));

  const topTailors = employees
    .filter((e) => e.isTailor)
    .sort((a, b) => b.productivity - a.productivity)
    .slice(0, 5);

  const upcomingDeliveries = orders
    .filter((o) => o.status !== "completed")
    .sort((a, b) => new Date(a.deliveryAt) - new Date(b.deliveryAt))
    .slice(0, 5);

  const today = new Date();
  const monthDays = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const startWeekday = new Date(today.getFullYear(), today.getMonth(), 1).getDay();

  return (
    <>
      <Topbar
        title="Studio Dashboard"
        breadcrumbs="Overview"
        subtitle={`${formatDate(new Date().toISOString(), "long")} · Colaba Flagship`}
      />
      <div className="p-8 space-y-6" data-testid="dashboard-page">
        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          <KpiCard testId="kpi-todays-orders" index={0} label="Today's Orders" value={kpis.todaysOrders} delta={12} hint="vs yesterday" icon={ShoppingBag} accent />
          <KpiCard testId="kpi-revenue" index={1} label="Revenue MTD" value={formatINR(kpis.revenue * 0.18, { compact: true })} delta={8} hint="vs last month" icon={IndianRupee} />
          <KpiCard testId="kpi-pending" index={2} label="Pending Deliveries" value={kpis.pendingDeliveries} delta={-4} hint="next 7 days" icon={Truck} />
          <KpiCard testId="kpi-in-production" index={3} label="In Production" value={kpis.inProduction} delta={3} hint="active jobs" icon={Factory} />
          <KpiCard testId="kpi-low-stock" index={4} label="Low Stock Fabrics" value={kpis.lowStock} delta={-6} hint="reorder soon" icon={PackageX} />
          <KpiCard testId="kpi-measurements" index={5} label="Today's Measurements" value={kpis.todaysMeasurements} delta={20} hint="fittings today" icon={Ruler} />
        </div>

        {/* Row 2: Revenue chart + Production progress */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <SectionCard
            testId="revenue-chart"
            className="xl:col-span-2"
            title="Revenue & Orders"
            subtitle="Rolling 11 months · FY view"
            actions={
              <div className="flex items-center gap-2 text-xs text-tf-textMuted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-tf-text" /> Revenue
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-tf-gold" /> Orders
                </span>
              </div>
            }
          >
            <div className="h-[280px]">
              <ResponsiveContainer>
                <AreaChart data={revenueSeries} margin={{ top: 10, right: 8, bottom: 0, left: 0 }}>
                  <defs>
                    <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#121212" stopOpacity={0.18} />
                      <stop offset="100%" stopColor="#121212" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="ord" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#B68D40" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#B68D40" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#EAE7E0" vertical={false} />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#6B6B6B", fontSize: 12 }} />
                  <YAxis yAxisId="left" tickLine={false} axisLine={false} tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} tick={{ fill: "#6B6B6B", fontSize: 11 }} />
                  <YAxis yAxisId="right" orientation="right" tickLine={false} axisLine={false} tick={{ fill: "#6B6B6B", fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{ borderRadius: 8, border: "1px solid #EAE7E0", fontFamily: "Outfit" }}
                    formatter={(v, k) => (k === "revenue" ? formatINR(v, { compact: true }) : v)}
                  />
                  <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="#121212" strokeWidth={2} fill="url(#rev)" />
                  <Area yAxisId="right" type="monotone" dataKey="orders" stroke="#B68D40" strokeWidth={2} fill="url(#ord)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>

          <SectionCard title="Production Pipeline" subtitle="Live stage distribution" testId="production-pipeline">
            <div className="h-[280px]">
              <ResponsiveContainer>
                <BarChart data={productionCounts} layout="vertical" margin={{ left: 20, right: 20 }}>
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="stage" tick={{ fill: "#1A1A1A", fontSize: 11 }} axisLine={false} tickLine={false} width={110} />
                  <Tooltip cursor={{ fill: "rgba(182,141,64,0.08)" }} contentStyle={{ borderRadius: 8, border: "1px solid #EAE7E0", fontFamily: "Outfit" }} />
                  <Bar dataKey="count" fill="#B68D40" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>
        </div>

        {/* Row 3: Activities + Tailor workload + Calendar */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <SectionCard title="Recent Activity" subtitle="Live from studio floor" testId="recent-activities">
            <div className="space-y-4 max-h-[360px] overflow-y-auto tf-scroll-hide">
              {activities.slice(0, 10).map((a, i) => (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="flex gap-3 items-start"
                >
                  <div className="w-8 h-8 shrink-0 rounded-full bg-tf-surfaceHover flex items-center justify-center">
                    <Clock className="w-3.5 h-3.5 text-tf-textMuted" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-tf-text leading-snug">{a.message}</p>
                    <p className="text-[11px] text-tf-textMuted mt-0.5">{relativeTime(a.at)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Tailor Workload" subtitle="Top performers this week" testId="tailor-workload">
            <div className="space-y-4">
              {topTailors.map((t) => (
                <div key={t.id} className="flex items-center gap-3">
                  <img src={t.avatar} className="w-9 h-9 rounded-full object-cover" alt="" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-tf-text truncate">{t.name}</span>
                      <span className="text-xs text-tf-textMuted">{t.activeJobs} jobs</span>
                    </div>
                    <div className="h-1.5 mt-1.5 rounded-full bg-tf-surfaceHover overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${t.productivity}%`, background: "var(--tf-gold)" }}
                      />
                    </div>
                  </div>
                  <span className="font-display text-sm text-tf-text w-9 text-right">
                    {t.productivity}%
                  </span>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard
            title={today.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
            subtitle="Delivery calendar"
            testId="calendar-widget"
            actions={<CalendarDays className="w-4 h-4 text-tf-textMuted" />}
          >
            <div className="grid grid-cols-7 gap-1 text-center text-[10px] uppercase tracking-widest text-tf-textMuted mb-2">
              {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <div key={i}>{d}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: startWeekday }).map((_, i) => <div key={"e" + i} />)}
              {Array.from({ length: monthDays }).map((_, i) => {
                const day = i + 1;
                const isToday = day === today.getDate();
                const hasDelivery = [3, 7, 11, 14, 18, 22, 25, 28].includes(day);
                return (
                  <div
                    key={day}
                    className={`h-9 rounded-md flex items-center justify-center text-xs relative transition
                      ${isToday ? "bg-tf-text text-white" : hasDelivery ? "bg-tf-goldSoft text-tf-text" : "hover:bg-tf-surfaceHover text-tf-text"}`}
                  >
                    {day}
                    {hasDelivery && !isToday && (
                      <span className="absolute bottom-1 w-1 h-1 rounded-full bg-tf-gold" />
                    )}
                  </div>
                );
              })}
            </div>
          </SectionCard>
        </div>

        {/* Row 4: Upcoming Deliveries table */}
        <SectionCard
          title="Upcoming Deliveries"
          subtitle="Next 7 days · sorted by delivery date"
          testId="upcoming-deliveries"
          actions={
            <button
              data-testid="see-all-orders"
              onClick={() => navigate("/production")}
              className="text-xs text-tf-gold hover:text-tf-goldHover inline-flex items-center gap-1"
            >
              See all <ArrowUpRight className="w-3 h-3" />
            </button>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-widest text-tf-textMuted">
                  <th className="pb-3 font-medium">Order</th>
                  <th className="pb-3 font-medium">Customer</th>
                  <th className="pb-3 font-medium">Garment</th>
                  <th className="pb-3 font-medium">Stage</th>
                  <th className="pb-3 font-medium">Delivery</th>
                  <th className="pb-3 font-medium text-right">Balance</th>
                </tr>
              </thead>
              <tbody>
                {upcomingDeliveries.map((o) => (
                  <tr key={o.id} className="border-t border-tf-borderLight hover:bg-tf-surfaceHover transition">
                    <td className="py-3.5 font-mono-tf text-[13px] text-tf-text">{o.id}</td>
                    <td className="py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-tf-goldSoft flex items-center justify-center text-[11px] text-tf-gold font-medium">
                          {initials(o.customerName)}
                        </div>
                        <span className="text-tf-text">{o.customerName}</span>
                      </div>
                    </td>
                    <td className="py-3.5 text-tf-text">{o.garment.name}</td>
                    <td className="py-3.5">
                      <span className="inline-flex text-[11px] px-2 py-1 rounded-full bg-tf-goldSoft text-tf-gold">
                        {o.stage}
                      </span>
                    </td>
                    <td className="py-3.5 text-tf-text">{formatDate(o.deliveryAt, "day")}</td>
                    <td className="py-3.5 text-right font-medium">{formatINR(o.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </div>
    </>
  );
}

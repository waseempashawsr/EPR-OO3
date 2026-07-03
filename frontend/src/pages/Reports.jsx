import React, { useMemo } from "react";
import Topbar from "@/components/layout/Topbar";
import { useApp } from "@/context/AppContext";
import { formatINR, initials } from "@/lib/format";
import SectionCard from "@/components/common/SectionCard";
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, BarChart, Bar, Legend,
} from "recharts";

const CHART_COLORS = ["#121212", "#B68D40", "#6B6B6B", "#EAE7E0", "#957332", "#8E44AD"];

export default function Reports() {
  const { orders, revenueSeries, garmentMix, fabrics, employees, customers } = useApp();

  const topCustomers = useMemo(() =>
    [...customers].sort((a, b) => b.lifetime - a.lifetime).slice(0, 6),
    [customers]);

  const fabricUsage = useMemo(() => {
    const m = {};
    orders.forEach((o) => {
      const b = o.fabric.brand;
      m[b] = (m[b] || 0) + o.meters;
    });
    return Object.entries(m)
      .map(([brand, meters]) => ({ brand, meters: Math.round(meters) }))
      .sort((a, b) => b.meters - a.meters)
      .slice(0, 6);
  }, [orders]);

  const tailorProductivity = useMemo(() =>
    employees.filter((e) => e.isTailor).slice(0, 8).map((t) => ({
      name: t.name.replace("Master ", ""),
      productivity: t.productivity,
      jobs: t.activeJobs,
    })),
    [employees]);

  const inventoryValue = useMemo(() =>
    fabrics.reduce((sum, f) => sum + f.pricePerMeter * f.stockMeters, 0),
    [fabrics]);

  return (
    <>
      <Topbar title="Reports & Analytics" breadcrumbs="Business Intelligence" subtitle="FY view · all locations" />
      <div className="p-8 space-y-6" data-testid="reports-page">
        {/* Top row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="tf-card p-5">
            <div className="tf-eyebrow">Total Revenue</div>
            <div className="font-display text-3xl mt-2">{formatINR(orders.reduce((s, o) => s + o.price, 0), { compact: true })}</div>
          </div>
          <div className="tf-card p-5">
            <div className="tf-eyebrow">Orders</div>
            <div className="font-display text-3xl mt-2">{orders.length}</div>
          </div>
          <div className="tf-card p-5">
            <div className="tf-eyebrow">Avg Order Value</div>
            <div className="font-display text-3xl mt-2">{formatINR(orders.reduce((s, o) => s + o.price, 0) / orders.length, { compact: true })}</div>
          </div>
          <div className="tf-card p-5">
            <div className="tf-eyebrow">Inventory Value</div>
            <div className="font-display text-3xl mt-2">{formatINR(inventoryValue, { compact: true })}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <SectionCard title="Revenue Trend" subtitle="11-month rolling" className="xl:col-span-2" testId="chart-revenue">
            <div className="h-[300px]">
              <ResponsiveContainer>
                <LineChart data={revenueSeries}>
                  <CartesianGrid stroke="#EAE7E0" vertical={false} />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#6B6B6B", fontSize: 12 }} />
                  <YAxis tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} tickLine={false} axisLine={false} tick={{ fill: "#6B6B6B", fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{ borderRadius: 8, border: "1px solid #EAE7E0", fontFamily: "Outfit" }}
                    formatter={(v) => formatINR(v, { compact: true })}
                  />
                  <Line type="monotone" dataKey="revenue" stroke="#121212" strokeWidth={2.5} dot={{ fill: "#B68D40", r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>

          <SectionCard title="Garment Mix" subtitle="Order volume by type" testId="chart-mix">
            <div className="h-[300px]">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={garmentMix} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                    {garmentMix.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #EAE7E0", fontFamily: "Outfit" }} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 12, fontFamily: "Outfit" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <SectionCard title="Top Customers" subtitle="By lifetime value" testId="chart-top-customers">
            <div className="space-y-4">
              {topCustomers.map((c, i) => (
                <div key={c.id} className="flex items-center gap-3">
                  <div className="w-6 text-tf-textMuted text-sm font-mono-tf">{String(i + 1).padStart(2, "0")}</div>
                  <img src={c.avatar} className="w-9 h-9 rounded-full object-cover" alt="" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium">{c.name}</div>
                    <div className="text-xs text-tf-textMuted">{c.orders} orders · {c.city}</div>
                  </div>
                  <div className="font-display text-lg">{formatINR(c.lifetime, { compact: true })}</div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Fabric Usage" subtitle="Meters consumed by brand" testId="chart-fabric-usage">
            <div className="h-[280px]">
              <ResponsiveContainer>
                <BarChart data={fabricUsage} margin={{ left: 20 }}>
                  <CartesianGrid stroke="#EAE7E0" vertical={false} />
                  <XAxis dataKey="brand" tickLine={false} axisLine={false} tick={{ fill: "#6B6B6B", fontSize: 11 }} interval={0} angle={-15} textAnchor="end" height={60} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fill: "#6B6B6B", fontSize: 11 }} />
                  <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #EAE7E0", fontFamily: "Outfit" }} />
                  <Bar dataKey="meters" fill="#B68D40" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>
        </div>

        <SectionCard title="Tailor Productivity" subtitle="Craftsmanship score & active jobs" testId="chart-tailor-productivity">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-widest text-tf-textMuted">
                  <th className="pb-3 font-medium">Tailor</th>
                  <th className="pb-3 font-medium">Active Jobs</th>
                  <th className="pb-3 font-medium">Productivity</th>
                  <th className="pb-3 font-medium text-right">Score</th>
                </tr>
              </thead>
              <tbody>
                {tailorProductivity.map((t) => (
                  <tr key={t.name} className="border-t border-tf-borderLight">
                    <td className="py-3.5 font-medium">{t.name}</td>
                    <td className="py-3.5">{t.jobs}</td>
                    <td className="py-3.5">
                      <div className="h-2 w-40 bg-tf-surfaceHover rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${t.productivity}%`, background: "var(--tf-gold)" }} />
                      </div>
                    </td>
                    <td className="py-3.5 text-right font-display">{t.productivity}%</td>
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

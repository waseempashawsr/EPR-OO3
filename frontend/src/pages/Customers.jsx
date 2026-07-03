import React, { useState, useMemo } from "react";
import Topbar from "@/components/layout/Topbar";
import { useApp } from "@/context/AppContext";
import { formatINR, formatDate, initials } from "@/lib/format";
import { Search, Filter, X, Phone, Mail, MapPin, Package, Wallet, Ruler } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const SEGMENTS = ["All", "VIP", "Regular", "Corporate", "New"];

export default function Customers() {
  const { customers, orders, measurementsByCustomer } = useApp();
  const [query, setQuery] = useState("");
  const [seg, setSeg] = useState("All");
  const [selected, setSelected] = useState(null);
  const [tab, setTab] = useState("timeline");

  const filtered = useMemo(() => {
    return customers.filter((c) => {
      if (seg !== "All" && c.segment !== seg) return false;
      if (!query) return true;
      const q = query.toLowerCase();
      return (
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.includes(q) ||
        c.city.toLowerCase().includes(q)
      );
    });
  }, [customers, query, seg]);

  const customerOrders = selected ? orders.filter((o) => o.customerId === selected.id) : [];
  const customerMeasurements = selected ? measurementsByCustomer[selected.id] || [] : [];

  return (
    <>
      <Topbar title="Customers" breadcrumbs="CRM" subtitle={`${customers.length} clients on file`} />
      <div className="p-8" data-testid="customers-page">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-md bg-white border border-tf-borderLight flex-1 min-w-[240px] max-w-md">
            <Search className="w-4 h-4 text-tf-textMuted" />
            <input
              data-testid="customer-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, phone, email, city…"
              className="bg-transparent outline-none flex-1 text-sm"
            />
          </div>
          <div className="flex items-center gap-1 p-1 bg-white border border-tf-borderLight rounded-md">
            {SEGMENTS.map((s) => (
              <button
                key={s}
                data-testid={`segment-${s.toLowerCase()}`}
                onClick={() => setSeg(s)}
                className={`px-3 py-1.5 rounded text-xs font-medium transition ${
                  seg === s ? "bg-tf-text text-white" : "text-tf-textMuted hover:text-tf-text"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <button className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-tf-borderLight text-sm text-tf-text hover:bg-tf-surfaceHover">
            <Filter className="w-3.5 h-3.5" /> More filters
          </button>
          <div className="ml-auto text-xs text-tf-textMuted">
            Showing <span className="text-tf-text font-medium">{filtered.length}</span> of {customers.length}
          </div>
        </div>

        {/* Table */}
        <div className="tf-card overflow-hidden">
          <div className="max-h-[70vh] overflow-y-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-white z-10">
                <tr className="text-left text-[11px] uppercase tracking-widest text-tf-textMuted">
                  <th className="px-6 py-4 font-medium">Customer</th>
                  <th className="px-6 py-4 font-medium">Contact</th>
                  <th className="px-6 py-4 font-medium">City</th>
                  <th className="px-6 py-4 font-medium">Segment</th>
                  <th className="px-6 py-4 font-medium text-right">Orders</th>
                  <th className="px-6 py-4 font-medium text-right">Lifetime</th>
                  <th className="px-6 py-4 font-medium">Last Visit</th>
                </tr>
              </thead>
              <tbody>
                {filtered.slice(0, 60).map((c) => (
                  <tr
                    key={c.id}
                    data-testid={`customer-row-${c.id}`}
                    onClick={() => { setSelected(c); setTab("timeline"); }}
                    className="border-t border-tf-borderLight cursor-pointer hover:bg-tf-surfaceHover transition"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={c.avatar} className="w-9 h-9 rounded-full object-cover" alt="" />
                        <div>
                          <div className="font-medium text-tf-text">{c.name}</div>
                          <div className="text-xs text-tf-textMuted font-mono-tf">{c.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-tf-text text-[13px]">{c.phone}</div>
                      <div className="text-xs text-tf-textMuted">{c.email}</div>
                    </td>
                    <td className="px-6 py-4 text-tf-text">{c.city}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex text-[11px] px-2 py-1 rounded-full ${
                        c.segment === "VIP" ? "bg-tf-goldSoft text-tf-gold" :
                        c.segment === "Corporate" ? "bg-neutral-900 text-white" :
                        c.segment === "New" ? "bg-emerald-50 text-emerald-700" :
                        "bg-tf-surfaceHover text-tf-text"
                      }`}>
                        {c.segment}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-medium">{c.orders}</td>
                    <td className="px-6 py-4 text-right font-medium">{formatINR(c.lifetime, { compact: true })}</td>
                    <td className="px-6 py-4 text-tf-textMuted text-xs">{formatDate(c.lastVisit)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Drawer */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            />
            <motion.aside
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 260 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-xl bg-white z-50 flex flex-col shadow-2xl"
              data-testid="customer-drawer"
            >
              <div className="p-6 border-b border-tf-borderLight flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <img src={selected.avatar} className="w-14 h-14 rounded-full object-cover" alt="" />
                  <div>
                    <div className="font-display text-2xl tracking-tight">{selected.name}</div>
                    <div className="text-xs text-tf-textMuted font-mono-tf">{selected.id} · Joined {formatDate(selected.joinedAt)}</div>
                  </div>
                </div>
                <button data-testid="drawer-close" onClick={() => setSelected(null)} className="p-2 rounded-md hover:bg-tf-surfaceHover">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="px-6 py-4 grid grid-cols-3 gap-4 border-b border-tf-borderLight">
                <div>
                  <div className="tf-eyebrow">Lifetime Value</div>
                  <div className="font-display text-xl mt-1">{formatINR(selected.lifetime, { compact: true })}</div>
                </div>
                <div>
                  <div className="tf-eyebrow">Total Orders</div>
                  <div className="font-display text-xl mt-1">{selected.orders}</div>
                </div>
                <div>
                  <div className="tf-eyebrow">Segment</div>
                  <div className="font-display text-xl mt-1">{selected.segment}</div>
                </div>
              </div>

              <div className="px-6 py-3 border-b border-tf-borderLight flex gap-1">
                {["timeline", "orders", "measurements", "payments"].map((t) => (
                  <button
                    key={t}
                    data-testid={`tab-${t}`}
                    onClick={() => setTab(t)}
                    className={`px-3 py-1.5 rounded text-xs font-medium capitalize transition ${
                      tab === t ? "bg-tf-text text-white" : "text-tf-textMuted hover:text-tf-text"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {tab === "timeline" && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-sm"><Phone className="w-4 h-4 text-tf-gold" /> {selected.phone}</div>
                    <div className="flex items-center gap-3 text-sm"><Mail className="w-4 h-4 text-tf-gold" /> {selected.email}</div>
                    <div className="flex items-center gap-3 text-sm"><MapPin className="w-4 h-4 text-tf-gold" /> {selected.address}</div>
                    <div className="mt-6">
                      <div className="tf-eyebrow mb-3">Preferences & Notes</div>
                      <div className="p-4 rounded-md bg-tf-surfaceHover text-sm text-tf-text">{selected.notes}</div>
                    </div>
                    <div className="mt-6">
                      <div className="tf-eyebrow mb-3">Recent Activity</div>
                      <div className="space-y-3">
                        {customerOrders.slice(0, 4).map((o) => (
                          <div key={o.id} className="flex items-center gap-3 text-sm">
                            <div className="w-8 h-8 rounded-full bg-tf-goldSoft flex items-center justify-center">
                              <Package className="w-3.5 h-3.5 text-tf-gold" />
                            </div>
                            <div className="flex-1">
                              <div className="text-tf-text">Ordered {o.garment.name} · {o.id}</div>
                              <div className="text-xs text-tf-textMuted">{formatDate(o.orderedAt)}</div>
                            </div>
                            <span className="font-medium text-sm">{formatINR(o.price)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                {tab === "orders" && (
                  <div className="space-y-3">
                    {customerOrders.map((o) => (
                      <div key={o.id} className="p-4 border border-tf-borderLight rounded-md flex items-center justify-between">
                        <div>
                          <div className="text-sm font-medium">{o.garment.name} · {o.fabric.name}</div>
                          <div className="text-xs text-tf-textMuted font-mono-tf">{o.id} · {formatDate(o.orderedAt)}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{formatINR(o.price)}</div>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-tf-goldSoft text-tf-gold">{o.stage}</span>
                        </div>
                      </div>
                    ))}
                    {customerOrders.length === 0 && <div className="text-sm text-tf-textMuted">No orders yet.</div>}
                  </div>
                )}
                {tab === "measurements" && (
                  <div>
                    {customerMeasurements.length === 0 ? (
                      <div className="text-sm text-tf-textMuted">No measurements recorded.</div>
                    ) : customerMeasurements.map((m) => (
                      <div key={m.id} className="mb-4">
                        <div className="flex items-center gap-2 mb-3">
                          <Ruler className="w-4 h-4 text-tf-gold" />
                          <span className="text-sm font-medium">Taken on {formatDate(m.takenAt)}</span>
                          <span className="text-xs text-tf-textMuted">by {m.takenBy}</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {Object.entries(m.values).map(([k, v]) => (
                            <div key={k} className="p-2 rounded bg-tf-surfaceHover">
                              <div className="text-[10px] uppercase tracking-wider text-tf-textMuted">{k}</div>
                              <div className="text-sm font-medium">{v}&quot;</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {tab === "payments" && (
                  <div className="space-y-3">
                    {customerOrders.map((o) => (
                      <div key={o.id} className="flex items-center gap-3 p-3 border-b border-tf-borderLight">
                        <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
                          <Wallet className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm">Advance received · {o.id}</div>
                          <div className="text-xs text-tf-textMuted">{formatDate(o.orderedAt)}</div>
                        </div>
                        <div className="text-sm font-medium">{formatINR(o.advance)}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

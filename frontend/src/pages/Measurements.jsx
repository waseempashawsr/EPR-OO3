import React, { useState, useMemo } from "react";
import Topbar from "@/components/layout/Topbar";
import { useApp } from "@/context/AppContext";
import { formatDate } from "@/lib/format";
import { toast } from "sonner";
import { Save, Ruler, User, Search } from "lucide-react";
import { motion } from "framer-motion";

export default function Measurements() {
  const { customers, measurementsByCustomer, measurementFields, saveMeasurement } = useApp();
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState(customers[0]);
  const history = measurementsByCustomer[selected?.id] || [];
  const latest = history[0];
  const [values, setValues] = useState(() =>
    Object.fromEntries(measurementFields.map((f) => [f.key, latest?.values[f.key] || ""]))
  );

  const filteredCustomers = useMemo(() =>
    customers.filter((c) => c.name.toLowerCase().includes(q.toLowerCase())).slice(0, 20),
    [customers, q]);

  const changeCustomer = (c) => {
    setSelected(c);
    const h = measurementsByCustomer[c.id] || [];
    const l = h[0];
    setValues(Object.fromEntries(measurementFields.map((f) => [f.key, l?.values[f.key] || ""])));
  };

  const save = () => {
    const parsed = Object.fromEntries(
      Object.entries(values).map(([k, v]) => [k, parseFloat(v) || 0])
    );
    saveMeasurement(selected.id, parsed, "You");
    toast.success(`Measurements saved for ${selected.name}`);
  };

  return (
    <>
      <Topbar title="Measurements" breadcrumbs="Fitting Studio" subtitle="Precision bespoke fitting" />
      <div className="p-8 grid lg:grid-cols-4 gap-6" data-testid="measurements-page">
        {/* Customer list */}
        <div className="lg:col-span-1 tf-card p-4 h-fit">
          <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-tf-workspace border border-tf-borderLight mb-3">
            <Search className="w-4 h-4 text-tf-textMuted" />
            <input
              data-testid="meas-customer-search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Find customer…"
              className="bg-transparent outline-none flex-1 text-sm"
            />
          </div>
          <div className="space-y-1 max-h-[560px] overflow-y-auto">
            {filteredCustomers.map((c) => (
              <button
                key={c.id}
                data-testid={`meas-customer-${c.id}`}
                onClick={() => changeCustomer(c)}
                className={`w-full flex items-center gap-2.5 p-2.5 rounded-md text-left transition ${
                  selected?.id === c.id ? "bg-tf-goldSoft" : "hover:bg-tf-surfaceHover"
                }`}
              >
                <img src={c.avatar} className="w-8 h-8 rounded-full object-cover" alt="" />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium truncate">{c.name}</div>
                  <div className="text-xs text-tf-textMuted">{measurementsByCustomer[c.id]?.length || 0} on file</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="tf-card p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="tf-eyebrow">Editing measurements for</div>
                <h3 className="font-display text-2xl mt-1">{selected?.name}</h3>
                <div className="text-xs text-tf-textMuted mt-1 font-mono-tf">{selected?.id}</div>
              </div>
              <button
                data-testid="save-measurements"
                onClick={save}
                className="tf-gold-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium"
              >
                <Save className="w-4 h-4" /> Save
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {measurementFields.map((f, i) => (
                <motion.div
                  key={f.key}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.02 }}
                >
                  <label className="tf-eyebrow">{f.label}</label>
                  <div className="mt-1 flex items-center gap-2 border border-tf-borderLight rounded-md focus-within:border-tf-gold overflow-hidden">
                    <input
                      data-testid={`meas-input-${f.key}`}
                      type="number"
                      step="0.25"
                      value={values[f.key]}
                      onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
                      className="flex-1 min-w-0 px-3 py-2 bg-white text-sm outline-none"
                      placeholder="0.0"
                    />
                    <span className="px-3 text-xs text-tf-textMuted bg-tf-surfaceHover self-stretch flex items-center">{f.unit}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* History */}
          <div className="tf-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Ruler className="w-4 h-4 text-tf-gold" />
              <h3 className="font-display text-lg">Measurement History</h3>
            </div>
            {history.length === 0 ? (
              <div className="text-sm text-tf-textMuted py-6 text-center">No measurements recorded yet.</div>
            ) : (
              <div className="space-y-3">
                {history.map((h) => (
                  <div key={h.id} className="p-4 border border-tf-borderLight rounded-md">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <div className="text-sm font-medium">{formatDate(h.takenAt, "long")}</div>
                        <div className="text-xs text-tf-textMuted">by {h.takenBy}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-4 md:grid-cols-6 gap-2 mt-3">
                      {Object.entries(h.values).slice(0, 12).map(([k, v]) => (
                        <div key={k} className="text-xs">
                          <div className="text-tf-textMuted uppercase tracking-wider text-[9px]">{k}</div>
                          <div className="font-medium text-sm">{v}&quot;</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Body illustration */}
        <div className="lg:col-span-1 tf-card p-6 flex flex-col items-center h-fit sticky top-24">
          <div className="tf-eyebrow mb-3">Body Reference</div>
          <svg viewBox="0 0 100 220" className="w-40 h-72 text-tf-gold">
            <circle cx="50" cy="20" r="12" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M30 40 L70 40 L80 90 L70 130 L60 210 L52 210 L50 140 L48 210 L40 210 L30 130 L20 90 Z"
              fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            <line x1="30" y1="55" x2="15" y2="115" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="70" y1="55" x2="85" y2="115" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <g stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 2" opacity="0.7">
              <line x1="20" y1="55" x2="80" y2="55" />
              <line x1="25" y1="90" x2="75" y2="90" />
              <line x1="30" y1="130" x2="70" y2="130" />
              <line x1="35" y1="170" x2="65" y2="170" />
            </g>
            <g fill="currentColor" fontSize="4" fontFamily="Outfit">
              <text x="86" y="56">Shoulder</text>
              <text x="82" y="91">Chest</text>
              <text x="76" y="131">Waist</text>
              <text x="70" y="171">Thigh</text>
            </g>
          </svg>
          <p className="text-xs text-tf-textMuted text-center mt-4">
            Measure in inches with garment removed. Tape flat, never tight.
          </p>
        </div>
      </div>
    </>
  );
}

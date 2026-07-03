import React, { useState } from "react";
import Topbar from "@/components/layout/Topbar";
import { toast } from "sonner";
import { Building2, Palette, Percent, MapPin, Scissors, Save } from "lucide-react";

export default function Settings() {
  const [tab, setTab] = useState("business");
  const [business, setBusiness] = useState({
    name: "Colaba Bespoke Atelier",
    gst: "27ABCDE1234F1Z5",
    branch: "Mumbai Flagship",
    address: "12 Colaba Causeway, Fort, Mumbai — 400001",
    phone: "+91 22 4567 8901",
    email: "atelier@colababespoke.in",
  });
  const [taxes, setTaxes] = useState({ gst: 18, sac: "999716", cgst: 9, sgst: 9 });
  const [theme, setTheme] = useState({ accent: "#B68D40" });

  const TABS = [
    { id: "business", label: "Business Details", icon: Building2 },
    { id: "branch", label: "Branch", icon: MapPin },
    { id: "taxes", label: "Taxes & GST", icon: Percent },
    { id: "theme", label: "Theme", icon: Palette },
  ];

  const save = () => toast.success("Settings saved");

  return (
    <>
      <Topbar title="Settings" breadcrumbs="Configuration" subtitle="Business & workspace preferences" />
      <div className="p-8 grid lg:grid-cols-4 gap-6" data-testid="settings-page">
        {/* Nav */}
        <div className="lg:col-span-1 space-y-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              data-testid={`settings-tab-${t.id}`}
              onClick={() => setTab(t.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-md text-left text-sm transition ${
                tab === t.id ? "bg-tf-text text-white" : "hover:bg-tf-surfaceHover text-tf-text"
              }`}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </div>

        {/* Panel */}
        <div className="lg:col-span-3">
          {tab === "business" && (
            <div className="tf-card p-8">
              <div className="flex items-center gap-6 pb-6 border-b border-tf-borderLight mb-6">
                <div className="w-20 h-20 rounded-xl bg-tf-goldSoft flex items-center justify-center">
                  <Scissors className="w-10 h-10 text-tf-gold" />
                </div>
                <div>
                  <div className="tf-eyebrow">Company logo</div>
                  <div className="font-display text-2xl mt-1">{business.name}</div>
                  <button data-testid="upload-logo" className="mt-2 text-xs text-tf-gold hover:underline">Upload new logo</button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-5">
                {[
                  { k: "name", label: "Business name" },
                  { k: "gst", label: "GST Number" },
                  { k: "phone", label: "Contact phone" },
                  { k: "email", label: "Contact email" },
                  { k: "address", label: "Registered address", full: true },
                ].map((f) => (
                  <div key={f.k} className={f.full ? "col-span-2" : ""}>
                    <label className="tf-eyebrow">{f.label}</label>
                    <input
                      data-testid={`business-${f.k}`}
                      value={business[f.k]}
                      onChange={(e) => setBusiness({ ...business, [f.k]: e.target.value })}
                      className="mt-1 w-full px-3 py-2 rounded-md border border-tf-borderLight bg-white text-sm outline-none focus:border-tf-gold"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
          {tab === "branch" && (
            <div className="tf-card p-8">
              <h3 className="font-display text-xl mb-4">Branches</h3>
              <div className="space-y-3">
                {["Mumbai Flagship — Colaba", "Delhi — Khan Market", "Bengaluru — UB City", "Hyderabad — Banjara Hills"].map((b, i) => (
                  <div key={b} className={`p-4 border rounded-md flex items-center justify-between ${i === 0 ? "border-tf-gold bg-tf-goldSoft" : "border-tf-borderLight"}`}>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-tf-gold" />
                      <span className="text-sm font-medium">{b}</span>
                    </div>
                    {i === 0 ? (
                      <span className="text-[10px] uppercase tracking-widest text-tf-gold">Active</span>
                    ) : (
                      <button className="text-xs text-tf-textMuted hover:text-tf-text">Switch</button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
          {tab === "taxes" && (
            <div className="tf-card p-8">
              <h3 className="font-display text-xl mb-6">Taxes & GST</h3>
              <div className="grid grid-cols-2 gap-5">
                {[
                  { k: "gst", label: "GST % (total)" },
                  { k: "sac", label: "SAC Code" },
                  { k: "cgst", label: "CGST %" },
                  { k: "sgst", label: "SGST %" },
                ].map((f) => (
                  <div key={f.k}>
                    <label className="tf-eyebrow">{f.label}</label>
                    <input
                      data-testid={`tax-${f.k}`}
                      value={taxes[f.k]}
                      onChange={(e) => setTaxes({ ...taxes, [f.k]: e.target.value })}
                      className="mt-1 w-full px-3 py-2 rounded-md border border-tf-borderLight bg-white text-sm outline-none focus:border-tf-gold"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
          {tab === "theme" && (
            <div className="tf-card p-8">
              <h3 className="font-display text-xl mb-6">Theme</h3>
              <div>
                <label className="tf-eyebrow">Accent color</label>
                <div className="flex items-center gap-3 mt-2">
                  {["#B68D40", "#0F5132", "#5C1A1B", "#1A2540", "#3A3A3A"].map((c) => (
                    <button
                      key={c}
                      data-testid={`theme-${c}`}
                      onClick={() => setTheme({ accent: c })}
                      className={`w-10 h-10 rounded-full border-2 transition ${theme.accent === c ? "border-tf-text scale-110" : "border-transparent"}`}
                      style={{ background: c }}
                    />
                  ))}
                </div>
                <p className="text-xs text-tf-textMuted mt-3">Demo only — visual selection.</p>
              </div>
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <button
              data-testid="settings-save"
              onClick={save}
              className="tf-gold-btn inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md text-sm font-medium"
            >
              <Save className="w-4 h-4" /> Save changes
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

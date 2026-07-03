import React, { useState } from "react";
import Topbar from "@/components/layout/Topbar";
import { STYLE_OPTIONS } from "@/mock/data";
import { Sparkles, Palette, Check } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

const STYLE_KEYS = [
  { key: "collars", label: "Collar Styles" },
  { key: "cuffs", label: "Cuff Styles" },
  { key: "lapels", label: "Lapel Types" },
  { key: "buttons", label: "Button Configuration" },
  { key: "pockets", label: "Pocket Design" },
  { key: "pleats", label: "Trouser Pleats" },
  { key: "vents", label: "Jacket Vents" },
  { key: "embroidery", label: "Embroidery Craft" },
  { key: "contrastFabric", label: "Contrast Fabric" },
];

export default function StyleConfigurator() {
  const [style, setStyle] = useState({});
  const total = Object.keys(style).length;

  return (
    <>
      <Topbar
        title="Style Configurator"
        breadcrumbs="Bespoke Studio"
        subtitle="Visual craftsmanship library"
        actions={
          <button
            data-testid="save-preset"
            onClick={() => toast.success("Preset saved as 'The Colaba'")}
            className="tf-gold-btn px-4 py-2 rounded-md text-sm font-medium"
          >
            Save as preset
          </button>
        }
      />

      <div className="p-8 grid lg:grid-cols-4 gap-6" data-testid="style-configurator-page">
        {/* Options */}
        <div className="lg:col-span-3 space-y-10">
          {STYLE_KEYS.map((sk) => {
            const options = STYLE_OPTIONS[sk.key] || [];
            const val = style[sk.key];
            return (
              <section key={sk.key}>
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-4 h-4 text-tf-gold" />
                  <h3 className="font-display text-xl">{sk.label}</h3>
                  <span className="text-xs text-tf-textMuted">
                    {val ? `· ${options.find((o) => o.id === val)?.name}` : "· Not selected"}
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {options.map((opt, i) => (
                    <motion.button
                      key={opt.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      data-testid={`config-${sk.key}-${opt.id}`}
                      onClick={() => setStyle({ ...style, [sk.key]: opt.id })}
                      className={`tf-card overflow-hidden text-left transition relative ${
                        val === opt.id ? "ring-2 ring-tf-gold border-tf-gold" : "tf-card-hover"
                      }`}
                    >
                      {val === opt.id && (
                        <div className="absolute top-2 right-2 z-10 w-6 h-6 rounded-full bg-tf-gold text-white flex items-center justify-center">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      )}
                      <div className="aspect-square bg-tf-surfaceHover overflow-hidden">
                        {opt.img ? (
                          <img src={opt.img} className="w-full h-full object-cover" loading="lazy" alt={opt.name} />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-tf-textMuted text-sm">None</div>
                        )}
                      </div>
                      <div className="px-4 py-3">
                        <div className="text-sm font-medium">{opt.name}</div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Live preview */}
        <div className="lg:col-span-1">
          <div className="tf-card p-6 sticky top-24">
            <div className="flex items-center gap-2 mb-4">
              <Palette className="w-4 h-4 text-tf-gold" />
              <div className="font-display text-lg">Live Preview</div>
            </div>
            <div className="aspect-[3/4] rounded-md bg-gradient-to-b from-tf-surfaceHover to-white overflow-hidden relative border border-tf-borderLight flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1594938291221-94f18cbb5660?w=600&q=70"
                className="w-full h-full object-cover"
                alt="preview"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <div className="text-[10px] uppercase tracking-widest opacity-70">Your bespoke</div>
                <div className="font-display text-lg leading-tight">The Colaba Suit</div>
              </div>
            </div>
            <div className="mt-5 space-y-2">
              {STYLE_KEYS.map((sk) => {
                const v = style[sk.key];
                const opt = STYLE_OPTIONS[sk.key]?.find((o) => o.id === v);
                return (
                  <div key={sk.key} className="flex items-center justify-between text-xs">
                    <span className="text-tf-textMuted">{sk.label.split(" ")[0]}</span>
                    <span className="font-medium text-tf-text">{opt?.name || "—"}</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 pt-4 border-t border-tf-borderLight flex items-center justify-between">
              <span className="text-xs text-tf-textMuted">Configured</span>
              <span className="font-display text-lg">{total} / {STYLE_KEYS.length}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

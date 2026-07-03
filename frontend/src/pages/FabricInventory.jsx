import React, { useState, useMemo } from "react";
import Topbar from "@/components/layout/Topbar";
import { useApp } from "@/context/AppContext";
import { formatINR } from "@/lib/format";
import { Search, ShoppingBag, PackageX, Barcode, Filter, Layers } from "lucide-react";
import { motion } from "framer-motion";

export default function FabricInventory() {
  const { fabrics, suppliers } = useApp();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [supplierFilter, setSupplierFilter] = useState("all");

  const filtered = useMemo(() => {
    return fabrics.filter((f) => {
      if (filter === "low" && !f.lowStock) return false;
      if (filter === "instock" && f.lowStock) return false;
      if (supplierFilter !== "all" && f.supplier !== supplierFilter) return false;
      if (!query) return true;
      const q = query.toLowerCase();
      return (
        f.name.toLowerCase().includes(q) ||
        f.brand.toLowerCase().includes(q) ||
        f.color.name.toLowerCase().includes(q) ||
        f.barcode.includes(q)
      );
    });
  }, [fabrics, query, filter, supplierFilter]);

  const totalValue = fabrics.reduce((sum, f) => sum + f.pricePerMeter * f.stockMeters, 0);
  const lowStockCount = fabrics.filter((f) => f.lowStock).length;

  return (
    <>
      <Topbar title="Fabric Inventory" breadcrumbs="Warehouse" subtitle={`${fabrics.length} SKUs`} />
      <div className="p-8" data-testid="fabrics-page">
        {/* Summary strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="tf-card p-5">
            <div className="tf-eyebrow">Total Value</div>
            <div className="font-display text-2xl mt-2">{formatINR(totalValue, { compact: true })}</div>
          </div>
          <div className="tf-card p-5">
            <div className="tf-eyebrow">Active SKUs</div>
            <div className="font-display text-2xl mt-2">{fabrics.length}</div>
          </div>
          <div className="tf-card p-5">
            <div className="tf-eyebrow">Low Stock</div>
            <div className="font-display text-2xl mt-2 text-tf-danger">{lowStockCount}</div>
          </div>
          <div className="tf-card p-5">
            <div className="tf-eyebrow">Suppliers</div>
            <div className="font-display text-2xl mt-2">{suppliers.length}</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-md bg-white border border-tf-borderLight flex-1 min-w-[240px] max-w-md">
            <Search className="w-4 h-4 text-tf-textMuted" />
            <input
              data-testid="fabric-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, brand, barcode…"
              className="bg-transparent outline-none flex-1 text-sm"
            />
          </div>
          <div className="flex items-center gap-1 p-1 bg-white border border-tf-borderLight rounded-md">
            {[{ id: "all", label: "All" }, { id: "instock", label: "In stock" }, { id: "low", label: "Low stock" }].map((f) => (
              <button
                key={f.id}
                data-testid={`fabric-filter-${f.id}`}
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1.5 rounded text-xs font-medium transition ${
                  filter === f.id ? "bg-tf-text text-white" : "text-tf-textMuted hover:text-tf-text"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <select
            data-testid="supplier-filter"
            value={supplierFilter}
            onChange={(e) => setSupplierFilter(e.target.value)}
            className="px-3 py-2 rounded-md border border-tf-borderLight bg-white text-sm outline-none"
          >
            <option value="all">All suppliers</option>
            {suppliers.slice(0, 20).map((s) => (
              <option key={s.id} value={s.name}>{s.name}</option>
            ))}
          </select>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.slice(0, 60).map((f, i) => (
            <motion.div
              key={f.id}
              data-testid={`fabric-card-${f.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
              className="tf-card tf-card-hover overflow-hidden group cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-tf-surfaceHover">
                <img
                  src={f.image}
                  alt={f.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                {f.lowStock && (
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-tf-danger text-white text-[10px] uppercase tracking-widest">
                    <PackageX className="w-3 h-3" /> Low
                  </div>
                )}
                <div
                  className="absolute bottom-3 right-3 w-6 h-6 rounded-full border-2 border-white shadow"
                  style={{ background: f.color.hex }}
                  title={f.color.name}
                />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-widest text-tf-textMuted">{f.brand}</div>
                    <div className="font-medium text-tf-text truncate">{f.name}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-lg leading-none">{formatINR(f.pricePerMeter)}</div>
                    <div className="text-[10px] text-tf-textMuted uppercase tracking-widest mt-0.5">per m</div>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-tf-textMuted">Stock</span>
                    <span className="text-tf-text font-medium">{f.stockMeters} m</span>
                  </div>
                  <div className="h-1.5 mt-1.5 rounded-full bg-tf-surfaceHover overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.min((f.stockMeters / 180) * 100, 100)}%`,
                        background: f.lowStock ? "var(--tf-danger)" : "var(--tf-gold)",
                      }}
                    />
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-tf-borderLight flex items-center justify-between text-[11px] text-tf-textMuted">
                  <span className="inline-flex items-center gap-1 font-mono-tf">
                    <Barcode className="w-3 h-3" /> {f.barcode.slice(-6)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Layers className="w-3 h-3" /> {f.rolls} rolls
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="tf-card p-16 text-center text-tf-textMuted">No fabrics match your filters.</div>
        )}
      </div>
    </>
  );
}

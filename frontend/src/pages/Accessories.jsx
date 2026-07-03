import React from "react";
import Topbar from "@/components/layout/Topbar";
import { useApp } from "@/context/AppContext";
import { formatINR } from "@/lib/format";
import { PackageX, Package } from "lucide-react";

export default function Accessories() {
  const { accessories } = useApp();

  return (
    <>
      <Topbar title="Accessories" breadcrumbs="Warehouse" subtitle={`${accessories.length} items`} />
      <div className="p-8" data-testid="accessories-page">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {accessories.map((a) => (
            <div key={a.id} data-testid={`accessory-${a.id}`} className="tf-card tf-card-hover p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 rounded-md bg-tf-goldSoft flex items-center justify-center">
                  <Package className="w-5 h-5 text-tf-gold" />
                </div>
                {a.lowStock && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-tf-danger text-white text-[10px] uppercase tracking-widest">
                    <PackageX className="w-3 h-3" /> Low
                  </span>
                )}
              </div>
              <div className="tf-eyebrow">{a.type}</div>
              <div className="font-medium text-tf-text mt-1">{a.name}</div>
              <div className="mt-4 flex items-end justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-tf-textMuted">Stock</div>
                  <div className="font-display text-xl">{a.stock}</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-widest text-tf-textMuted">Price</div>
                  <div className="font-display text-xl">{formatINR(a.price)}</div>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-tf-borderLight text-xs text-tf-textMuted truncate">
                {a.supplier}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

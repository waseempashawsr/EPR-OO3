import React, { useMemo, useState } from "react";
import Topbar from "@/components/layout/Topbar";
import { useApp } from "@/context/AppContext";
import { formatDate, formatINR, initials } from "@/lib/format";
import { motion, Reorder } from "framer-motion";
import { GripVertical, Clock, AlertTriangle } from "lucide-react";
import { toast } from "sonner";

const STAGE_COLORS = {
  "Received": "#6B6B6B",
  "Pattern Making": "#0288D1",
  "Cutting": "#B68D40",
  "Stitching": "#957332",
  "Trial": "#8E44AD",
  "Alteration": "#F57C00",
  "Pressing": "#00838F",
  "Quality Check": "#2E7D32",
  "Ready": "#1B5E20",
  "Delivered": "#121212",
};

export default function Production() {
  const { orders, productionStages, moveOrderStage } = useApp();
  const [board, setBoard] = useState(() => {
    const map = {};
    productionStages.forEach((s) => { map[s] = orders.filter((o) => o.stage === s).slice(0, 8); });
    return map;
  });

  const stats = useMemo(() => ({
    total: Object.values(board).reduce((s, arr) => s + arr.length, 0),
    urgent: orders.filter((o) => o.priority === "Rush").length,
    ready: (board["Ready"] || []).length,
  }), [board, orders]);

  const moveNext = (order, fromStage) => {
    const idx = productionStages.indexOf(fromStage);
    if (idx === productionStages.length - 1) return;
    const next = productionStages[idx + 1];
    setBoard((prev) => ({
      ...prev,
      [fromStage]: prev[fromStage].filter((o) => o.id !== order.id),
      [next]: [{ ...order, stage: next }, ...prev[next]],
    }));
    moveOrderStage(order.id, next);
    toast.success(`${order.id} → ${next}`);
  };

  return (
    <>
      <Topbar title="Production Board" breadcrumbs="Workflow" subtitle={`${stats.total} active jobs · ${stats.urgent} rush`} />
      <div className="p-8" data-testid="production-page">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6 max-w-2xl">
          <div className="tf-card p-4">
            <div className="tf-eyebrow">Active jobs</div>
            <div className="font-display text-2xl mt-1">{stats.total}</div>
          </div>
          <div className="tf-card p-4">
            <div className="tf-eyebrow">Rush orders</div>
            <div className="font-display text-2xl mt-1 text-tf-warning">{stats.urgent}</div>
          </div>
          <div className="tf-card p-4">
            <div className="tf-eyebrow">Ready for pickup</div>
            <div className="font-display text-2xl mt-1 text-tf-success">{stats.ready}</div>
          </div>
        </div>

        {/* Kanban */}
        <div className="flex gap-4 overflow-x-auto pb-6 tf-scroll-hide" data-testid="kanban-board">
          {productionStages.map((stage) => {
            const items = board[stage] || [];
            return (
              <div key={stage} className="w-[300px] shrink-0 rounded-xl p-3" style={{ background: "#F5F3EF" }}>
                <div className="flex items-center justify-between px-2 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ background: STAGE_COLORS[stage] }} />
                    <div className="text-sm font-medium text-tf-text">{stage}</div>
                  </div>
                  <span className="text-xs font-mono-tf text-tf-textMuted">{items.length}</span>
                </div>
                <Reorder.Group
                  values={items}
                  onReorder={(newOrder) => setBoard((prev) => ({ ...prev, [stage]: newOrder }))}
                  className="space-y-2 max-h-[70vh] overflow-y-auto tf-scroll-hide"
                >
                  {items.map((o) => (
                    <Reorder.Item
                      key={o.id}
                      value={o}
                      whileDrag={{ scale: 1.03, boxShadow: "0 20px 40px rgba(0,0,0,0.12)" }}
                      className="bg-white rounded-lg cursor-grab active:cursor-grabbing"
                      style={{ borderLeft: `3px solid ${STAGE_COLORS[stage]}` }}
                      data-testid={`kanban-card-${o.id}`}
                    >
                      <div className="p-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-[11px] text-tf-textMuted font-mono-tf">{o.id}</div>
                            <div className="text-sm font-medium truncate mt-0.5">{o.garment.name}</div>
                          </div>
                          <GripVertical className="w-3.5 h-3.5 text-tf-textMuted shrink-0 mt-1" />
                        </div>
                        <div className="flex items-center gap-2 mt-3">
                          <div className="w-6 h-6 rounded-full bg-tf-goldSoft text-[10px] text-tf-gold font-medium flex items-center justify-center">
                            {initials(o.customerName)}
                          </div>
                          <span className="text-xs text-tf-text truncate">{o.customerName}</span>
                        </div>
                        <div className="mt-3 flex items-center justify-between text-[11px] text-tf-textMuted">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {formatDate(o.deliveryAt, "day")}
                          </span>
                          {o.priority === "Rush" && (
                            <span className="inline-flex items-center gap-1 text-tf-warning">
                              <AlertTriangle className="w-3 h-3" /> Rush
                            </span>
                          )}
                        </div>
                        <button
                          data-testid={`move-next-${o.id}`}
                          onClick={() => moveNext(o, stage)}
                          className="mt-3 w-full text-[11px] py-1.5 rounded border border-tf-borderLight hover:border-tf-gold hover:text-tf-gold transition"
                        >
                          Move forward →
                        </button>
                      </div>
                    </Reorder.Item>
                  ))}
                  {items.length === 0 && (
                    <div className="text-xs text-tf-textMuted text-center py-8">Empty</div>
                  )}
                </Reorder.Group>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

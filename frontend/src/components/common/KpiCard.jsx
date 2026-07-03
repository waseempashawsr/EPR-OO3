import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function KpiCard({
  label,
  value,
  delta,
  hint,
  icon: Icon,
  accent = false,
  testId,
  index = 0,
}) {
  const positive = (delta ?? 0) >= 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4, ease: "easeOut" }}
      className="tf-card tf-card-hover p-5 group"
      data-testid={testId}
    >
      <div className="flex items-start justify-between mb-4">
        <span className="tf-eyebrow">{label}</span>
        {Icon && (
          <div
            className={`w-9 h-9 rounded-md flex items-center justify-center transition ${
              accent ? "bg-tf-goldSoft text-tf-gold" : "bg-tf-surfaceHover text-tf-text"
            }`}
          >
            <Icon className="w-[18px] h-[18px]" strokeWidth={1.75} />
          </div>
        )}
      </div>
      <div className="font-display text-[34px] leading-none tracking-tight text-tf-text">
        {value}
      </div>
      <div className="mt-3 flex items-center gap-2 text-xs">
        {delta !== undefined && (
          <span
            className={`inline-flex items-center gap-0.5 font-medium ${
              positive ? "text-tf-success" : "text-tf-danger"
            }`}
          >
            {positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {Math.abs(delta)}%
          </span>
        )}
        {hint && <span className="text-tf-textMuted">{hint}</span>}
      </div>
    </motion.div>
  );
}

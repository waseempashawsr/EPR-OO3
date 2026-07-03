export const formatINR = (value, opts = {}) => {
  const { compact = false, decimals = 0 } = opts;
  if (value === null || value === undefined || isNaN(value)) return "₹0";
  const num = Number(value);
  if (compact) {
    if (num >= 10000000)
      return `₹${(num / 10000000).toFixed(2).replace(/\.00$/, "")} Cr`;
    if (num >= 100000)
      return `₹${(num / 100000).toFixed(2).replace(/\.00$/, "")} L`;
    if (num >= 1000)
      return `₹${(num / 1000).toFixed(1).replace(/\.0$/, "")}K`;
  }
  return `₹${num.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
};

export const formatDate = (iso, style = "short") => {
  if (!iso) return "—";
  const d = new Date(iso);
  if (style === "long")
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  if (style === "day")
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const relativeTime = (iso) => {
  if (!iso) return "";
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return formatDate(iso, "short");
};

export const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");

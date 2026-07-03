import React, { useState } from "react";
import Topbar from "@/components/layout/Topbar";
import { useApp } from "@/context/AppContext";
import { formatDate } from "@/lib/format";
import { ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { motion } from "framer-motion";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function CalendarPage() {
  const { orders } = useApp();
  const [cursor, setCursor] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(new Date().toDateString());

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startWeekday = new Date(year, month, 1).getDay();

  const shift = (n) => setCursor(new Date(year, month + n, 1));

  const eventsOn = (day) => {
    const d = new Date(year, month, day).toDateString();
    return orders.filter((o) => new Date(o.deliveryAt).toDateString() === d);
  };

  const selectedEvents = orders
    .filter((o) => new Date(o.deliveryAt).toDateString() === selectedDay)
    .slice(0, 20);

  const today = new Date().toDateString();

  return (
    <>
      <Topbar title="Calendar" breadcrumbs="Planner" subtitle="Delivery & appointments" />
      <div className="p-8 grid lg:grid-cols-3 gap-6" data-testid="calendar-page">
        {/* Calendar grid */}
        <div className="lg:col-span-2 tf-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-2xl">
              {cursor.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
            </h3>
            <div className="flex gap-1">
              <button data-testid="cal-prev" onClick={() => shift(-1)} className="p-2 rounded-md border border-tf-borderLight hover:bg-tf-surfaceHover">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button data-testid="cal-today" onClick={() => { setCursor(new Date()); setSelectedDay(new Date().toDateString()); }} className="px-3 py-2 rounded-md border border-tf-borderLight text-xs hover:bg-tf-surfaceHover">
                Today
              </button>
              <button data-testid="cal-next" onClick={() => shift(1)} className="p-2 rounded-md border border-tf-borderLight hover:bg-tf-surfaceHover">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-2 text-center text-[10px] uppercase tracking-widest text-tf-textMuted mb-2">
            {WEEKDAYS.map((d) => <div key={d}>{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: startWeekday }).map((_, i) => <div key={"e" + i} />)}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const date = new Date(year, month, day);
              const isToday = date.toDateString() === today;
              const isSelected = date.toDateString() === selectedDay;
              const events = eventsOn(day);
              return (
                <motion.button
                  key={day}
                  data-testid={`cal-day-${day}`}
                  onClick={() => setSelectedDay(date.toDateString())}
                  whileHover={{ scale: 1.02 }}
                  className={`aspect-square p-2 rounded-lg text-left border transition ${
                    isSelected ? "border-tf-gold bg-tf-goldSoft" :
                    isToday ? "border-tf-text" :
                    "border-tf-borderLight hover:bg-tf-surfaceHover"
                  }`}
                >
                  <div className={`text-sm font-medium ${isToday ? "text-tf-gold" : "text-tf-text"}`}>{day}</div>
                  {events.length > 0 && (
                    <div className="mt-1 flex flex-wrap gap-0.5">
                      {events.slice(0, 3).map((e, idx) => (
                        <span key={idx} className="w-1.5 h-1.5 rounded-full bg-tf-gold" />
                      ))}
                      {events.length > 3 && <span className="text-[9px] text-tf-textMuted">+{events.length - 3}</span>}
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Events */}
        <div className="tf-card p-6">
          <div className="tf-eyebrow">Selected day</div>
          <h3 className="font-display text-xl mt-1">{new Date(selectedDay).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}</h3>
          <div className="text-xs text-tf-textMuted mt-1">{selectedEvents.length} deliveries scheduled</div>
          <div className="mt-6 space-y-3 max-h-[500px] overflow-y-auto">
            {selectedEvents.length === 0 && <div className="text-sm text-tf-textMuted py-6 text-center">No events on this day.</div>}
            {selectedEvents.map((o) => (
              <div key={o.id} className="p-3 rounded-md border border-tf-borderLight">
                <div className="flex items-center gap-2 text-xs text-tf-textMuted">
                  <Clock className="w-3 h-3" />
                  {new Date(o.deliveryAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
                </div>
                <div className="mt-1 text-sm font-medium">{o.garment.name} · {o.customerName}</div>
                <div className="text-xs text-tf-textMuted font-mono-tf mt-0.5">{o.id}</div>
                <span className="mt-2 inline-block text-[10px] px-2 py-0.5 rounded-full bg-tf-goldSoft text-tf-gold">{o.stage}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

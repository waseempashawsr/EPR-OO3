import React, { useState, useMemo } from "react";
import Topbar from "@/components/layout/Topbar";
import { useApp } from "@/context/AppContext";
import { STYLE_OPTIONS } from "@/mock/data";
import { formatINR, initials } from "@/lib/format";
import {
  Check, ChevronLeft, ChevronRight, Search, UserPlus, Sparkles, PartyPopper,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const STEPS = [
  { id: 1, title: "Customer", hint: "Who is this order for?" },
  { id: 2, title: "Garment", hint: "Choose the piece" },
  { id: 3, title: "Fabric", hint: "Select from library" },
  { id: 4, title: "Measurements", hint: "Precision fitting" },
  { id: 5, title: "Style", hint: "Bespoke configurator" },
  { id: 6, title: "Review", hint: "Confirm & generate" },
];

const STYLE_KEYS = [
  { key: "collars", label: "Collar" },
  { key: "cuffs", label: "Cuff" },
  { key: "lapels", label: "Lapel" },
  { key: "buttons", label: "Buttons" },
  { key: "pockets", label: "Pockets" },
  { key: "pleats", label: "Pleats" },
  { key: "vents", label: "Vents" },
  { key: "embroidery", label: "Embroidery" },
  { key: "contrastFabric", label: "Contrast Fabric" },
];

export default function NewOrder() {
  const { customers, fabrics, garments, measurementFields, addCustomer, addOrder } = useApp();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [customer, setCustomer] = useState(null);
  const [newCustomer, setNewCustomer] = useState({ name: "", phone: "", email: "", city: "" });
  const [garment, setGarment] = useState(null);
  const [fabric, setFabric] = useState(null);
  const [meters, setMeters] = useState(2.5);
  const [customerQuery, setCustomerQuery] = useState("");
  const [fabricQuery, setFabricQuery] = useState("");
  const [measurements, setMeasurements] = useState(() =>
    Object.fromEntries(measurementFields.map((f) => [f.key, ""]))
  );
  const [style, setStyle] = useState({});
  const [deliveryDate, setDeliveryDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().slice(0, 10);
  });
  const [advance, setAdvance] = useState(0);
  const [success, setSuccess] = useState(null);

  const filteredCustomers = useMemo(() =>
    customers.filter((c) =>
      c.name.toLowerCase().includes(customerQuery.toLowerCase()) ||
      c.phone.includes(customerQuery)
    ).slice(0, 8), [customers, customerQuery]);

  const filteredFabrics = useMemo(() =>
    fabrics.filter((f) =>
      f.name.toLowerCase().includes(fabricQuery.toLowerCase()) ||
      f.brand.toLowerCase().includes(fabricQuery.toLowerCase()) ||
      f.color.name.toLowerCase().includes(fabricQuery.toLowerCase())
    ).slice(0, 12), [fabrics, fabricQuery]);

  const totalPrice = useMemo(() => {
    if (!garment || !fabric) return 0;
    return Math.round(meters * fabric.pricePerMeter) + garment.base;
  }, [garment, fabric, meters]);

  const canProceed =
    (step === 1 && customer) ||
    (step === 2 && garment) ||
    (step === 3 && fabric) ||
    (step === 4) ||
    (step === 5) ||
    (step === 6);

  const submit = () => {
    const order = addOrder({
      customerId: customer.id,
      customerName: customer.name,
      customerAvatar: customer.avatar,
      garment,
      fabric,
      meters,
      occasion: "Custom",
      price: totalPrice,
      advance: Number(advance) || 0,
      balance: totalPrice - (Number(advance) || 0),
      tailor: { name: "Auto-assigned" },
      deliveryAt: new Date(deliveryDate).toISOString(),
      priority: "Standard",
      style,
      measurements,
    });
    setSuccess(order);
    toast.success(`Order ${order.id} created`, { description: `${customer.name} · ${garment.name}` });
  };

  const createNew = () => {
    if (!newCustomer.name || !newCustomer.phone) {
      toast.error("Name and phone are required");
      return;
    }
    const c = addCustomer(newCustomer);
    setCustomer(c);
    setNewCustomer({ name: "", phone: "", email: "", city: "" });
    toast.success(`${c.name} added to customers`);
  };

  return (
    <>
      <Topbar
        title="New Bespoke Order"
        breadcrumbs="Orders / New"
        subtitle="6-step guided flow"
        actions={
          <button
            data-testid="cancel-order"
            onClick={() => navigate("/")}
            className="px-4 py-2 rounded-md border border-tf-borderLight text-sm hover:bg-tf-surfaceHover"
          >
            Cancel
          </button>
        }
      />
      <div className="p-8" data-testid="new-order-page">
        {/* Stepper */}
        <div className="tf-card px-6 py-5 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto tf-scroll-hide">
            {STEPS.map((s, i) => {
              const done = step > s.id;
              const active = step === s.id;
              return (
                <React.Fragment key={s.id}>
                  <button
                    data-testid={`step-${s.id}`}
                    onClick={() => step > s.id && setStep(s.id)}
                    className="flex items-center gap-3 shrink-0"
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition ${
                        done
                          ? "bg-tf-text text-white"
                          : active
                            ? "bg-tf-gold text-white ring-4 ring-tf-goldSoft"
                            : "bg-tf-surfaceHover text-tf-textMuted"
                      }`}
                    >
                      {done ? <Check className="w-4 h-4" /> : s.id}
                    </div>
                    <div className="text-left hidden md:block">
                      <div className={`text-sm font-medium ${active || done ? "text-tf-text" : "text-tf-textMuted"}`}>{s.title}</div>
                      <div className="text-[10px] uppercase tracking-widest text-tf-textMuted">{s.hint}</div>
                    </div>
                  </button>
                  {i < STEPS.length - 1 && (
                    <div className={`flex-1 min-w-8 h-px ${done ? "bg-tf-text" : "bg-tf-borderLight"}`} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            {/* STEP 1 */}
            {step === 1 && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="tf-card p-6">
                  <h3 className="font-display text-xl mb-1">Select existing customer</h3>
                  <p className="text-xs text-tf-textMuted mb-4">Search from {customers.length} clients on file</p>
                  <div className="flex items-center gap-2 px-3.5 py-2 rounded-md bg-tf-workspace border border-tf-borderLight mb-3">
                    <Search className="w-4 h-4 text-tf-textMuted" />
                    <input
                      data-testid="wizard-customer-search"
                      value={customerQuery}
                      onChange={(e) => setCustomerQuery(e.target.value)}
                      placeholder="Search by name or phone…"
                      className="bg-transparent outline-none flex-1 text-sm"
                    />
                  </div>
                  <div className="space-y-1.5 max-h-[400px] overflow-y-auto">
                    {filteredCustomers.map((c) => (
                      <button
                        key={c.id}
                        data-testid={`wizard-customer-${c.id}`}
                        onClick={() => setCustomer(c)}
                        className={`w-full text-left flex items-center gap-3 p-3 rounded-md border transition ${
                          customer?.id === c.id
                            ? "border-tf-gold bg-tf-goldSoft"
                            : "border-tf-borderLight hover:bg-tf-surfaceHover"
                        }`}
                      >
                        <img src={c.avatar} className="w-9 h-9 rounded-full object-cover" alt="" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium truncate">{c.name}</div>
                          <div className="text-xs text-tf-textMuted">{c.phone} · {c.city}</div>
                        </div>
                        {customer?.id === c.id && <Check className="w-4 h-4 text-tf-gold" />}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="tf-card p-6">
                  <h3 className="font-display text-xl mb-1 flex items-center gap-2">
                    <UserPlus className="w-5 h-5 text-tf-gold" /> Add new customer
                  </h3>
                  <p className="text-xs text-tf-textMuted mb-4">Create a fresh profile</p>
                  <div className="space-y-3">
                    {[
                      { k: "name", label: "Full name", testId: "new-cust-name" },
                      { k: "phone", label: "Phone", testId: "new-cust-phone" },
                      { k: "email", label: "Email", testId: "new-cust-email" },
                      { k: "city", label: "City", testId: "new-cust-city" },
                    ].map((f) => (
                      <div key={f.k}>
                        <label className="tf-eyebrow">{f.label}</label>
                        <input
                          data-testid={f.testId}
                          value={newCustomer[f.k]}
                          onChange={(e) => setNewCustomer({ ...newCustomer, [f.k]: e.target.value })}
                          className="mt-1 w-full px-3 py-2 rounded-md border border-tf-borderLight bg-white text-sm outline-none focus:border-tf-gold"
                        />
                      </div>
                    ))}
                    <button
                      data-testid="create-customer-btn"
                      onClick={createNew}
                      className="w-full tf-gold-btn py-2.5 rounded-md text-sm font-medium mt-2"
                    >
                      Create customer
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                {garments.map((g) => (
                  <button
                    key={g.id}
                    data-testid={`garment-${g.id}`}
                    onClick={() => setGarment(g)}
                    className={`tf-card p-6 text-left transition group ${
                      garment?.id === g.id ? "ring-2 ring-tf-gold border-tf-gold" : "tf-card-hover"
                    }`}
                  >
                    <div className="text-5xl mb-4">{g.icon}</div>
                    <div className="font-display text-xl mb-1">{g.name}</div>
                    <div className="text-xs text-tf-textMuted">Starting from</div>
                    <div className="font-display text-lg mt-1">{formatINR(g.base)}</div>
                  </button>
                ))}
              </div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-2 px-3.5 py-2 rounded-md bg-white border border-tf-borderLight flex-1 max-w-md">
                    <Search className="w-4 h-4 text-tf-textMuted" />
                    <input
                      data-testid="wizard-fabric-search"
                      value={fabricQuery}
                      onChange={(e) => setFabricQuery(e.target.value)}
                      placeholder="Search fabrics…"
                      className="bg-transparent outline-none flex-1 text-sm"
                    />
                  </div>
                  {fabric && (
                    <div className="ml-auto flex items-center gap-2 text-sm">
                      <label className="tf-eyebrow">Meters</label>
                      <input
                        data-testid="fabric-meters"
                        type="number"
                        step="0.1"
                        value={meters}
                        onChange={(e) => setMeters(parseFloat(e.target.value) || 0)}
                        className="w-24 px-3 py-1.5 rounded-md border border-tf-borderLight text-sm outline-none focus:border-tf-gold"
                      />
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {filteredFabrics.map((f) => (
                    <button
                      key={f.id}
                      data-testid={`wizard-fabric-${f.id}`}
                      onClick={() => setFabric(f)}
                      className={`tf-card overflow-hidden text-left transition ${
                        fabric?.id === f.id ? "ring-2 ring-tf-gold border-tf-gold" : "tf-card-hover"
                      }`}
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-tf-surfaceHover relative">
                        <img src={f.image} className="w-full h-full object-cover" alt={f.name} loading="lazy" />
                        <div className="absolute bottom-2 right-2 w-5 h-5 rounded-full border-2 border-white" style={{ background: f.color.hex }} />
                      </div>
                      <div className="p-3">
                        <div className="text-[10px] uppercase tracking-widest text-tf-textMuted">{f.brand}</div>
                        <div className="text-sm font-medium truncate">{f.name}</div>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs text-tf-textMuted">{f.stockMeters}m stock</span>
                          <span className="font-display">{formatINR(f.pricePerMeter)}</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 4 */}
            {step === 4 && (
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 tf-card p-6">
                  <h3 className="font-display text-xl mb-4">Enter measurements</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {measurementFields.map((f) => (
                      <div key={f.key}>
                        <label className="tf-eyebrow">{f.label}</label>
                        <div className="mt-1 flex items-center gap-2 border border-tf-borderLight rounded-md focus-within:border-tf-gold overflow-hidden">
                          <input
                            data-testid={`meas-${f.key}`}
                            type="number"
                            step="0.25"
                            value={measurements[f.key]}
                            onChange={(e) => setMeasurements({ ...measurements, [f.key]: e.target.value })}
                            className="flex-1 min-w-0 px-3 py-2 bg-white text-sm outline-none"
                            placeholder="0.0"
                          />
                          <span className="px-3 text-xs text-tf-textMuted bg-tf-surfaceHover self-stretch flex items-center">{f.unit}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="tf-card p-6 flex flex-col items-center text-center">
                  <div className="tf-eyebrow mb-3">Reference</div>
                  <svg viewBox="0 0 100 200" className="w-32 h-64 text-tf-gold">
                    <circle cx="50" cy="20" r="12" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M30 40 L70 40 L80 90 L70 130 L60 190 L52 190 L50 140 L48 190 L40 190 L30 130 L20 90 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    <line x1="30" y1="55" x2="15" y2="110" stroke="currentColor" strokeWidth="1.5" />
                    <line x1="70" y1="55" x2="85" y2="110" stroke="currentColor" strokeWidth="1.5" />
                    <line x1="20" y1="55" x2="80" y2="55" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" />
                    <line x1="25" y1="90" x2="75" y2="90" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" />
                    <line x1="30" y1="130" x2="70" y2="130" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" />
                  </svg>
                  <p className="text-xs text-tf-textMuted mt-3">Use tape gently. Do not compress fabric.</p>
                </div>
              </div>
            )}

            {/* STEP 5 */}
            {step === 5 && (
              <div className="space-y-8">
                {STYLE_KEYS.map((sk) => {
                  const options = STYLE_OPTIONS[sk.key] || [];
                  const val = style[sk.key];
                  return (
                    <div key={sk.key}>
                      <div className="flex items-center gap-2 mb-3">
                        <Sparkles className="w-4 h-4 text-tf-gold" />
                        <h4 className="font-display text-lg">{sk.label}</h4>
                        {val && <span className="text-xs text-tf-textMuted">· {options.find((o) => o.id === val)?.name}</span>}
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
                        {options.map((opt) => (
                          <button
                            key={opt.id}
                            data-testid={`style-${sk.key}-${opt.id}`}
                            onClick={() => setStyle({ ...style, [sk.key]: opt.id })}
                            className={`tf-card overflow-hidden text-left transition ${
                              val === opt.id ? "ring-2 ring-tf-gold border-tf-gold" : "tf-card-hover"
                            }`}
                          >
                            <div className="aspect-square bg-tf-surfaceHover overflow-hidden">
                              {opt.img ? (
                                <img src={opt.img} className="w-full h-full object-cover" alt={opt.name} loading="lazy" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-tf-textMuted text-xs">None</div>
                              )}
                            </div>
                            <div className="px-3 py-2 text-xs font-medium">{opt.name}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* STEP 6 */}
            {step === 6 && (
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 tf-card p-8">
                  <h3 className="font-display text-2xl mb-6">Order Summary</h3>
                  <div className="space-y-5">
                    <SummaryRow label="Customer">
                      {customer && (
                        <div className="flex items-center gap-3">
                          <img src={customer.avatar} className="w-8 h-8 rounded-full object-cover" alt="" />
                          <div>
                            <div className="font-medium">{customer.name}</div>
                            <div className="text-xs text-tf-textMuted">{customer.phone}</div>
                          </div>
                        </div>
                      )}
                    </SummaryRow>
                    <SummaryRow label="Garment">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{garment?.icon}</span>
                        <span className="font-medium">{garment?.name}</span>
                      </div>
                    </SummaryRow>
                    <SummaryRow label="Fabric">
                      {fabric && (
                        <div className="flex items-center gap-3">
                          <img src={fabric.image} className="w-10 h-10 rounded-md object-cover" alt="" />
                          <div>
                            <div className="font-medium">{fabric.name}</div>
                            <div className="text-xs text-tf-textMuted">{fabric.brand} · {meters}m @ {formatINR(fabric.pricePerMeter)}/m</div>
                          </div>
                        </div>
                      )}
                    </SummaryRow>
                    <SummaryRow label="Styling">
                      <div className="flex flex-wrap gap-1.5">
                        {Object.entries(style).map(([k, v]) => (
                          <span key={k} className="px-2 py-0.5 text-[11px] rounded-full bg-tf-goldSoft text-tf-gold">
                            {STYLE_OPTIONS[k]?.find((o) => o.id === v)?.name}
                          </span>
                        ))}
                        {Object.keys(style).length === 0 && <span className="text-xs text-tf-textMuted">Default styling</span>}
                      </div>
                    </SummaryRow>
                    <SummaryRow label="Delivery Date">
                      <input
                        data-testid="delivery-date"
                        type="date"
                        value={deliveryDate}
                        onChange={(e) => setDeliveryDate(e.target.value)}
                        className="px-3 py-2 rounded-md border border-tf-borderLight text-sm outline-none focus:border-tf-gold"
                      />
                    </SummaryRow>
                  </div>
                </div>

                <div className="tf-card p-8 h-fit">
                  <div className="tf-eyebrow">Total</div>
                  <div className="font-display text-4xl mt-1">{formatINR(totalPrice)}</div>
                  <div className="mt-6 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-tf-textMuted">Fabric ({meters}m)</span>
                      <span>{formatINR((fabric?.pricePerMeter || 0) * meters)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-tf-textMuted">Stitching</span>
                      <span>{formatINR(garment?.base || 0)}</span>
                    </div>
                    <div className="h-px bg-tf-borderLight my-3" />
                    <label className="tf-eyebrow">Advance</label>
                    <input
                      data-testid="advance-amount"
                      type="number"
                      value={advance}
                      onChange={(e) => setAdvance(e.target.value)}
                      placeholder="0"
                      className="w-full px-3 py-2 rounded-md border border-tf-borderLight text-sm outline-none focus:border-tf-gold"
                    />
                    <div className="flex justify-between text-sm pt-2">
                      <span className="text-tf-textMuted">Balance</span>
                      <span className="font-medium">{formatINR(totalPrice - (Number(advance) || 0))}</span>
                    </div>
                  </div>
                  <button
                    data-testid="generate-order-btn"
                    onClick={submit}
                    disabled={!customer || !garment || !fabric}
                    className="w-full tf-gold-btn mt-6 py-3 rounded-md text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Generate Order
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Footer nav */}
        <div className="flex items-center justify-between mt-8">
          <button
            data-testid="wizard-back"
            disabled={step === 1}
            onClick={() => setStep(step - 1)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-tf-borderLight text-sm hover:bg-tf-surfaceHover disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>
          <div className="text-xs text-tf-textMuted">Step {step} of {STEPS.length}</div>
          {step < 6 ? (
            <button
              data-testid="wizard-next"
              disabled={!canProceed}
              onClick={() => setStep(step + 1)}
              className="tf-gold-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium disabled:opacity-40"
            >
              Continue <ChevronRight className="w-4 h-4" />
            </button>
          ) : <div className="w-24" />}
        </div>
      </div>

      {/* Success modal */}
      <AnimatePresence>
        {success && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur z-50" />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              data-testid="order-success-modal"
            >
              <div className="tf-card p-10 max-w-md w-full text-center">
                <motion.div
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="w-16 h-16 rounded-full bg-tf-goldSoft flex items-center justify-center mx-auto mb-4"
                >
                  <PartyPopper className="w-8 h-8 text-tf-gold" />
                </motion.div>
                <h3 className="font-display text-2xl">Order Confirmed</h3>
                <p className="text-sm text-tf-textMuted mt-2">
                  <span className="font-mono-tf">{success.id}</span> · {success.customerName}
                </p>
                <div className="mt-6 flex gap-2">
                  <button
                    data-testid="view-production"
                    onClick={() => navigate("/production")}
                    className="flex-1 tf-gold-btn py-2.5 rounded-md text-sm font-medium"
                  >
                    View Production Board
                  </button>
                  <button
                    data-testid="dismiss-success"
                    onClick={() => { setSuccess(null); setStep(1); setCustomer(null); setGarment(null); setFabric(null); setStyle({}); }}
                    className="flex-1 px-4 py-2.5 rounded-md border border-tf-borderLight text-sm"
                  >
                    New Order
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function SummaryRow({ label, children }) {
  return (
    <div className="flex items-start gap-6 pb-5 border-b border-tf-borderLight last:border-0 last:pb-0">
      <div className="tf-eyebrow w-32 shrink-0 pt-1">{label}</div>
      <div className="flex-1 min-w-0">{children}</div>
    </div>
  );
}

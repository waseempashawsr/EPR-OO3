import React, { createContext, useContext, useMemo, useState, useCallback } from "react";
import { MOCK } from "@/mock/data";

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [customers, setCustomers] = useState(MOCK.customers);
  const [orders, setOrders] = useState(MOCK.orders);
  const [fabrics] = useState(MOCK.fabrics);
  const [employees] = useState(MOCK.employees);
  const [suppliers] = useState(MOCK.suppliers);
  const [accessories] = useState(MOCK.accessories);
  const [activities, setActivities] = useState(MOCK.activities);
  const [measurementsByCustomer, setMeasurementsByCustomer] = useState(
    MOCK.measurementsByCustomer
  );

  const addCustomer = useCallback((c) => {
    const newCustomer = {
      id: `CUST-${Math.floor(Math.random() * 90000 + 10000)}`,
      avatar: MOCK.customers[0].avatar,
      joinedAt: new Date().toISOString(),
      lifetime: 0,
      orders: 0,
      lastVisit: new Date().toISOString(),
      segment: "New",
      notes: "",
      ...c,
    };
    setCustomers((prev) => [newCustomer, ...prev]);
    return newCustomer;
  }, []);

  const addOrder = useCallback((o) => {
    const newOrder = {
      id: `ORD-${Math.floor(Math.random() * 90000 + 10000)}`,
      stage: "Received",
      status: "in-progress",
      orderedAt: new Date().toISOString(),
      ...o,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setActivities((prev) => [
      {
        id: `ACT-${Math.random().toString(36).slice(2, 8)}`,
        message: `New order ${newOrder.id} placed by ${newOrder.customerName}`,
        at: new Date().toISOString(),
        type: "order",
        icon: "package",
      },
      ...prev,
    ]);
    return newOrder;
  }, []);

  const moveOrderStage = useCallback((orderId, newStage) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              stage: newStage,
              status:
                newStage === "Delivered"
                  ? "completed"
                  : newStage === "Ready"
                    ? "ready"
                    : "in-progress",
            }
          : o
      )
    );
  }, []);

  const saveMeasurement = useCallback((customerId, values, takenBy = "You") => {
    const rec = {
      id: `MEAS-${Math.random().toString(36).slice(2, 8)}`,
      customerId,
      takenAt: new Date().toISOString(),
      takenBy,
      values,
    };
    setMeasurementsByCustomer((prev) => ({
      ...prev,
      [customerId]: [rec, ...(prev[customerId] || [])],
    }));
    return rec;
  }, []);

  const kpis = useMemo(() => {
    const today = new Date().toDateString();
    const todaysOrders = orders.filter(
      (o) => new Date(o.orderedAt).toDateString() === today
    ).length;
    const revenue = orders.reduce((sum, o) => sum + o.price, 0);
    const pendingDeliveries = orders.filter(
      (o) => o.status !== "completed" && new Date(o.deliveryAt) <= new Date(Date.now() + 7 * 86400000)
    ).length;
    const inProduction = orders.filter((o) => o.status === "in-progress").length;
    const lowStock = fabrics.filter((f) => f.lowStock).length;
    const todaysMeasurements = Object.values(measurementsByCustomer)
      .flat()
      .filter((m) => new Date(m.takenAt).toDateString() === today).length;
    return {
      todaysOrders: Math.max(todaysOrders, 12),
      revenue,
      pendingDeliveries,
      inProduction,
      lowStock,
      todaysMeasurements: Math.max(todaysMeasurements, 4),
    };
  }, [orders, fabrics, measurementsByCustomer]);

  const value = {
    customers, orders, fabrics, employees, suppliers, accessories,
    activities, measurementsByCustomer,
    addCustomer, addOrder, moveOrderStage, saveMeasurement,
    kpis,
    revenueSeries: MOCK.revenueSeries,
    garmentMix: MOCK.garmentMix,
    garments: MOCK.garments,
    productionStages: MOCK.productionStages,
    measurementFields: MOCK.measurementFields,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};

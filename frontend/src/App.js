import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppShell from "@/components/layout/AppShell";
import { AppProvider } from "@/context/AppContext";
import Dashboard from "@/pages/Dashboard";
import Customers from "@/pages/Customers";
import NewOrder from "@/pages/NewOrder";
import FabricInventory from "@/pages/FabricInventory";
import Accessories from "@/pages/Accessories";
import Measurements from "@/pages/Measurements";
import StyleConfigurator from "@/pages/StyleConfigurator";
import Production from "@/pages/Production";
import CalendarPage from "@/pages/Calendar";
import Reports from "@/pages/Reports";
import Settings from "@/pages/Settings";

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppShell>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/orders/new" element={<NewOrder />} />
            <Route path="/fabrics" element={<FabricInventory />} />
            <Route path="/accessories" element={<Accessories />} />
            <Route path="/measurements" element={<Measurements />} />
            <Route path="/style-configurator" element={<StyleConfigurator />} />
            <Route path="/production" element={<Production />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </AppShell>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;

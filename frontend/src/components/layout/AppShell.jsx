import React from "react";
import Sidebar from "@/components/layout/Sidebar";
import { Toaster } from "sonner";

export default function AppShell({ children }) {
  return (
    <div className="min-h-screen flex bg-tf-workspace text-tf-text">
      <Sidebar />
      <main className="flex-1 min-w-0 flex flex-col">
        {children}
      </main>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#121212",
            color: "#fff",
            border: "1px solid #2A2A2A",
            fontFamily: "Outfit, sans-serif",
          },
        }}
      />
    </div>
  );
}

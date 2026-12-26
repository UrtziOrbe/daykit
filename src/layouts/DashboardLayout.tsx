import Sidebar from "../components/Sidebar";
import type { ReactNode } from "react";
import "./DashboardLayout.css";

type DashboardLayoutProps = {
  children: ReactNode;
};

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-layout__main">
        {children}
      </main>
    </div>
  );
}
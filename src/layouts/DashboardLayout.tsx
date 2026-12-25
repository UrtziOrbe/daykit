import Sidebar from "../components/Sidebar";
import type { ReactNode } from "react";


type DashboardLayoutProps = {
  children: ReactNode;
};

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  return (
    <>
      <Sidebar />
      <main>
        {children}
      </main>
    </>
  );
}

import "../globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata = {
  title: "ABC Phone Book – Dashboard",
  description: "Employee Contact Management System",
};

export default function AppLayout({ children }) {
  return (
    <>
      <Sidebar />
      <main className="main">{children}</main>
    </>
  );
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard",    icon: "🏠", label: "Dashboard"   },
  { href: "/employees",    icon: "👤", label: "Employees"   },
  { href: "/departments",  icon: "🏢", label: "Departments" },
  { href: "/positions",    icon: "🪑", label: "Positions"   },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h1>📋 ABC Phone Book</h1>
        <p>Employee Directory</p>
      </div>
      <nav>
        {links.map(({ href, icon, label }) => (
          <Link
            key={href}
            href={href}
            className={pathname === href ? "active" : ""}
          >
            <span className="icon">{icon}</span>
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

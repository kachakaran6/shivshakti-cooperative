/* eslint-disable @next/next/no-html-link-for-pages */
"use client";

import { useUI } from "@/app/ui-context";
import {
  Home,
  IndianRupee,
  //   Users,
  FileText,
  //   Settings,
  Building,
} from "lucide-react";

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen } = useUI();

  const menu = [
    { label: "Dashboard", icon: Home, href: "/" },
    // { label: "Pending Payments", icon: IndianRupee, href: "/pending" },
    { label: "Completed Payments", icon: IndianRupee, href: "/payments" },
    { label: "Generate Receipt", icon: FileText, href: "/receipt/new" },
    { label: "Flats", icon: Building, href: "/flats" },
    // { label: "Members", icon: Users, href: "/members" },
    // { label: "Settings", icon: Settings, href: "/settings" },
  ];

  return (
    <>
      {/* Overlay (mobile) */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
        />
      )}

      <aside
        className={`
          fixed md:static z-50
          w-64 min-h-screen p-5
          bg-white text-gray-900
          dark:bg-gray-900 dark:text-white
          border-r border-gray-200 dark:border-gray-800
          transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <h1 className="text-xl font-bold mb-8">Society Admin</h1>

        <nav className="space-y-2">
          {menu.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className="
        flex items-center gap-3 px-3 py-2 rounded-md
        transition-colors
        text-gray-700 dark:text-gray-300
        hover:bg-muted
        hover:text-blue-600 dark:hover:text-blue-400
      "
            >
              <item.icon className="h-5 w-5 shrink-0" />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </aside>
    </>
  );
}

"use client";
import { ThemeToggle } from "../ThemeToggle";
import { useUI } from "@/app/ui-context";

export default function Header() {
  const { setSidebarOpen } = useUI();

  return (
    <header
      className="bg-white dark:bg-gray-800 shadow
                       px-4 sm:px-6 py-4
                       flex justify-between items-center"
    >
      <div className="flex items-center gap-3">
        {/* Hamburger (mobile only) */}
        <button
          onClick={() => setSidebarOpen(true)}
          className="md:hidden text-2xl dark:text-white"
        >
          ☰
        </button>

        <h2 className="font-semibold text-lg dark:text-white">
          Maintenance Management
        </h2>
      </div>

      <div className="flex items-center gap-3">
        <ThemeToggle />
        {/* <button className="text-red-500 font-medium">Logout</button> */}
      </div>
    </header>
  );
}

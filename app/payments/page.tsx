"use client";

import { useState } from "react";
import PaymentTable from "@/components/PaymentTable";
import { allPayments } from "@/data/mockData";
import PageContainer from "@/components/PageContainer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Filter, Search } from "lucide-react";

export default function PaymentsPage() {
  const [status, setStatus] = useState<"pending" | "completed">("pending");
  const [search, setSearch] = useState("");
  const [wing, setWing] = useState("all");
  const [sort, setSort] = useState("month");

  // 1️⃣ Filter by status
  let filtered = allPayments.filter((p) => p.status === status);

  // 2️⃣ Search by owner / flat
  filtered = filtered.filter((p) =>
    `${p.owner} ${p.flat}`.toLowerCase().includes(search.toLowerCase()),
  );

  // 3️⃣ Filter by wing
  if (wing !== "all") {
    filtered = filtered.filter((p) => p.wing === wing);
  }

  // 4️⃣ Sort
  filtered = [...filtered].sort((a, b) => {
    if (sort === "amount") return b.amount - a.amount;
    return a.month.localeCompare(b.month);
  });

  return (
    <PageContainer title="Payment">
      <div className="flex-1 w-full min-h-full">
        <div className="px-2 py-2 md:px-2">
          {/* Heading */}
          {/* <h1 className="text-2xl font-bold mb-4">Payments</h1> */}

          <div className="mb-6 space-y-3">
            {/* 🔹 MOBILE CONTROLS */}
            <div className="flex items-center gap-2 md:hidden">
              {/* Status Toggle (compact) */}
              <div className="flex rounded-md border border-border overflow-hidden">
                <Button
                  size="sm"
                  variant={status === "pending" ? "default" : "ghost"}
                  className="rounded-none h-9 px-3 text-xs"
                  onClick={() => setStatus("pending")}
                >
                  Pending
                </Button>

                <Button
                  size="sm"
                  variant={status === "completed" ? "default" : "ghost"}
                  className="rounded-none h-9 px-3 text-xs"
                  onClick={() => setStatus("completed")}
                >
                  Completed
                </Button>
              </div>

              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search"
                  className="h-9 pl-8 text-xs"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {/* Filters */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="icon" variant="outline" className="h-9 w-9">
                    <Filter className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent className="w-48 p-3 space-y-2">
                  <select
                    className="input h-9 text-xs"
                    value={wing}
                    onChange={(e) => setWing(e.target.value)}
                  >
                    <option value="all">All Wings</option>
                    <option value="A">Wing A</option>
                    <option value="B">Wing B</option>
                    <option value="C">Wing C</option>
                  </select>

                  <select
                    className="input h-9 text-xs"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                  >
                    <option value="month">By Month</option>
                    <option value="amount">By Amount</option>
                  </select>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* 🔹 DESKTOP CONTROLS (your existing UI) */}
            <div className="hidden md:flex flex-wrap gap-3 items-center">
              <div className="flex gap-2">
                <Button
                  variant={status === "pending" ? "default" : "secondary"}
                  onClick={() => setStatus("pending")}
                >
                  Pending
                </Button>

                <Button
                  variant={status === "completed" ? "default" : "secondary"}
                  onClick={() => setStatus("completed")}
                >
                  Completed
                </Button>
              </div>

              <Input
                className="max-w-xs"
                placeholder="Search owner or flat"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                className="input max-w-xs"
                value={wing}
                onChange={(e) => setWing(e.target.value)}
              >
                <option value="all">All Wings</option>
                <option value="A">Wing A</option>
                <option value="B">Wing B</option>
                <option value="C">Wing C</option>
              </select>

              <select
                className="input max-w-xs"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="month">Sort by Month</option>
                <option value="amount">Sort by Amount</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <PaymentTable data={filtered} showAction={status === "pending"} />
        </div>
      </div>
    </PageContainer>
  );
}

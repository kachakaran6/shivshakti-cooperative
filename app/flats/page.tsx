/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { members as mockMembers } from "@/data/members";
import MemberTable from "@/components/MemberTable";
import MemberForm from "@/components/MemberForm";

export default function FlatsPage() {
  const [data, setData] = useState(mockMembers);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);

  const handleSave = (member: any) => {
    if (editing) {
      setData(data.map((d) => (d.id === editing.id ? { ...d, ...member } : d)));
    } else {
      setData([...data, { ...member, id: Date.now() }]);
    }
    setOpen(false);
    setEditing(null);
  };

  const handleDelete = (id: number) => {
    if (confirm("Delete this member?"))
      setData(data.filter((d) => d.id !== id));
  };

  return (
    <div className="relative">
      <h1 className="text-2xl font-bold mb-6">Flats / Members</h1>

      <MemberTable
        data={data}
        onEdit={(m) => {
          setEditing(m);
          setOpen(true);
        }}
        onDelete={handleDelete}
      />

      {/* Floating Add Button */}
      <button
        onClick={() => {
          setEditing(null);
          setOpen(true);
        }}
        className="fixed bottom-6 right-6
                   bg-blue-600 hover:bg-blue-700
                   text-white w-14 h-14 rounded-full
                   text-3xl shadow-lg"
      >
        +
      </button>

      <MemberForm
        open={open}
        onClose={() => setOpen(false)}
        onSave={handleSave}
        initialData={editing}
      />
    </div>
  );
}

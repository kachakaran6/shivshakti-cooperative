/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";

export default function MemberForm({
  open,
  onClose,
  onSave,
  initialData,
}: any) {
  const [form, setForm] = useState({
    wing: "",
    flat: "",
    owner: "",
    phone: "",
  });

  useEffect(() => {
    if (initialData) setForm(initialData);
  }, [initialData]);

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />

      <div
        className="fixed right-0 top-0 h-full w-full sm:w-96
                      bg-white dark:bg-gray-900 z-50 p-6"
      >
        <h2 className="text-xl font-bold mb-4">
          {initialData ? "Edit Member" : "Add Member"}
        </h2>

        <input
          className="input"
          placeholder="Wing"
          value={form.wing}
          onChange={(e) => setForm({ ...form, wing: e.target.value })}
        />
        <input
          className="input"
          placeholder="Flat Number"
          value={form.flat}
          onChange={(e) => setForm({ ...form, flat: e.target.value })}
        />
        <input
          className="input"
          placeholder="Owner Name"
          value={form.owner}
          onChange={(e) => setForm({ ...form, owner: e.target.value })}
        />
        <input
          className="input"
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <div className="flex gap-3 mt-4">
          <button onClick={() => onSave(form)} className="btn-primary flex-1">
            Save
          </button>
          <button onClick={onClose} className="border px-4 rounded">
            Cancel
          </button>
        </div>
      </div>
    </>
  );
}

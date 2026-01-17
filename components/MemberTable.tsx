"use client";

type Member = {
  id: number;
  wing: string;
  flat: string;
  owner: string;
  phone: string;
};

export default function MemberTable({
  data,
  onEdit,
  onDelete,
}: {
  data: Member[];
  onEdit: (m: Member) => void;
  onDelete: (id: number) => void;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full bg-white dark:bg-gray-800 rounded shadow">
        <thead className="bg-gray-100 dark:bg-gray-700">
          <tr>
            <th className="p-3 text-left">Wing</th>
            <th className="p-3 text-left">Flat</th>
            <th className="p-3 text-left">Owner</th>
            <th className="p-3 text-left">Phone</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((m) => (
            <tr key={m.id} className="border-t dark:border-gray-700">
              <td className="p-3">{m.wing}</td>
              <td className="p-3">{m.flat}</td>
              <td className="p-3">{m.owner}</td>
              <td className="p-3">{m.phone}</td>
              <td className="p-3 space-x-3">
                <button
                  onClick={() => onEdit(m)}
                  className="text-blue-600 dark:text-blue-400"
                >
                  Edit
                </button>
                <button onClick={() => onDelete(m.id)} className="text-red-500">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function StatCard({
  title,
  value,
}: {
  title: string;
  value: string | number;
}) {
  return (
    <div
      className="
    rounded p-5 shadow
    bg-white text-gray-900
    dark:bg-gray-800 dark:text-white
    border border-gray-200 dark:border-gray-700
  "
    >
      <p className="text-gray-500 dark:text-gray-400">{title}</p>

      <h2 className="text-2xl font-bold mt-2">{value}</h2>
    </div>
  );
}

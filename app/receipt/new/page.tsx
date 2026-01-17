export default function NewReceipt() {
  return (
    <div className="min-h-full flex justify-center p-6">
      <div
        className="
    max-w-xl p-6 rounded shadow
    bg-white text-gray-900
    dark:bg-gray-900 dark:text-white
    border border-gray-200 dark:border-gray-800
  "
      >
        <h1 className="text-xl font-bold mb-4">Generate Receipt</h1>

        <input
          className="
      input
      bg-white text-gray-900
      dark:bg-gray-800 dark:text-white
      dark:border-gray-700
    "
          placeholder="Wing"
        />

        <input
          className="
      input
      bg-white text-gray-900
      dark:bg-gray-800 dark:text-white
      dark:border-gray-700
    "
          placeholder="Flat Number"
        />

        <input
          className="
      input
      bg-white text-gray-900
      dark:bg-gray-800 dark:text-white
      dark:border-gray-700
    "
          placeholder="Owner Name"
        />

        <input
          type="date"
          className="
      input
      bg-white text-gray-900
      dark:bg-gray-800 dark:text-white
      dark:border-gray-700
    "
        />

        <input
          className="
      input
      bg-white text-gray-900
      dark:bg-gray-800 dark:text-white
      dark:border-gray-700
    "
          placeholder="Amount"
        />

        <select
          className="
      input
      bg-white text-gray-900
      dark:bg-gray-800 dark:text-white
      dark:border-gray-700
    "
        >
          <option>UPI</option>
          <option>Cash</option>
          <option>Bank Transfer</option>
        </select>

        <button className="btn-primary w-full mt-3">Generate Receipt</button>
      </div>
    </div>
  );
}

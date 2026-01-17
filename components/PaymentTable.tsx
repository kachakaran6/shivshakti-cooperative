interface PaymentItem {
  wing: string;
  flat: string;
  owner: string;
  month: string;
  amount: number;
}

interface PaymentTableProps {
  data: PaymentItem[];
  showAction: boolean;
}

const PaymentTable = ({ data, showAction }: PaymentTableProps) => {
  return (
    <>
      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden md:block">
        <table className="w-full rounded shadow bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
          <thead className="bg-gray-100 dark:bg-gray-800 text-left">
            <tr>
              <th className="p-3">Wing</th>
              <th className="p-3">Flat</th>
              <th className="p-3">Owner</th>
              <th className="p-3">Month</th>
              <th className="p-3">Amount</th>
              {showAction && <th className="p-3">Action</th>}
            </tr>
          </thead>

          <tbody>
            {data.map((item, i) => (
              <tr
                key={i}
                className="border-t hover:bg-gray-50 dark:hover:bg-gray-800/60"
              >
                <td className="p-3">{item.wing}</td>
                <td className="p-3">{item.flat}</td>
                <td className="p-3">{item.owner}</td>
                <td className="p-3">{item.month}</td>
                <td className="p-3 font-semibold">₹{item.amount}</td>

                {showAction && (
                  <td className="p-3">
                    <a
                      href="/receipt/new"
                      className="text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      Generate
                    </a>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= MOBILE CARDS ================= */}
      <div className="md:hidden space-y-4">
        {data.map((item, i) => (
          <div
            key={i}
            className="
        bg-white dark:bg-gray-900
        border border-gray-200 dark:border-gray-800
        rounded-xl shadow-sm
        overflow-hidden
      "
          >
            {/* HEADER */}
            <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800 flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {item.wing} • Flat {item.flat}
                </p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {item.owner}
                </p>
              </div>

              <span className="text-lg font-bold text-red-600">
                ₹{item.amount}
              </span>
            </div>

            {/* BODY */}
            <div className="p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Month</span>
                <span className="font-medium">{item.month}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Status</span>
                <span className="px-2 py-0.5 text-xs rounded-full bg-red-100 text-red-600">
                  Pending
                </span>
              </div>
            </div>

            {/* ACTION */}
            {showAction && (
              <div className="px-4 pb-4">
                <a
                  href="/receipt/new"
                  className="
              block w-full text-center
              bg-blue-600 hover:bg-blue-700
              text-white font-medium
              py-2 rounded-lg
              transition
            "
                >
                  Generate Receipt
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default PaymentTable;

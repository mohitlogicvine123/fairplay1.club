import { useState, useMemo } from "react";
import { FaAnglesLeft, FaAnglesRight } from "react-icons/fa6";

const UnSetteledBet = () => {
  // Static mock data
  const mockData = [
    {
      _id: "1",
      eventName: "India vs Australia",
      nation: "India",
      eventType: "Cricket",
      marketName: "Match Odds",
      side: "Back",
      rate: 1.85,
      amount: 1500,
      placeDate: "2025-11-01T10:00:00Z",
      matchDate: "2025-11-01T18:00:00Z",
      status: "matched",
    },
    {
      _id: "2",
      eventName: "Real Madrid vs Barcelona",
      nation: "Spain",
      eventType: "Football",
      marketName: "Over/Under 2.5",
      side: "Lay",
      rate: 2.1,
      amount: 750,
      placeDate: "2025-11-02T14:30:00Z",
      matchDate: "2025-11-02T22:30:00Z",
      status: "unmatched",
    },
    {
      _id: "3",
      eventName: "Teenpatti Room 5",
      nation: "—",
      eventType: "Casino",
      marketName: "Teenpatti Classic",
      side: "Back",
      rate: 1.95,
      amount: 500,
      placeDate: "2025-11-03T09:00:00Z",
      matchDate: "2025-11-03T09:10:00Z",
      status: "deleted",
    },
  ];

  const [filter, setFilter] = useState("matched");
  const [currentPage, setCurrentPage] = useState(1);
  const entriesPerPage = 10;

  // Filter and paginate data
  const filteredData = useMemo(
    () => mockData.filter((item) => item.status === filter),
    [filter]
  );

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * entriesPerPage;
    return filteredData.slice(startIndex, startIndex + entriesPerPage);
  }, [filteredData, currentPage]);

  const totalPages = Math.ceil(filteredData.length / entriesPerPage) || 1;

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) setCurrentPage(newPage);
  };

  return (
    <div className="xl:rounded-[4px] overflow-hidden mb-3 xl:border border-[#00000020]">
      <div className="bg-theme2 md:py-[1px] py-[3px] md:px-4 px-2 text-white md:text-[24px] text-[18px]">
        Un-Setteled Bet
      </div>

      <div className="p-2 md:mt-3.5 flex flex-wrap items-center gap-4">
        {["matched", "unmatched", "deleted"].map((status) => (
          <label
            key={status}
            className="relative leading-normal max-md:text-xs cursor-pointer select-none"
          >
            <input
              type="radio"
              name="un_setteled_bet"
              value={status}
              checked={filter === status}
              onChange={(e) => {
                setFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="peer hidden"
            />
            <span className="md:pl-6 pl-5 relative before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:size-4 before:border before:rounded-full before:border-[#adb5bd] md:peer-checked:before:bg-[#007bff] peer-checked:before:bg-theme2 md:peer-checked:before:border-[#007bff] peer-checked:before:border-theme2 after:absolute after:content-[''] after:size-1.5 after:rounded-full after:bg-white after:left-[4.5px] after:top-1/2 after:-translate-y-1/2 after:opacity-0 peer-checked:after:opacity-100 before:transition-all before:ease-in-out before:duration-300 capitalize">
              {status.replace(/^(.)/, (c) => c.toUpperCase())}
            </span>
          </label>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-auto mt-2">
        <table className="w-full bg-[#f7f7f7] text-sm">
          <thead>
            <tr className="[&_th]:min-w-24 [&_th]:lg:min-w-32 max-xl:bg-theme2 xl:text-[#333] text-white max-xl:text-[14px]">
              <th className="font-semibold text-start py-1 px-2 border border-gray-300">
                Sr No
              </th>
              <th className="font-semibold text-start py-1 px-2 border border-gray-300">
                Event Name
              </th>
              <th className="font-semibold text-start py-1 px-2 border border-gray-300">
                Nation
              </th>
              <th className="font-semibold text-start py-1 px-2 border border-gray-300">
                Event Type
              </th>
              <th className="font-semibold text-start py-1 px-2 border border-gray-300">
                Market Name
              </th>
              <th className="font-semibold text-start py-1 px-2 border border-gray-300">
                Side
              </th>
              <th className="font-semibold text-start py-1 px-2 border border-gray-300">
                Rate
              </th>
              <th className="font-semibold text-start py-1 px-2 border border-gray-300">
                Amount
              </th>
              <th className="font-semibold text-start py-1 px-2 border border-gray-300">
                Place Date
              </th>
              <th className="font-semibold text-start py-1 px-2 border border-gray-300">
                Match Date
              </th>
            </tr>
          </thead>

          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((item, index) => (
                <tr key={item._id} className="bg-[#f2f2f2] max-xl:text-[14px]">
                  <td className="py-1 px-2 border border-gray-300">
                    {index + 1}
                  </td>
                  <td className="py-1 px-2 border border-gray-300">
                    {item.eventName}
                  </td>
                  <td className="py-1 px-2 border border-gray-300">
                    {item.nation}
                  </td>
                  <td className="py-1 px-2 border border-gray-300">
                    {item.eventType}
                  </td>
                  <td className="py-1 px-2 border border-gray-300">
                    {item.marketName}
                  </td>
                  <td
                    className={`py-1 px-2 border border-gray-300 ${
                      item.side === "Back" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {item.side}
                  </td>
                  <td className="py-1 px-2 border border-gray-300">
                    {item.rate}
                  </td>
                  <td className="py-1 px-2 border border-gray-300">
                    ₹{item.amount.toLocaleString()}
                  </td>
                  <td className="py-1 px-2 border border-gray-300">
                    {new Date(item.placeDate).toLocaleString()}
                  </td>
                  <td className="py-1 px-2 border border-gray-300">
                    {new Date(item.matchDate).toLocaleString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="10" className="text-center py-2">
                  No Data Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center mt-1.5 pb-3">
        <div className="flex items-center justify-center border rounded">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-2 py-1.5 flex items-center max-md:text-xs border-r gap-1 disabled:opacity-50"
          >
            <FaAnglesLeft className="md:text-[10px] text-[7px]" /> Previous
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => handlePageChange(i + 1)}
              className={`px-[13px] max-md:text-sm py-1.5 ${
                currentPage === i + 1
                  ? "md:bg-[#007bff] bg-theme2 text-white"
                  : "bg-white hover:bg-gray-200"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 flex border-l max-md:text-xs items-center gap-1 disabled:opacity-50"
          >
            Next <FaAnglesRight className="md:text-[10px] text-[7px]" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default UnSetteledBet;

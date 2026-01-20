import axios from "axios";
import { useEffect, useState } from "react";
import { FaAnglesRight, FaAnglesLeft } from "react-icons/fa6";
import pdfIcon from "../../../public/assets/img/pdf_icon.svg"
import excelIcon from "../../../public/assets/img/excel_icon.svg"
import { useSelector } from "react-redux";
import { postAPIAuth } from "../../services/apiInstance";
import AppLoading from "../../components/ui/Loadings/AppLoading";
import { getCurrencyFormat } from "../../utils/formatters";


const MarketAnalysis = () => {
  const token = useSelector(state => state.user.token);
  const [loading, setLoading] = useState(false);
  const [records, setRecords] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesToShow] = useState(10);


  useEffect(() => {
    if (!token) return;

    const fetchBetMarkets = async () => {
      setLoading(true);
      
      try {
        const res = await postAPIAuth('/getBetsAPI', { 
          deleted: false, 
          result: 'ACTIVE' 
        });

        if (res?.data?.success && Array.isArray(res?.data?.data)) {
          const betsData = res.data.data;

          const groupedData = Object.values(
            betsData.reduce((acc, bet) => {
              const eventId = bet.eventId;

              if (!acc[eventId]) {
                acc[eventId] = {
                  _id: bet._id,
                  eventId: eventId,
                  eventName: bet.eventName,
                  eventTypeId: bet.eventTypeId,
                  eventTypeName: bet.eventTypeName || bet.eventName,
                  exposure: 0, // Initialize exposure
                };
              }

              acc[eventId].exposure -= Number(bet.stake || 0);
              return acc;
            }, {})
          );

          setRecords(groupedData);
        } else {
          setRecords([]);
        }
      } catch (err) {
        console.error('Fetch error:', err);
        setRecords([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBetMarkets();
  }, [token]);


  // Pagination
  const totalPages = Math.max(1, Math.ceil(records.length / entriesToShow));
  const startIndex = (currentPage - 1) * entriesToShow;
  const currentData = records.slice(startIndex, startIndex + entriesToShow);
const getPaginationRange = (currentPage, totalPages) => {
  const delta = 1;
  const range = [];
  const left = currentPage - delta;
  const right = currentPage + delta;

  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= left && i <= right)) {
      range.push(i);
    } else if (range[range.length - 1] !== "...") {
      range.push("...");
    }
  }

  return range;
};
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <div className="rounded border-gray-300 bg-white mb-3 max-md:mt-2 overflow-hidden max-md:bg-[#202020]">
      <h2 className="md:text-[18px] md:font-semibold md:hidden text-gray-800 max-md:bg-gradient-gold max-md:text-white max-md:px-2 max-md:py-2">Market Analysis</h2>
      <div className="max-md:p-3.5">
        <h2 className="md:text-[18px] mb-2 md:col-span-5 md:font-semibold text-gray-800 max-md:hidden max-md:bg-gradient-gold max-md:text-white max-md:px-2 max-md:py-2">Market Analysis</h2>
        <div className="mb-3.5 md:hidden flex items-center justify-center gap-2">
          <button><img src={pdfIcon} alt="pdf" className="h-[28px]" /></button>
          <button><img src={excelIcon} alt="excel" className="h-[28px]" /></button>
        </div>
        <div className="overflow-x-auto md:border-t border-gray-300">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-[#333333] text-white text-nowrap">

                <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  Event Type
                </th>
                <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  Event Name
                </th>
                <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  Expose
                </th>
              </tr>
            </thead>

            <tbody>
              {currentData.length > 0 ? (
                currentData.map((item, index) => (
                  <tr key={item?._id} className="md:bg-white bg-[#2e2e2e] max-md:text-white">

                    <td className="py-2 px-3 border md:border-gray-300 border-gray-700 capitalize">
                      {item?.eventTypeName}
                    </td>
                    <td className="py-2 px-3 border md:border-gray-300 border-gray-700">
                      {item?.eventName}
                    </td>
                    <td
                      className={`py-2 px-3 border md:border-gray-300 border-gray-700 ${item?.exposure < 0 ? "text-red-600" : "text-green-600"
                        }`}
                    >
                      {item?.exposure > 0
                        ? `+${getCurrencyFormat(item?.exposure)}`
                        : getCurrencyFormat(item?.exposure)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="py-2 px-3 border md:border-gray-300 border-gray-700">
                    No Data Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-center mt-3">
          <div className="flex items-center justify-center border max-md:border-gray-600 rounded overflow-hidden text-xs">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 py-1.5 flex max-md:bg-[#dedddd] items-center gap-1 border-r disabled:opacity-50"
            >
               <FaAnglesLeft className="text-[10px]" /> Previous
            </button>

                      {getPaginationRange(currentPage, totalPages).map((item, index) => (
  <button
    key={index}
    onClick={() => item !== "..." && handlePageChange(item)}
    disabled={item === "..."}
    className={`px-3 py-1.5 ${
      currentPage === item
        ? "bg-[#333] text-white"
        : "bg-white hover:bg-gray-100"
    }`}
  >
    {item}
  </button>
))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 flex max-md:bg-[#dedddd] items-center gap-1 border-l disabled:opacity-50"
                >
              Next
              <FaAnglesRight className="text-[10px]" />
            </button>
          </div>
        </div>
      </div>

      {loading&& <AppLoading />}
    </div>
  );
};

export default MarketAnalysis;

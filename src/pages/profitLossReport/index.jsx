import { useEffect, useRef, useState, useMemo } from "react";
import { FaAnglesRight, FaAnglesLeft } from "react-icons/fa6";
import { useSelector } from "react-redux";
import axios from "axios";
import pdfIcon from "../../../public/assets/img/pdf_icon.svg"
import excelIcon from "../../../public/assets/img/excel_icon.svg"
import useIsMobileView from "../../hooks/useIsMobile";
import AppLoading from "../../components/ui/Loadings/AppLoading";
import { getCurrencyFormat } from "../../utils/formatters";
const ADMIN_BASE_URL = import.meta.env.VITE_ADMIN_BASE_URL;

const getThreeDaysAgo = () => {
  const date = new Date();
  date.setDate(date.getDate() - 3);
  return date.toISOString().split('T')[0];
};

const getTodayDate = () => {
  return new Date().toISOString().split('T')[0];
};


const ProfitLossReport = () => {
  const { isMobileView } = useIsMobileView();
  const token = useSelector(state => state.user.token);
  
  const startDateRef = useRef(getThreeDaysAgo());
  const endDateRef = useRef(getTodayDate());
  const [dataSource, setDataSource] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterTrigger, setFilterTrigger] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesToShow] = useState(10);


  const fetchEventProfitLoss = async () => {
    if (!token) return;

    setLoading(true);
    try {
      const data = {
        from: startDateRef.current,
        to: endDateRef.current,
      };

      const res = await axios.post(`${ADMIN_BASE_URL}eventProfitloss`, data, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Transform object to array
      if (res?.data?.success && res.data?.profit) {
        const transformedData = Object.entries(res.data.profit).map(([key, value]) => (value));
        setDataSource(transformedData);
      } else {
        setDataSource([]);
      }

    } catch (err) {
      console.error('API Error:', err);
      setDataSource([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEventProfitLoss();
  }, [token, filterTrigger]);
  

  const handleSubmit = () => {
    setCurrentPage(1);
    setFilterTrigger(prev => prev + 1);
  };

  // Pagination
  const totalPages = Math.max(1, Math.ceil(dataSource.length / entriesToShow));
  const startIndex = (currentPage - 1) * entriesToShow;
  const currentData = dataSource.slice(startIndex, startIndex + entriesToShow);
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
        <h2 className="md:text-[18px] md:font-semibold md:hidden text-gray-800 max-md:bg-gradient-gold max-md:text-white max-md:px-2 max-md:py-2">Betting Profit and Loss</h2>
        <div className="max-md:p-3.5">
          <div className="grid md:grid-cols-12 gap-3 md:pt-3 pb-4 items-center">
            <h2 className="md:text-[18px] md:col-span-5 md:font-semibold text-gray-800 max-md:hidden max-md:bg-gradient-gold max-md:text-white max-md:px-2 max-md:py-2">Betting Profit and Loss</h2>

            <div className="grid md:grid-cols-5 grid-cols-2 gap-2 md:col-span-7 md:gap-3 items-end max-md:mt-1">
              <div className="flex flex-col relative">
                <label 
                  htmlFor="startDate" 
                  className="text-xs text-gray-600 md:mb-0.5 max-md:absolute left-3 max-md:text-white max-md:px-1.5 max-md:bg-[#202020] -top-[7px] max-md:leading-none"
                >{isMobileView? 'From Date :' : 'From'}</label>
                <input
                  id="startDate"
                  type="date"
                  defaultValue={startDateRef.current}
                  onChange={(e) => {startDateRef.current = e.target.value}}
                  max={endDateRef.current}
                  className="w-full border md:border-gray-300 border-[#aaaaaa4d] md:bg-[#f3f3f3] bg-transparent text-[13px] md:text-gray-700 text-[#939393] rounded px-2 h-[34px] outline-none"
                />
              </div>

              <div className="flex flex-col relative">
                <label 
                  htmlFor="endDate" 
                  className="text-xs text-gray-600 md:mb-0.5 max-md:absolute left-3 max-md:text-white max-md:px-1.5 max-md:bg-[#202020] -top-[7px] max-md:leading-none"
                >{isMobileView? 'To Date :' : 'To Date'}</label>
                <input
                  id="endDate"
                  type="date"
                  defaultValue={endDateRef.current}
                  onChange={(e) => {endDateRef.current = e.target.value;}}
                  min={startDateRef.current}
                  max={getTodayDate()}
                  className="w-full border md:border-gray-300 border-[#aaaaaa4d] md:bg-[#f3f3f3] bg-transparent text-[13px] md:text-gray-700 text-[#939393] rounded px-2 h-[34px] outline-none"
                />
              </div>
              <div className="max-md:col-span-2">
                <button
                  onClick={handleSubmit}
                  className="md:bg-green-700 max-md:w-full max-md:bg-gradient-gold md:hover:bg-green-700 text-white text-xs font-medium h-[34px] px-5 rounded md:mt-5 max-md:uppercase"
                >
                  Search
                </button>

              </div>
            </div>
          </div>
          <div className="mb-3.5 md:hidden flex items-center justify-center gap-2">
            <button><img src={pdfIcon} alt="pdf" className="h-[28px]" /></button>
            <button><img src={excelIcon} alt="excel" className="h-[28px]" /></button>
          </div>
          <div className="overflow-x-auto md:border-t border-gray-300">
            <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-[#333333] text-white text-nowrap">
                <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  No
                </th>
                  <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  Date
                </th>
                  <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  Event Type
                </th>
                  <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  Event
                </th>
                  <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  Amount
                </th>
                </tr>
              </thead>

              <tbody>
                {currentData.length > 0 ? (
                  currentData.map((item, index) => (
                    <tr key={item?.eventId} className="md:bg-white bg-[#2e2e2e] max-md:text-white">
                      <td className="py-2 px-3 border md:border-gray-300 border-gray-700">
                        {startIndex + index + 1}
                      </td>
                      <td className="py-2 px-3 border md:border-gray-300 border-gray-700">
                        {new Date(item?.date).toLocaleDateString()}
                      </td>
                      <td className="py-2 px-3 border md:border-gray-300 border-gray-700 capitalize">
                        {item?.eventTypeName}
                      </td>
                      <td className="py-2 px-3 border md:border-gray-300 border-gray-700">
                        {item?.eventName}
                      </td>
                      <td
                        className={`py-2 px-3 border md:border-gray-300 border-gray-700 ${
                          item?.totalpl < 0 ? "text-red-600" : "text-green-600"
                        }`}
                      >
                        {item?.totalpl > 0? `+${getCurrencyFormat(item?.totalpl)}` : getCurrencyFormat(item?.totalpl)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="py-2 px-3 border md:border-gray-300 border-gray-700">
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

export default ProfitLossReport;

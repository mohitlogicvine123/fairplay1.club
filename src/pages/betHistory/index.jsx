import { useState, useEffect, useMemo, useRef  } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaAnglesRight, FaAnglesLeft } from "react-icons/fa6";
import pdfIcon from "../../../public/assets/img/pdf_icon.svg"
import excelIcon from "../../../public/assets/img/excel_icon.svg"
import useIsMobileView from "../../hooks/useIsMobile";
import AppLoading from "../../components/ui/Loadings/AppLoading";
import { fetchBets } from "../../store/slices/openBets/openBets";
import { betProfitLossCalculate } from "../../utils/helpers";
import { getCurrencyFormat } from "../../utils/formatters";
const SPORT_OPTIONS = [ 
  { value: 'ALL', label: 'All Sports' }, 
  { value: '4', label: 'Cricket' }, 
  { value: '1', label: 'Football' }, 
  { value: '2', label: 'Tennis' }, 
  { value: '40', label: 'Politics' }, 
  { value: 'c9', label: 'Int Casino' }, 
  { value: '7', label: 'Horse Racing' }, 
  { value: '4339', label: 'Greyhound Racing' }, 
  { value: '99990', label: 'Binary' },
  { value: '66', label: 'Kabaddi' }, 
  { value: '15', label: 'Basketball' }, 
  { value: '113', label: 'Baseball' }, 
  { value: '8', label: 'Table Tennis' }, 
  { value: '18', label: 'Volleyball' }, 
  { value: '19', label: 'Ice Hockey' }, 
  { value: '103', label: 'Rugby' }, 
  { value: '3', label: 'Mixed Martial Arts' }, 
  { value: '115', label: 'Darts' }, 
  { value: '9', label: 'Futsal' }, 
]

const getThreeDaysAgo = () => {
  const date = new Date();
  date.setDate(date.getDate() - 3);
  return date.toISOString().split('T')[0];
};

const getTodayDate = () => {
  return new Date().toISOString().split('T')[0];
};


const BetHistory = () => {
  const dispatch = useDispatch();
  const { isMobileView } = useIsMobileView();
  const { data: betsData, loading, error } = useSelector(state => state.openBets);
  const isAutenticated = useSelector(state => !!state.user.token);

  const startDateRef = useRef(getThreeDaysAgo());
  const endDateRef = useRef(getTodayDate());
  const selectedSportRef = useRef("ALL");

  const [filterTrigger, setFilterTrigger] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesToShow] = useState(10);


  useEffect(() => {
    if(!isAutenticated) return;
    dispatch(fetchBets({deleted: false, result: 'ACTIVE'}))
  }, [dispatch, isAutenticated])


  const filteredData = useMemo(() => {
    if (!betsData || betsData.length === 0) return [];

    return betsData.filter((bet) => {
      // Date filter
      const betDate = new Date(bet?.placedTime || bet?.matchedTime);
      const start = new Date(startDateRef.current);
      const end = new Date(endDateRef.current);
      end.setHours(23, 59, 59, 999);
      
      const dateMatch = betDate >= start && betDate <= end;

      const sportMatch = 
        selectedSportRef.current  === "ALL" || 
        String(bet.eventTypeId) === String(selectedSportRef.current);

      return dateMatch && sportMatch;
    });
  }, [betsData, filterTrigger]);
  
  

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredData.length / entriesToShow));
  const startIndex = (currentPage - 1) * entriesToShow;
  const currentData = filteredData.slice(startIndex, startIndex + entriesToShow);

  const handleSubmit = () => {
    setCurrentPage(1);
    setFilterTrigger(prev => prev + 1);
    dispatch(fetchBets({ deleted: false, result: 'ACTIVE' }));
  };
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
      <h2 className="md:text-[18px] md:font-semibold md:hidden text-gray-800 max-md:bg-gradient-gold max-md:text-white max-md:px-2 max-md:py-2">My Bets</h2>
      <div className="max-md:p-3.5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:pt-3 pb-4">
          <h2 className="md:text-[18px] md:font-semibold text-gray-800 max-md:hidden max-md:bg-gradient-gold max-md:text-white max-md:px-2 max-md:py-2">My Bets</h2>
          <div className="md:flex grid grid-cols-2 flex-wrap items-center gap-4 md:justify-end">
            <div className="flex items-center gap-4 max-md:col-span-2 relative">
              <label className="flex items-center gap-1 text-xs md:text-gray-800 text-[#666]">
                <span className="max-md:hidden">Matched</span>
                <input
                  type="radio"
                  name="betStatus"
                  value="Matched"
                  checked
                  readOnly
                />
                <span className="md:hidden">Matched</span>
              </label>
            </div>
            <div className="flex flex-col relative">
              <label htmlFor="type" className="text-xs text-gray-600 md:mb-0.5 max-md:absolute left-3 max-md:text-white max-md:px-1.5 max-md:bg-[#202020] -top-[7px] max-md:leading-none">{isMobileView? 'AC Type :' : 'Types'}</label>
              <select
                id="type"
                defaultValue={selectedSportRef.current}
                onChange={(e) => { selectedSportRef.current = e.target.value }}
                className="md:w-[170px] w-full border md:border-gray-300 border-[#aaaaaa4d] md:bg-[#f3f3f3] bg-transparent text-[13px] md:text-gray-700 text-[#939393] rounded px-2 h-[34px] outline-none"
              >
                {SPORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col relative">
              <label 
                htmlFor="startDate" 
                className="text-xs text-gray-600 md:mb-0.5 max-md:absolute left-3 max-md:text-white max-md:px-1.5 max-md:bg-[#202020] -top-[7px] max-md:leading-none"
              >{isMobileView? 'From Date :' : 'From'}</label>
              <input
                id="startDate"
                type="date"
                defaultValue={startDateRef.current}
                onChange={(e) => { startDateRef.current = e.target.value }}
                max={endDateRef.current}
                className="md:w-[150px] w-full border md:border-gray-300 border-[#aaaaaa4d] md:bg-[#f3f3f3] bg-transparent text-[13px] md:text-gray-700 text-[#939393] rounded h-[34px] outline-none px-2"
              />
            </div>
            <div className="flex flex-col relative">
              <label 
                htmlFor="endDate" 
                className="text-xs text-gray-600 md:mb-0.5 max-md:absolute left-3 max-md:text-white max-md:px-1.5 max-md:bg-[#202020] -top-[7px] max-md:leading-none"
              >{isMobileView? 'To Date :' : 'To'}</label>
              <input
                id="endDate"
                type="date"
                defaultValue={endDateRef.current}
                onChange={(e) => { endDateRef.current = e.target.value }}
                min={startDateRef.current}
                max={getTodayDate()}
                className="md:w-[150px] w-full border md:border-gray-300 border-[#aaaaaa4d] md:bg-[#f3f3f3] bg-transparent text-[13px] md:text-gray-700 text-[#939393] rounded px-2 h-[34px] outline-none"
              />
            </div>
            <button
              onClick={handleSubmit}
              className="md:bg-green-700 max-md:bg-gradient-gold md:hover:bg-green-700 text-white text-xs font-medium h-[34px] px-5 rounded md:mt-5"
            >
              {isMobileView? 'APPLY' : 'Search'}
            </button>
          </div>
        </div>

        <div className="mb-3.5 md:hidden flex items-center justify-center gap-2">
          <button><img src={pdfIcon} alt="pdf" className="h-[28px]" /></button>
          <button><img src={excelIcon} alt="excel" className="h-[28px]" /></button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto md:border-t border-gray-300">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-[#333333] text-white text-nowrap">
                <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  Event Name
                </th>
                <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  Nation
                </th>
                <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  Bet Type
                </th>
                <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  User Rate
                </th>
                <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  Amount
                </th>
                <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  Profit/Loss
                </th>
                <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  Place Date
                </th>
                <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  Match Date
                </th>
              </tr>
            </thead>

            <tbody>
              {currentData.length > 0 ? (
                currentData.map((item) => {
                  const profitLoss = betProfitLossCalculate(item);
                  return (
                    <tr key={item._id} className="md:bg-white bg-[#2e2e2e] max-md:text-white">
                      <td className="py-2 px-3 border md:border-gray-300 border-gray-700">
                        {item?.eventName}
                      </td>
                      <td className="py-2 px-3 border md:border-gray-300 border-gray-700">
                        {item?.selectionName}
                      </td>
                      <td className="py-2 px-3 border md:border-gray-300 border-gray-700">
                        {item?.type}
                      </td>
                      <td className="py-2 px-3 border md:border-gray-300 border-gray-700">
                        {item?.rate}
                      </td>
                      <td className="py-2 px-3 border md:border-gray-300 border-gray-700">
                        {item?.stake}
                      </td>
                      <td
                        className={`py-2 px-3 border md:border-gray-300 border-gray-700 ${
                          profitLoss >= 0 ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {profitLoss > 0? `+${getCurrencyFormat(profitLoss)}` : getCurrencyFormat(profitLoss)}
                      </td>
                      <td className="py-2 px-3 border md:border-gray-300 border-gray-700 text-nowrap">
                        {new Date(item?.placedTime).toLocaleString()}
                      </td>
                      <td className="py-2 px-3 border md:border-gray-300 border-gray-700 text-nowrap">
                        {new Date(item?.matchedTime).toLocaleString()}
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan={8} className="py-2 px-3 border md:border-gray-300 border-gray-700">
                    No Data To Display
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination (centered, like image 1) */}
        <div className="flex items-center justify-center mt-3">
          <div className="flex items-center justify-center border max-md:border-gray-600 rounded overflow-hidden text-xs">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 py-1.5 flex max-md:bg-[#dedddd] items-center gap-1 border-r disabled:opacity-50"
            >
              <FaAnglesLeft className="text-[10px]" />
              Previous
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

export default BetHistory;

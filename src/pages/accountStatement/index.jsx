import { Fragment, useEffect, useRef, useState } from "react";
import { FaAnglesRight, FaAnglesLeft } from "react-icons/fa6";
import pdfIcon from "../../../public/assets/img/pdf_icon.svg"
import excelIcon from "../../../public/assets/img/excel_icon.svg"
import { postAPIAuth } from "../../services/apiInstance";
import { showToast } from "../../components/toast/customToast";
import { useSelector } from "react-redux";
import AppLoading from "../../components/ui/Loadings/AppLoading";
import { getCurrencyFormat } from "../../utils/formatters";
const SPORT_OPTIONS = [
  { name: "All", id: null },
  { name: "Deposit/Withdraw", id: null },
  { name: "Cricket", id: 4 },
  { name: "Football", id: 1 },
  { name: "Tennis", id: 2 },
  { name: "Politics", id: 40 },
  { name: "Int Casino", id: 'c9' },
  { name: "Horse Racing", id: 7 },
  { name: "Greyhound Racing", id: 4339 },
  { name: "Binary", id: 99990 },
  { name: "Kabaddi", id: 66 },
  { name: "Basketball", id: 15 },
  { name: "Baseball", id: 113 },
  { name: "Table Tennis", id: 8 },
  { name: "Volleyball", id: 18 },
  { name: "Ice Hockey", id: 19 },
  { name: "Rugby", id: 103 },
  { name: "Mixed Martial Arts", id: 3 },
  { name: "Darts", id: 115 },
  { name: 'Futsal', id: '9', }, 
];

const getThreeDaysAgo = () => {
  const date = new Date();
  date.setDate(date.getDate() - 15);
  return date.toISOString().split('T')[0];
};

const getTodayDate = () => {
  return new Date().toISOString().split('T')[0];
};



const AccountStatement = () => {
  const token = useSelector(state => state.user.token);
  const startDateRef = useRef(getThreeDaysAgo());
  const endDateRef = useRef(getTodayDate());
  const statementTypeRef = useRef("All");
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterTrigger, setFilterTrigger] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesToShow] = useState(10);

  
  const fetchLogs = async () => {
    if (!token) return;

    setLoading(true);
    try {
      const selectedType = statementTypeRef.current;
      
      const actionArray = selectedType === "Deposit/Withdraw" 
        ? ["BALANCE"] 
        : ["BALANCE", "AMOUNT", "COMMISION"];

      // Calculate date + 1 day for dateTo
      const endDate = new Date(endDateRef.current);
      endDate.setDate(endDate.getDate() + 1);
      const dateToFormatted = endDate.toISOString().split('T')[0];

      const payload = {
        action: actionArray,
        dateFrom: startDateRef.current,
        dateTo: dateToFormatted,
      };

      const res = await postAPIAuth('getLogsAPI', payload);

      if (res?.data?.success && Array.isArray(res?.data?.data)) {
        let result = res.data.data;

        // Filter based on selected type
        if (selectedType !== "All" && selectedType !== "Deposit/Withdraw") {
          const selectedSport = SPORT_OPTIONS.find((s) => s.name === selectedType);

          if (selectedSport && selectedSport.id !== null) {
            result = result.filter((item) => String(item?.eventTypeId) === String(selectedSport?.id));
          }
        }
        
        setRecords(result);
      } else {
        setRecords([]);
      }
    } catch (err) {
      console.error("Fetch logs error:", err);
      showToast.error(err.response?.data?.message || "Failed to fetch data");
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchLogs();
  }, [token, filterTrigger]);


  const handleSubmit = () => {
    if (!startDateRef.current || !endDateRef.current) {
      showToast.error("Please select date range");
      return;
    }

    setCurrentPage(1);
    setFilterTrigger(prev => prev + 1);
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

  const totalPages = Math.max(1, Math.ceil(records.length / entriesToShow));
  const startIndex = (currentPage - 1) * entriesToShow;
  const currentData = records.slice(startIndex, startIndex + entriesToShow);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };


  return (
    <div className="rounded border-gray-300 bg-white mb-3 max-md:mt-2 overflow-hidden max-md:bg-[#202020]">
      <h2 className="md:text-[18px] md:font-semibold md:hidden text-gray-800 max-md:bg-gradient-gold max-md:text-white max-md:px-2 max-md:py-2">Account Statement</h2>
      <div className="max-md:p-3.5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:pt-3 pb-4">
          <h2 className="md:text-[18px] md:font-semibold text-gray-800 max-md:hidden max-md:bg-gradient-gold max-md:text-white max-md:px-2 max-md:py-2">Account Statement</h2>
          <div className="grid md:grid-cols-5 grid-cols-2 gap-3 md:col-span-7 items-end max-md:mt-1">
            <div className="flex flex-col relative">
              <label 
                htmlFor="startDate" 
                className="text-xs text-gray-600 md:mb-0.5 max-md:absolute left-3 max-md:text-white max-md:px-1.5 max-md:bg-[#202020] -top-[7px] max-md:leading-none"
              >From</label>
              <input
                id="startDate"
                type="date"
                defaultValue={startDateRef.current}
                onChange={(e) => { startDateRef.current = e.target.value; }}
                max={endDateRef.current}
                className="w-full border md:border-gray-300 border-[#aaaaaa4d] md:bg-[#f3f3f3] bg-transparent text-[13px] md:text-gray-700 text-[#939393] rounded px-2 h-[34px] outline-none"
              />
            </div>

            <div className="flex flex-col relative">
              <label 
                htmlFor="endDate"  
                className="text-xs text-gray-600 md:mb-0.5 max-md:absolute left-3 max-md:text-white max-md:px-1.5 max-md:bg-[#202020] -top-[7px] max-md:leading-none"
              >To</label>
              <input
                id="endDate"
                type="date"
                defaultValue={endDateRef.current}
                onChange={(e) => { endDateRef.current = e.target.value; }}
                min={startDateRef.current}
                max={getTodayDate()}
                className="w-full border md:border-gray-300 border-[#aaaaaa4d] md:bg-[#f3f3f3] bg-transparent text-[13px] md:text-gray-700 text-[#939393] rounded px-2 h-[34px] outline-none"
              />
            </div>

            <div className="flex flex-col relative">
              <label 
                htmlFor="type" 
                className="text-xs text-gray-600 md:mb-0.5 max-md:absolute left-3 max-md:text-white max-md:px-1.5 max-md:bg-[#202020] -top-[7px] max-md:leading-none"
              >Type</label>
              <select
                id="type"
                defaultValue={statementTypeRef.current}
                onChange={(e) => { statementTypeRef.current = e.target.value; }}
                className="w-full border md:border-gray-300 border-[#aaaaaa4d] md:bg-[#f3f3f3] bg-transparent text-[13px] md:text-gray-700 text-[#939393] rounded px-2 h-[34px] outline-none"
              >
                {SPORT_OPTIONS.map((sport) => (
                  <option key={sport.name} value={sport.name}>
                    {sport.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="md:bg-green-700 max-md:w-full max-md:bg-gradient-gold md:hover:bg-green-700 text-white text-xs font-medium h-[34px] px-5 rounded md:mt-5"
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
                  Sr No
                </th>
                <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  Date
                </th>
                <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  Credit
                </th>
                <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  Debit
                </th>
                <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  Balance
                </th>

                <th className="font-semibold text-left py-2 px-3 md:border max-md:border-r md:border-gray-300 border-gray-700">
                  Remark
                </th>
              </tr>
            </thead>

            <tbody>
              {currentData.length > 0 ? (
                currentData.map((item, index) => (
                  <tr key={item._id} className="md:bg-white bg-[#2e2e2e] max-md:text-white">
                    <td className="py-2 px-3 border md:border-gray-300 border-gray-700">
                      {startIndex + index + 1}
                    </td>
                    <td className="py-2 px-3 border md:border-gray-300 border-gray-700">
                      {new Date(item?.createdAt).toLocaleDateString()}
                    </td>
                    {(item?.subAction == 'BALANCE_WITHDRAWL' || item?.subAction == 'AMOUNT_LOST' || item?.subAction == 'COMMISSION_LOST')?
                      <Fragment>
                       <td className="py-2 px-3 border md:border-gray-300 border-gray-700">
                          <span className="">-</span>
                        </td>
                        <td className="py-2 px-3 border md:border-gray-300 border-gray-700">
                          <span className={item?.amount>0? 'text-green-600' : 'text-red-600'}>{getCurrencyFormat(item?.amount)}</span>
                        </td>
                      </Fragment>
                      :
                      <Fragment>
                        <td className="py-2 px-3 border md:border-gray-300 border-gray-700">
                          <span className={item?.amount>0? 'text-green-600' : 'text-red-600'}>{getCurrencyFormat(item?.amount)}</span>
                        </td>
                        <td className="py-2 px-3 border md:border-gray-300 border-gray-700">
                          <span className=''>-</span>
                        </td>
                      </Fragment>
                    }
                    <td className="py-2 px-3 border md:border-gray-300 border-gray-700">
                      {getCurrencyFormat(item?.newLimit)}
                    </td>
                    {((item?.subAction === 'BALANCE_DEPOSIT') 
                      || (item?.subAction === 'BALANCE_WITHDRAWL')
                      || (item?.subAction === 'BONUS_DEPOSIT' || item?.subAction === 'BONUS_WITHDRAWL'))
                      ? 
                       <td className="py-2 px-3 border md:border-gray-300 border-gray-700">
                        {(item?.subAction === 'BALANCE_DEPOSIT')
                        ? item?.from + '/' + item?.to
                        : (item?.subAction === 'BALANCE_WITHDRAWL')
                        ? item?.to + '/' + item?.from
                        : item?.remark}
                      </td>
                      :
                       <td className="py-2 px-3 border md:border-gray-300 border-gray-700">
                        {item?.eventName}/{item?.marketName}/{item?.result}
                        {item?.subAction === 'COMMISSION_LOST' && (
                          '/'+item?.subAction
                        )}
                      </td>
                    }
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-2 px-3 border md:border-gray-300 border-gray-700 max-md:text-white text-center">
                    No Data To Display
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

export default AccountStatement;

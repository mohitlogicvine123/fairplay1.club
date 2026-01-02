import React, { useEffect } from "react";
import { fetchBets } from "../../store/slices/openBets/openBets";
import { useDispatch, useSelector } from "react-redux";

const OpenBets = () => {
  const dispatch = useDispatch();
  const openBets = useSelector((state) => state.openBets.data);
  const isAutenticated = useSelector((state) => state.user.token);

  useEffect(() => {
    if (!isAutenticated) return;
    dispatch(fetchBets({ deleted: false, result: "ACTIVE" }));
  }, [dispatch, isAutenticated]);

  const formatDate = (date) =>
    date ? new Date(date).toLocaleString("en-IN") : "-";

  return (
    <div className="bg-white rounded-xl shadow border border-[#ddd] overflow-hidden">
      <div className="relative bg-[#7f7f7f] flex items-center font-semibold text-white overflow-hidden">
        <span className="relative z-10 text-[12px] tracking-wide highlight-shape px-3 bg-gradient-gold w-[41.66666667%] h-[30px] flex items-center">
          MY BETS
        </span>
      </div>

      <div className="flex justify-center items-center">
        <button className="px-4 py-1 rounded-t-lg text-[13px] font-medium bg-[#767676] text-white mt-2">
          Matched Bets
        </button>
      </div>

      <div className="p-3">
        {openBets.length === 0 ? (
          <div className="w-full bg-white border rounded-md flex justify-center items-center px-3 py-1 text-[12px] text-gray-700 shadow-sm">
            You have no Matched Bets
          </div>
        ) : (
          <BetList bets={openBets} formatDate={formatDate} />
        )}
      </div>
    </div>
  );
};

/* TABLE COMPONENT */
const BetList = ({ bets, formatDate }) => (
  <div className="overflow-x-auto">
    <table className="w-full text-left">
      <thead>
        <tr className="bg-[#e1e1e1] text-[12px]">
          <th className="py-2 px-3 font-semibold text-[#333]">Nation</th>
          <th className="py-2 px-3 font-semibold text-right">Odds</th>
          <th className="py-2 px-3 font-semibold text-right">Stake</th>
        </tr>
      </thead>

      <tbody>
        {bets.map((item) => (
          <React.Fragment key={item._id}>
            <tr className="bg-[#eaf4ff]">
              <td colSpan="3" className="px-3 py-1 text-[10px] text-gray-600">
                Time: {formatDate(item?.placedTime)}
              </td>
            </tr>

            <tr className="bg-[#d7e8f4] border-b">
              <td className="px-3 py-2">
                <div className="flex items-center gap-2">
                  <span className="bg-[#72bbef] text-white px-2 py-[2px] text-[11px] rounded">
                    {item?.type}
                  </span>
                  <div>
                    <div className="text-[12px] font-semibold">
                      {item?.eventName}
                    </div>

                    <div className="text-[10px] uppercase text-gray-500">
                      {item?.marketName}
                    </div>
                  </div>
                </div>
              </td>

              <td className="px-3 py-2 text-right text-[12px]">
                {item?.selectionName
                  ? `${item?.selectionName}/100`
                  : item?.userRate}
              </td>

              <td className="px-3 py-2 text-right text-[12px]">
                {item?.stake?.toFixed(2)}
              </td>
            </tr>
          </React.Fragment>
        ))}
      </tbody>
    </table>
  </div>
);

export default OpenBets;

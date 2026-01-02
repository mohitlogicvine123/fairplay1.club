import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBets } from "../../store/slices/openBets/openBets";

const BetsModal = ({ show, onClose }) => {
  const dispatch = useDispatch();
  const isAutenticated = useSelector((state) => state.user.token);
  const openBets = useSelector((state) => state.openBets.data);

  const [activeTab, setActiveTab] = useState("matched");

  useEffect(() => {
    if (!isAutenticated) return;
    dispatch(fetchBets({ deleted: false, result: "ACTIVE" }));
  }, [dispatch, isAutenticated]);
    useEffect(() => {
        if (show) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [show]);


  if (!show) return null;

  const formatDate = (date) =>
    date ? new Date(date).toLocaleString("en-IN") : "-";

  return (
     <div className="fixed inset-0 h-screen bg-black bg-opacity-40 z-50 flex justify-center items-start p-2">
        <div className="w-full bg-[#DEDDDD] md:w-[450px] h-auto animate-slideDown p-3">
            <button className="text-sm absolute top-1 right-1 font-bold" onClick={onClose}>
                ✖
            </button>
            <div className="flex items-center justify-center border-b border-black mt-1">
                <button
                onClick={() => setActiveTab("matched")}
                className={`border text-xs px-[18px] font-medium py-2.5 rounded-t ${
                    activeTab === "matched" 
                    ?  "bg-gradient-gold text-white border-white"
                    : "text-black border-transparent"
                }`}
                >
                Matched
                </button>

                <button
                onClick={() => setActiveTab("unmatched")}
                className={`border text-xs px-[18px] font-medium py-2.5 rounded-t  ${
                    activeTab === "unmatched"
                    ? "bg-gradient-gold text-white border-white"
                    : "text-black border-transparent"
                }`}
                >
                Unmatched
                </button>
            </div>
            <div className="max-h-[350px] mt-1 overflow-y-auto">

            {activeTab === "matched" ? (
                // ------- MATCHED BETS LIST -------
                <div className="bg-white overflow-hidden">
                    <div className="p-3">

                        {openBets.length === 0 ? (
                        <div className="w-full bg-white border rounded-md flex justify-center items-center px-3 py-1 text-[12px] text-gray-700 shadow-sm">
                            You have no Matched Bets
                        </div>
                        ) : (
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
                                {openBets.map((item) => (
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
                        )}

                    </div>
                </div>
            ) : (
                // ------- UNMATCHED BETS -------
                <div className="text-center bg-white py-5 text-[14px] text-gray-700">
                You have no unmatched bets
                </div>
            )}

            </div>
      </div>
    </div>
  );
};

export default BetsModal;

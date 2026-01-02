import React from "react";
import { RiCloseFill } from "react-icons/ri";
import ChangeBtnValue from "../../pages/changeBtnValue";            
import ChangeStakeModal from "../changeStakeModal";
import useIsMobileView from "../../hooks/useIsMobile";

const EditStakeWrapper = ({ open, onClose }) => {
  const { isMobileView } = useIsMobileView();
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex justify-center items-start pt-10">
      <div
        className="
          bg-white w-[92%] max-w-md rounded-xl shadow-lg 
          overflow-hidden animate-slideDown max-h-[94vh] flex flex-col
        "
      >
         {isMobileView ? (
        <div className="bg-gradient-gold px-4 py-2 text-white font-semibold flex justify-between items-center">
          <span>Stake Setting</span>
          <button onClick={onClose} className="text-white text-xl">
            <RiCloseFill />
          </button>
        </div>) :""}

        {/* BODY */}
        <div className="overflow-y-auto ">
          {isMobileView ? (
            <ChangeStakeModal onClose={onClose} />
          ) : (
            <ChangeBtnValue onClose={onClose} />
          )}
        </div>
      </div>
    </div>
  );
};

export default EditStakeWrapper;

import React, { useState } from "react";
import { FaPen, FaCheck } from "react-icons/fa";

const ClickBetting = () => {
  const [isEnabled, setIsEnabled] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [amounts, setAmounts] = useState([100, 500, 1000, 5000]);
  const [selectedIndex, setSelectedIndex] = useState(3);
  const [tempAmounts, setTempAmounts] = useState([...amounts]);

  const handleAmountClick = (index) => {
    if (!editMode && isEnabled) setSelectedIndex(index);
  };

  const handleInputChange = (value, index) => {
    const newValues = [...tempAmounts];
    newValues[index] = value;
    setTempAmounts(newValues);
  };

  const handleEditToggle = () => {
    if (editMode) {
      setAmounts([...tempAmounts]);
    } else {
      setTempAmounts([...amounts]);
    }
    setEditMode(!editMode);
  };

  return (
    <div className="bg-theme2 fixed xl:w-[58%] w-[98%] max-xl:left-[50%] max-xl:-translate-x-[50%] mx-auto bottom-0 rounded-t-md text-white px-3 py-2 z-20">
      <label className="flex items-center gap-2 font-semibold whitespace-nowrap">
        <input
          type="checkbox"
          checked={isEnabled}
          onChange={(e) => setIsEnabled(e.target.checked)}
          className="accent-blue-500 w-[14px] h-[14px]"
        />
        <span>1 Click Betting</span>
      </label>

      <div className="flex items-center gap-2 flex-1 mt-1">
        {amounts.map((amt, index) => (
          <div key={index} className="w-[22%]">
            {editMode ? (
              <input
                type="number"
                value={tempAmounts[index]}
                onChange={(e) => handleInputChange(e.target.value, index)}
                className="w-full px-2 py-1 text-[#495057] text-sm rounded outline-none"
              />
            ) : (
              <button
                onClick={() => handleAmountClick(index)}
                className={`w-full px-2 py-1 rounded text-sm text-[#495057] font-semibold ${
                  selectedIndex === index
                    ? "bg-[#173baf] text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                } ${!isEnabled ? "opacity-60 cursor-not-allowed" : ""}`}
                disabled={!isEnabled}
              >
                {amt}
              </button>
            )}
          </div>
        ))}
      <button
        onClick={handleEditToggle}
        className="bg-theme1 w-[12%] text-white rounded p-2 flex items-center justify-center"
      >
        {editMode ? <FaCheck /> : <FaPen />}
      </button>
      </div>

    </div>
  );
};

export default ClickBetting;

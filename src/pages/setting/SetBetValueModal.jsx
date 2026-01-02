import React, { useEffect, useState } from "react";
import { MdClose } from "react-icons/md";
import { useDispatch } from "react-redux";
import { closeSetValueModal } from "../../store/slices/modalSlice/modalSlice";

const SetBetValueModal = () => {
  const dispatch = useDispatch();
  const [animateIn, setAnimateIn] = useState(false);

  useEffect(() => {
    // Trigger entry animation
    setTimeout(() => setAnimateIn(true), 10);
  }, []);

  const defaultStakes = [
    { label: "1k", value: "1000" },
    { label: "2k", value: "2000" },
    { label: "5k", value: "5000" },
    { label: "10k", value: "10000" },
    { label: "20k", value: "20000" },
    { label: "25k", value: "25000" },
    { label: "50k", value: "50000" },
    { label: "75k", value: "75000" },
  ];

  const [stakesInput, setStakesInput] = useState(defaultStakes);

  const handleLabelChange = (e, index) => {
    const updated = [...stakesInput];
    updated[index].label = e.target.value;
    setStakesInput(updated);
  };

  const handleValueChange = (e, index) => {
    const newVal = e.target.value;
    if (/^\d*$/.test(newVal)) {
      const updated = [...stakesInput];
      updated[index].value = newVal;
      setStakesInput(updated);
    }
  };

  const handleSubmit = () => {
    console.log("Updated Stakes:", stakesInput);
    alert("Stakes updated! Check console for details.");
  };

  const handleClose = () => {
    setAnimateIn(false);
    setTimeout(() => dispatch(closeSetValueModal()), 300);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center px-3">
      <div
        className={`bg-white w-full max-w-md p-[1px] overflow-hidden shadow-lg transform transition-all duration-300 ease-in-out ${
          animateIn ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
        }`}
      >
        <div className="bg-theme2 flex items-center justify-between px-1">
          <div className="text-white text-[24px] pl-4">Change Button Values</div>
          <button
            className="text-white text-lg font-bold"
            onClick={handleClose}
          >
            <MdClose />
          </button>
        </div>

        <div className="p-1 mb-4">
          <div className="grid grid-cols-2 gap-2 mb-3 font-semibold text-sm">
            <div>Price Label</div>
            <div>Price Value</div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {stakesInput.map((item, index) => (
              <React.Fragment key={index}>
                <input
                  className="px-2 h-9 border border-gray-300 rounded focus:outline-none w-full"
                  value={item.label}
                  onChange={(e) => handleLabelChange(e, index)}
                />
                <input
                  className="px-2 h-9 border border-gray-300 rounded focus:outline-none w-full"
                  value={item.value}
                  onChange={(e) => handleValueChange(e, index)}
                />
              </React.Fragment>
            ))}
          </div>

          <div className="mt-2">
            <button
              onClick={handleSubmit}
              className="md:bg-[#007bff] bg-theme1 max-md:w-full hover:bg-[#0069d9] transition-all ease-in-out duration-300 h-full px-4 md:rounded-[4px] py-1.5 max-md:text-[14px] text-white"
            >
              Update
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SetBetValueModal;

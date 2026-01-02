import React, { useEffect, useState } from "react";
import { showToast } from "../../components/toast/customToast";
import { fetchStakeButtons, updateStakeButtons } from "../../store/slices/stakesSlice/stakesSlice";
import { useDispatch, useSelector } from "react-redux";
import AppLoading from "../../components/ui/Loadings/AppLoading";

const ChangeBtnValue = ({onClose}) => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(state => !!state.user.token);
  const { defaultStakes, loading } = useSelector((state) => state.stakes);
  const [stakesInput, setStakesInput] = useState([]);


  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchStakeButtons());
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (defaultStakes.length > 0) {
      const formatted = defaultStakes.map((obj) => {
        const keyLabel = Object.keys(obj).find((k) => k.startsWith("label"));
        const keyPrice = Object.keys(obj).find((k) => k.startsWith("price"));

        return {
          label: obj[keyLabel],
          value: obj[keyPrice],
        };
      });

      setStakesInput(formatted);
    }
  }, [defaultStakes]);


  const handleLabelChange = (e, index) => {
    const updated = [...stakesInput];
    updated[index].label = e.target.value;
    setStakesInput(updated);
  };

  const handleLabelBlur = (index) => {
    const updated = [...stakesInput];
    if (!updated[index].label || updated[index].label.trim() === "") {
      updated[index].label = String(updated[index].value || "1");
      setStakesInput(updated);
    }
  };

  const handleValueChange = (e, index) => {
    const newVal = e.target.value;
    if (/^\d*$/.test(newVal)) {
      const updated = [...stakesInput];
      updated[index].value = newVal;
      setStakesInput(updated);
    }
  };

  const handleValueBlur = (index) => {
    const updated = [...stakesInput];
    const currentValue = updated[index].value;
    
    // Check if empty, NaN, or invalid
    if (
      !currentValue || 
      currentValue === "" || 
      isNaN(Number(currentValue)) || 
      Number(currentValue) <= 0
    ) {
      updated[index].value = "1";
      setStakesInput(updated);
    }
  };


  const handleSubmit = () => {
    const payload = {};

    const sortedStakes = [...stakesInput].sort((a, b) => Number(a.value) - Number(b.value));

    sortedStakes.forEach((item, idx) => {
      payload[`label${idx + 1}`] = item.label;
      payload[`price${idx + 1}`] = Number(item.value);
    });

    payload.type = "game";
    dispatch(updateStakeButtons(payload)).unwrap()
    .then((res) => {
      if(res?.success) {
        showToast.success("Stack Updated Successfully");
        dispatch(fetchStakeButtons());
      } else {
        showToast.error(res?.message || 'Failed to update Stack')
      }
    })
    .catch((err) => {
      console.log(err);
      showToast.error("Failed to update Stack");
    });
  };


  const handleCancel = () => {
    setStakesInput(defaultStakes);
    onClose()
  };

  return (
    <div className="md:px-4 px-2 md:pt-4 pt-2 bg-[#f8f8f8]">
      <div className="rounded-[6px] border-gray-300 mb-3 max-md:mt-2 overflow-hidden max-md:bg-[#202020]">
        <h2 className="md:text-[18px] md:font-semibold md:hidden text-gray-800 max-md:bg-gradient-gold max-md:text-white max-md:px-2 max-md:py-2">Stake Settting</h2>
        <div className="max-md:p-6">
          <div className="grid grid-cols-2 md:gap-2 gap-6">
            {(stakesInput?.length>0)?
              stakesInput?.slice(0, 8)?.map((item, index) => (
                <React.Fragment key={index}>
                  <div>
                    <label className="block md:text-xs md:text-[#333] text-[#666]">
                      Button Name
                    </label>
                    <input
                      className="w-full md:h-[30px] h-[44px] md:text-xs text-sm px-2 border-2 border-[#ddd] text-[#212529] rounded focus:outline-[#006de2]"
                      value={item.label}
                      onChange={(e) => handleLabelChange(e, index)}
                      onBlur={() => handleLabelBlur(index)}
                      type="text"
                      placeholder={`StackVal${index}`}
                    />
                  </div>

                  <div>
                    <label className="block md:text-xs md:text-[#333] text-[#666]">
                      Button Value
                    </label>
                    <input
                      className="w-full md:h-[30px] h-[44px] md:text-xs text-sm px-2 border-2 border-[#ddd] text-[#212529] rounded focus:outline-[#006de2]"
                      value={item.value}
                      onInput={(e) => { 
                        e.target.value = e.target.value.replace(/[^0-9]/g, '');
                      }}
                      onChange={(e) => handleValueChange(e, index)}
                      onBlur={() => handleValueBlur(index)}
                      type="number"
                      placeholder={`StackVal${index}`}
                    />
                  </div>
                </React.Fragment>
              ))
              : null
            }
          </div>
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              onClick={handleCancel}
              disabled={loading}
              className="px-4 py-1.5 text-xs border max-md:hidden border-gray-400 rounded hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="px-5 md:py-1.5 py-2.5 md:text-xs text-sm max-md:w-full bg-green-700 md:border max-md:bg-gradient-gold border-green-700 hover:bg-green-700 text-white rounded"
            >
              Save
            </button>
          </div>
        </div>
      </div>
      {loading&& <AppLoading />}
    </div>
  );
};

export default ChangeBtnValue;

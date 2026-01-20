import React, { useEffect, useState } from "react";
import { showToast } from "../../components/toast/customToast";
import { fetchStakeButtons, updateStakeButtons } from "../../store/slices/stakesSlice/stakesSlice";
import { useDispatch, useSelector } from "react-redux";
import AppLoading from "../ui/Loadings/AppLoading";

const ChangeStakeModal = ({onClose}) => {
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
        onClose();
      } else {
        showToast.error(res?.message || 'Failed to update Stack')
      }
    })
    .catch((err) => {
      console.log(err);
      showToast.error("Failed to update Stack");
    });
  };


  return (
    <div className="px-2 pt-0 bg-white">
      <div className="rounded-[6px] mb-3 overflow-hidden">

        <div className="p-2">
          <div className="grid grid-cols-2 gap-8">
            {(stakesInput?.length>0)?
              stakesInput.map((item, index) => (
                <React.Fragment key={index}>
                  <div>
                    <label className="block text-xs text-gray-700">Button Name</label>
                    <input
                      className="w-full h-[40px] text-sm px-2 border border-gray-300 rounded"
                      value={item.label}
                      onChange={(e) => handleLabelChange(e, index)}
                      onBlur={() => handleLabelBlur(index)}
                      type="text"
                      placeholder={`StackVal${index}`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-gray-700">Button Value</label>
                    <input
                      className="w-full h-[40px] text-sm px-2 border border-gray-300 rounded"
                      value={item.value}
                      onInput={(e) => { e.target.value = e.target.value.replace(/[^0-9]/g, ''); }}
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

          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="px-5 py-2 w-full text-sm bg-gradient-gold text-white rounded"
            >
           Edit
            </button>
          </div>
        </div>
      </div>
      {loading&& <AppLoading />}
    </div>
  );
};

export default ChangeStakeModal;

// PlaceBet.jsx
import React, { memo, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { RiCloseFill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { clearBetPlacingData, setIsSubmitting, setStake } from "../../store/slices/betPlacingSlice/betPlacingSlice";
import { formatBetPlacePayload, minmaxformatter } from "../../utils/formatters";
import { postAPIAuth } from "../../services/apiInstance";
import { fetchBets } from "../../store/slices/openBets/openBets";
import { showToast } from "../../components/toast/customToast";
import { openSetValueModal, closeSetValueModal } from "../../store/slices/modalSlice/modalSlice";
import ChangeStakeModal from "../changeStakeModal";
import EditStakeWrapper from "../editStakeWrapper";


const PlaceBet = () => {
  const dispatch = useDispatch();
  const betPlacing = useSelector(state => state.betPlacing);
  const isSetValueModalOpen = useSelector(state => state.modal.setValueModal);
  const token = useSelector(state => state.user.token);
  const { defaultStakes } = useSelector((state) => state.stakes);
  
  const handlePlaceBet = async () => {
    if(!token) return;

    try{
      dispatch(setIsSubmitting(true));
      
      const payload = await formatBetPlacePayload(token, betPlacing);
      const res = await postAPIAuth('/createBetAPI', payload);

      if(res?.data?.success) {
        showToast.success(res?.data?.message);
      } else {
        showToast.error(res?.data?.message || 'Failed to Place Bet!');
      }
    } catch(err) {
      console.log('err: ', err);
      showToast.error(err?.message || 'Failed to Place Bet!');
    } finally {
      dispatch(clearBetPlacingData());
      dispatch(fetchBets({deleted: false, result: 'ACTIVE'}));
    }
  };


  const handleStakeAddition = (newStake) => {
    let prevStake = !isNaN(Number(betPlacing?.stake))? Number(betPlacing?.stake) : 0;
    let nStake = !isNaN(Number(newStake))? Number(newStake) : 0;
    dispatch(setStake(nStake + prevStake));
  }


  const setMinMaxStake = (type='min') => {
    if (defaultStakes?.length>0) {
      let min = Infinity;
      let max = -Infinity;
      defaultStakes?.slice(0, 8).forEach(obj => {
        Object.keys(obj).forEach(key => {
          if (key.startsWith("price")) {
            const value = obj[key];
    
            if (typeof value === "number") {
              min = Math.min(min, value);
              max = Math.max(max, value);
            }
          }
        });
      });

      if(type == 'min' && !isNaN(min)) {
        dispatch(setStake(min));
      } else if (type == 'max' && !isNaN(max)) {
        dispatch(setStake(max));
      }
    }
  }

  return (
    <>
      {/* ───────── DESKTOP / XL+  (same as before) ───────── */}
      <div className="hidden xl:block relative">
        <div className="bg-white rounded-xl shadow-lg border w-full overflow-hidden">
          <div className="relative bg-[#7f7f7f] justify-between flex items-center px-3 h-[30px] font-semibold text-white overflow-hidden">
            <div
              className={`absolute left-0 top-0 h-full w-[45%] ${betPlacing?.isBack? 'bg-[#72bbef]' : 'bg-[#f8d0ce]'}`}
              style={{ clipPath: "polygon(0 0, 100% 0, 75% 100%, 0% 100%)" }}
            />
            <div className="absolute right-0 top-0 h-full w-[55%] bg-[#7f7f7f] rounded-tr-md" />
            <div className="relative z-10 text-[12px] tracking-wide">
              BET SLIP
            </div>
            <RiCloseFill
              onClick={() => { dispatch(clearBetPlacingData()); }}
              className="cursor-pointer text-xl relative"
            />
          </div>

          <div className="p-[5px] shadow-custom-gray">
            <div className={`border-2 ${betPlacing?.isBack? 'border-[#a5d9fe]' : 'border-[#f8d0ce]'} p-3 rounded-[12px]`}>
              <div className="text-[10.8px] leading-tight text-[#333]">
                {betPlacing?.eventName}
              </div>
              <div className="text-[10.8px] text-[#333] mb-2">
                {(betPlacing?.marketType == 'SESSION')? betPlacing?.marketName : betPlacing?.runnerName}
              </div>

              <div className="grid grid-cols-2 gap-2 items-center mb-3 ">
                <div className="flex items-center border-[#00000061] bg-white border rounded-[5px] h-[34px] shadow-sm">
                  <button className="px-2 text-lg font-bold text-gray-500" disabled>
                    -
                  </button>
                  <input
                    type="text"
                    value={betPlacing?.marketType == 'SESSION'? betPlacing.size : betPlacing.price}
                    readOnly
                    className="w-full bg-transparent outline-none text-xs font-semibold px-2"
                  />
                  <button className="px-2 text-lg font-bold text-gray-500" disabled>
                    +
                  </button>
                </div>

                <input
                  type="number"
                  value={betPlacing?.stake !== '' && betPlacing?.stake != null? betPlacing.stake : ''}
                  onInput={(e) => { e.target.value = e.target.value.replace(/[^0-9]/g, '') }}
                  onChange={(e) => { dispatch(setStake(e.target.value)); }}
                  className="flex items-center border-[#00000061] text-sm px-2 bg-white border rounded-[5px] h-[34px] shadow-sm"
                  placeholder="Stakes"
                />
              </div>

              {/* quick stakes */}
              <div className="grid grid-cols-4 gap-1 mb-3">
                {(defaultStakes?.length>0)?
                  defaultStakes?.slice(0, 8)?.map((item, index) => (
                    <button
                      key={`desktop-quick-${index}`}
                      className="text-center py-1 hover:bg-[linear-gradient(180deg,#a5d9fe_0%,#0469b1_100%)] hover:text-white border border-[#a9d4ff] text-[#0077cc] text-[13px] rounded-full"
                      onClick={()=> { 
                        if(item?.[`price${index+1}`]) {
                          handleStakeAddition(item?.[`price${index+1}`]); 
                        }
                      }}
                    >
                      {item?.[`label${index+1}`]}
                    </button>
                  ))
                  : null
                }
              </div>

              {/* MIN / MAX / EDIT STAKE / CLEAR */}
              <div className="flex gap-1 mb-4">
                <button 
                  className="bg-[#ffd400] text-black font-semibold rounded-full px-4 py-1 text-[10px] h-[28px] w-full"
                  onClick={()=> { setMinMaxStake('min'); }}
                >
                  MIN
                </button>

                <button 
                  className="bg-[#82b5ff] text-black font-semibold rounded-full px-4 py-1 text-[10px] h-[28px] w-full"
                  onClick={()=> { setMinMaxStake('max'); }}
                >
                  MAX
                </button>

                <button
                  className="bg-[#b7ffb7] text-black font-semibold rounded-full px-4 py-1 text-[10px] h-[28px] w-full"
                  onClick={() => dispatch(openSetValueModal())}
                >
                  EDIT STAKE
                </button>

                <button
                  className="bg-[#fff799] text-black font-semibold rounded-full px-4 py-1 text-[10px] h-[28px] w-full"
                  onClick={() => {dispatch(setStake(''));}}
                >
                  CLEAR
                </button>
              </div>

              {/* bottom buttons */}
              <div className="flex justify-between px-2">
                <button
                  className="w-[48%] border border-[#6fa8dc] text-[#6fa8dc] rounded-full py-2 text-[14px] bg-white"
                  onClick={()=> { dispatch(clearBetPlacingData()); }}
                >
                  Cancel Order
                </button>

                <button
                  onClick={handlePlaceBet}
                  className={`w-[48%] bg-[#4caf50] rounded-full py-2 text-sm font-semibold text-white disabled:text-[#999999] disabled:bg-[#F5F5F5] disabled:border-[#F5F5F5]`}
                  disabled={Number(betPlacing.stake) <= 0 || betPlacing?.isSubmitting}
                >
                  Place Order
                </button>
              </div>
            </div>
          </div>
        </div>
        {(betPlacing?.isSubmitting)&& (
          <div className="absolute flex justify-center items-center h-full top-0 inset-x-0 bg-[#eeeeee57]">
            <div>
              <FontAwesomeIcon 
                icon={faSpinner} 
                className="text-xl animate-spin"
              />
            </div>
          </div>
        )}
      </div>

      {/* ───────── MOBILE / < XL  (match reference) ───────── */}
      <div className={`relative xl:hidden p-[5px] ${betPlacing?.isBack? 'bg-[#bfe7ff]' : 'bg-[#ffd6dd]'}`}>

        <div className='flex justify-between items-center py-1 px-1'>
          <div className="flex flex-col text-xs leading-[1.2]">
            {(betPlacing?.marketType == 'SESSION')? betPlacing?.marketName : betPlacing?.runnerName}
            <strong>{betPlacing?.eventName}</strong>
          </div>
          <div className="flex flex-col text-xs leading-[1.2]">
            <small>MIN BET: {(!betPlacing?.limitStatus && betPlacing?.marketType!='Toss')? (betPlacing?.completeMarket?.minlimit || 0) : minmaxformatter(betPlacing?.minMaxAll, betPlacing?.eventTypeId, betPlacing?.marketType)?.min}</small>
            <small>MAX BET: {(!betPlacing?.limitStatus && betPlacing?.marketType!='Toss')? (betPlacing?.completeMarket?.maxlimit || 0) : minmaxformatter(betPlacing?.minMaxAll, betPlacing?.eventTypeId, betPlacing?.marketType)?.max}</small>
          </div>
        </div>
        
        <div className="grid grid-cols-2 text-[11px] font-medium">
          <div>Odds</div>
          <div>Stake</div>
        </div>

        <div className="">
          <div className="grid grid-cols-2 gap-1">
            <div className="flex items-center bg-white border-[#00000040] rounded-[4px] h-[34px] overflow-hidden">
              <button
                className="px-3 pb-1 text-2xl flex items-center justify-center leading-[24px] font-bold bg-gradient-gold h-full"
                disabled
              >
                -
              </button>
              <input
                type="text"
                value={betPlacing?.marketType == 'SESSION'? betPlacing.size : betPlacing.price}
                readOnly
                className="w-full text-center bg-transparent outline-none text-[13px] font-semibold"
              />
              <button
                className="px-3 pb-1 text-2xl flex items-center justify-center leading-[24px] font-bold bg-gradient-gold h-full"
                disabled
              >
                +
              </button>
            </div>

            <input
              type="number"
              value={betPlacing?.stake !== '' && betPlacing?.stake != null? betPlacing.stake : ''}
              onInput={(e) => { e.target.value = e.target.value.replace(/[^0-9]/g, '') }}
              onChange={(e) => { dispatch(setStake(e.target.value)); }}
              className="bg-white border border-[#00000040] rounded-[4px] h-[34px] px-2 text-[13px] outline-none text-center"
              placeholder="00"
            />
          </div>

          <div className="w-full flex justify-around flex-[1_1] flex-wrap mb-1.5">
            {(defaultStakes?.length>0)?
              defaultStakes?.slice(0, 8).map((item, index) => (
                <button
                  key={`quick-button-${index}`}
                  className="mt-1.5 w-[calc(25%-3px)] bg-white border-none rounded-[5px] font-semibold text-xs h-[35px] text-[#222]"
                  onClick={()=> { 
                    if(item?.[`price${index+1}`]) {
                      handleStakeAddition(item?.[`price${index+1}`]); 
                    }
                  }}
                >
                  {item?.[`label${index+1}`]}
                </button>
              ))
              : null
            }
          </div>

          <div className="grid grid-cols-4 gap-1 mb-2">
            <button 
              className="h-[30px] text-[11px] font-semibold rounded-[4px] bg-[#ffd400]"
              onClick={()=> { setMinMaxStake('min'); }}
            >
              MIN
            </button>
            <button 
              className="h-[30px] text-[11px] font-semibold rounded-[4px] bg-[#82b5ff]"
              onClick={()=> { setMinMaxStake('max'); }}
            >
              MAX
            </button>
            <button
              className="h-[30px] text-[11px] font-semibold rounded-[4px] bg-[#b7ffb7]"
              onClick={() => dispatch(openSetValueModal())}
            >
              EDIT STAKE
            </button>
            <button
              className="h-[30px] text-[11px] font-semibold rounded-[4px] bg-[#fff799]"
              onClick={() => {dispatch(setStake(''));}}
            >
              CLEAR
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1">
            <button
              className="h-[34px] rounded-[4px] text-[13px] font-semibold border border-[#6fa8dc] bg-white text-[#333]"
              onClick={()=> { dispatch(clearBetPlacingData()); }}
            >
              CANCEL
            </button>
            <button
              onClick={handlePlaceBet}
              disabled={Number(betPlacing.stake) <= 0 || betPlacing?.isSubmitting}
              className={`h-[34px] rounded-[4px] text-[13px] font-semibold bg-[#1aa34a] text-white`}
            >
              PLACE BET
            </button>
          </div>
        </div>

        {(betPlacing?.isSubmitting)&& (
          <div className="absolute flex justify-center items-center h-full top-0 inset-x-0 bg-[#eeeeee57]">
            <div>
              <FontAwesomeIcon 
                icon={faSpinner} 
                className="text-xl animate-spin"
              />
            </div>
          </div>
        )}
      </div>
<EditStakeWrapper
  open={isSetValueModalOpen}
  onClose={() => dispatch(closeSetValueModal())}
/>


    </>
  );
};

export default memo(PlaceBet);

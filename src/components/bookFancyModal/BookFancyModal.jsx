import { useDispatch, useSelector } from "react-redux";
import { closeBookModal } from "../../store/slices/modalSlice/modalSlice";
import { useEffect, useState } from "react";

const BookFancyModal = ({openBets, selectedFancy,runsYes,runsNo}) => {
  const dispatch = useDispatch()
  const {bookModal} = useSelector(state => state.modal)
  const [bookDataArray, setBookDataArray] = useState([])

  const handleClose = ()=> {
    setBookDataArray([])
    dispatch(closeBookModal())
  }
  const returnRollingCommissionTable = (data) => {
    const allEntries = Object?.entries(data||{}).map(([key, value]) => {
      return { key, value };
    });
    return allEntries
  }

  useEffect(() => {
    const array = [];
    
    if (openBets?.length && bookModal) {
      // Filter and sort the data
      const bookData = openBets
      ?.filter((item) => item?.type === 'fancy' && item?.selectionId === selectedFancy)
      ?.sort((a, b) => Number(a?.fancyOdds) - Number(b?.fancyOdds));
     
      if (bookData?.length) {
        // Calculate the global range
        // const currentOdds = bookData?.betType == 'no'  ? runsNo : runsYes;
        const allOdds = bookData.map((item) => Number(item?.fancyOdds));
        const globalLowerBound = Math.min(runsNo) - 10;
        const globalUpperBound = Math.max(runsYes) + 10;
        
        // Create a range from the global bounds
        for (let i = 0; i < bookData.length; i++) {
          const amount = bookData[i]?.amount;
          const potentialWin = bookData[i]?.potentialWin;
          
          const element = {};
          // Loop through the global range
          for (let j = globalLowerBound; j <= globalUpperBound; j++) {
            if(bookData[i]?.betType === 'lay' || bookData[i]?.betType === 'no'){
              if (j < allOdds?.[i]) {
                element[j] =
                  // (bookData[i]?.betType === 'lay' || bookData[i]?.betType === 'no') && i > allOdds?.[0]
                   i > allOdds?.[i]
                    ? -amount
                    : potentialWin;
              } else if (j === allOdds?.[i]) {
                element[j] =
                  // (bookData[i]?.betType === 'lay' || bookData[i]?.betType === 'no') && i >= allOdds?.[0]
                   i <= allOdds?.[i]
                    ? -amount
                    : potentialWin;
              } else {
                element[j] =
                //  ( bookData[i]?.betType === 'lay' || bookData[i]?.betType === 'no')  && i < allOdds?.[0]
                  i < allOdds?.[i]
                    ? -amount
                    : potentialWin;
              }
            }else if(bookData[i]?.betType === 'back' || bookData[i]?.betType === 'yes'){
              if (j < allOdds?.[i]) {
                element[j] =
                // (bookData[i]?.betType === 'lay' || bookData[i]?.betType === 'no') && i > allOdds?.[0]
                j < allOdds?.[i]
                
                ? -amount
                : potentialWin;
              } else if (j === allOdds?.[i]) {
                element[j] =
                // (bookData[i]?.betType === 'lay' || bookData[i]?.betType === 'no') && i >= allOdds?.[0]
                j== allOdds?.[i]
                ? 
                 potentialWin : -amount

              } else {
                element[j] =
                //  ( bookData[i]?.betType === 'lay' || bookData[i]?.betType === 'no')  && i < allOdds?.[0]
                  i > allOdds?.[i]
                    ? -amount
                    : potentialWin;
              }
            }
          }
          // console.log(element,'element')
          // Push the element to the array
          array.push(element);
        }
  
        // Aggregate all elements into the final result
        if (array?.length) {
          const result = array.reduce((acc, curr) => {
            Object.keys(curr).forEach((key) => {
              acc[key] = (acc[key] || 0) + curr[key];
            });
            return acc;
          }, {});
  
          setBookDataArray(result);
        }
      }
    }
  }, [openBets, selectedFancy, bookModal]);
   

  return (
    <>
      <div onClick={handleClose} className={`h-dvh w-full fixed z-[500] top-0 left-0 items-center justify-center bg-black/40 transition-all duration-500 ease-in-out ${bookModal ? 'flex' : 'hidden'}`} style={{backdropFilter: 'blur(4px)'}}>
        <div className="w-full md:mt-0 sm:max-w-lg xl:p-0 relative z-10 mx-3 h-[95dvh] overflow-hidden flex items-center">
          <div onClick={(e)=> {e.stopPropagation()}} className="max-h-full w-full overflow-hidden flex flex-col bg-white rounded-lg shadow dark:border">
            <div className="modal-header flex-shrink-0 flex px-4 py-3 items-center justify-between border-b border-gray-200">
              <div className="title text-lg font-semibold">Book</div>
              <button onClick={handleClose}>
                <img className="h-3 object-contain" src="assets/img/closeIcon.png" alt="" />
              </button>
            </div>
            <div className="modal-body flex-1 overflow-y-auto text-md relative">
              <div className="overflow-y-auto w-full">
                <table className="w-full">
                  <tbody>
                    {
                      returnRollingCommissionTable(bookDataArray)?.length ? 
                      returnRollingCommissionTable(bookDataArray)?.map(item => (
                        <>
                        {
                          item?.key < 0 ? "" :
                          <tr>
                            <td className={`font-semibold text-left py-2 px-4 border text-nowrap w-60 overflow-hidden capitalize ${item?.value > 0 ? 'bg-[#72bbef]' : 'bg-[#faa9ba]'}`}>{item?.key}</td>
                            <td className={`text-left py-2 px-4 border text-nowrap ${item?.value > 0 ? 'bg-[#72bbef]' : 'bg-[#faa9ba]'}`}>{item?.value}</td>
                          </tr>
                        }
                        </>
                      ))
                      : <tr>
                        <td colSpan={2} className="text-center py-4">
                          No Data Available
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default BookFancyModal
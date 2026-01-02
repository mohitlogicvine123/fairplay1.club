import React, { useEffect, useState } from 'react'
import { postAPIAuth, putAPIAuth } from '../../services/apiInstance';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserDetails } from '../../store/slices/userSlice/userDetailSlice';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
import SetBetValueModal from './SetBetValueModal';
const index = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [activeMode, setActiveMode] = useState('game');
  const [showModal, setShowModal] = useState(false)
  const user = useSelector(state => state.userDetails)

  const buildGameStakes = () => {
    return [
      { label: '1k', value: user?.data?.betBidValue?.[2] || '1000' },
      { label: '2k', value: user?.data?.betBidValue?.[3] || '2000' },
      { label: '5k', value: user?.data?.betBidValue?.[4] || '5000' },
      { label: '10k', value: user?.data?.betBidValue?.[5] || '10000' },
      { label: '20k', value: user?.data?.betBidValue?.[6] || '20000' },
      { label: '25k', value: user?.data?.betBidValue?.[7] || '25000' },
      { label: '50k', value: user?.data?.betBidValue?.[8] || '50000' },
      { label: '75k', value: user?.data?.betBidValue?.[9] || '75000' },
    ];
  };

  useEffect(() => {
    if (activeMode === 'game' && user?.data?.betBidValue?.length) {
      setStakesInput(buildGameStakes());
    }
  }, [user?.data?.betBidValue, activeMode]);


  const casinoStakes = [
    { label: '25', value: '25' },
    { label: '50', value: '50' },
    { label: '100', value: '100' },
    { label: '200', value: '200' },
    { label: '500', value: '500' },
  ];

  const [stakesInput, setStakesInput] = useState([]);

  const handleGameClick = () => {
    setActiveMode('game');
    setStakesInput(buildGameStakes());
  };

  const handleCasinoClick = () => {
    setActiveMode('casino');
    setStakesInput(casinoStakes);
  };



  const handleLabelChange = (e, index) => {
    const updated = [...stakesInput];
    updated[index].label = e.target.value;
    setStakesInput(updated);
  };

  const handleValueChange = (e, index) => {
    if (!isNaN(e.target.value)) {
      const updated = [...stakesInput];
      updated[index].value = e.target.value;
      setStakesInput(updated);
    }
  };


  const handleSubmit = async () => {
    let obj = {
      betBidValue: stakesInput.map(item => item.value),
    };
    try {
      const res = await putAPIAuth('user/updateUserProfile', obj);
      toast.success(res?.data?.data?.message, {
        autoClose: 1000,
      });
      navigate('/home');
      dispatch(fetchUserDetails());
    } catch (error) {
      toast.error(error?.data?.message);
      console.log(error);
    }
  };


  useEffect(() => {
    dispatch(fetchUserDetails());
  }, []);




  return (
    <div className='bg-slate-100 rounded-sm shadow-md'>
      <div>
        <button onClick={() => setShowModal(true)} className="bg-blue-500 text-white p-2 rounded">Open Bet Modal</button>

        {showModal && <SetBetValueModal onClose={() => setShowModal(false)} />}
      </div>
      <div className='bg-gradient-seablue font-bold text-[15px] px-2 py-1 w-full text-white'>
        Set Button Value
      </div>
      <div className='flex items-center gap-2 my-2'>
        <button
          className={`border-b-2 w-[80px] ${activeMode === 'game' ? 'border-black' : 'border-transparent'}`}
          onClick={handleGameClick}
        >
          Game
        </button>
        <button
          className={`border-b-2 w-[80px] ${activeMode === 'casino' ? 'border-black' : 'border-transparent'}`}
          onClick={handleCasinoClick}
        >
          Casino
        </button>
      </div>

      <div className='p-3'>
        <h1 className='font-semibold text-[15px] text-gray-700'>Price Label</h1>
        <h1 className='font-semibold text-[15px] text-gray-700'>Price Value</h1>
        <div className="grid grid-cols-2 gap-3 my-3 sm:max-w-[400px]">
          {stakesInput.map((item, index) => (
            <React.Fragment key={index}>
              <input
                className="p-1 w-full bg-white outline-none text-center text-sm border border-gray-300 rounded"
                value={item.label}
                onChange={(e) => handleLabelChange(e, index)}

              />
              <input
                className="p-1 w-full bg-white outline-none text-center text-sm border border-gray-300 rounded"
                value={item.value}
                placeholder={(index + 1) * 1000}
                onChange={(e) => handleValueChange(e, index)}
              />
            </React.Fragment>
          ))}
        </div>


        <div className='pt-2'>
          <button onClick={handleSubmit} className='bg-gradient-blue text-white font-bold p-2 rounded w-full sm:max-w-64'>
            Save
          </button>
        </div>
      </div>
    </div>
  )
}

export default index
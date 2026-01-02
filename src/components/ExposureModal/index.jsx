import React, { Fragment, memo, useState, useEffect } from 'react'
import { IoClose } from "react-icons/io5";
import { useSelector } from 'react-redux';
import { postAPIAuth } from '../../services/apiInstance';
import { getCurrencyFormat } from '../../utils/formatters';


const ExposureModal = ({ open, handleClose }) => {
    const isAuthenticated = useSelector(state => !!state.user.token);
    const [records, setRecords] = useState([]);

    useEffect(() => {
        if (!isAuthenticated || !open) return;
    
        const fetchBetMarkets = async () => {
            try {
                const res = await postAPIAuth('/getBetsAPI', { 
                    deleted: false, 
                    result: 'ACTIVE' 
                });
    
                if (res?.data?.success && Array.isArray(res?.data?.data)) {
                    const betsData = res.data.data;
    
                    const groupedData = Object.values(
                        betsData.reduce((acc, bet) => {
                            const eventId = bet.eventId;
                
                            if (!acc[eventId]) {
                                acc[eventId] = {
                                    _id: bet._id,
                                    eventId: eventId,
                                    eventName: bet.eventName,
                                    eventTypeId: bet.eventTypeId,
                                    eventTypeName: bet.eventTypeName || bet.eventName,
                                    exposure: 0, // Initialize exposure
                                };
                            }
                
                            acc[eventId].exposure -= Number(bet.stake || 0);
                            return acc;
                        }, {})
                    );
    
                    setRecords(groupedData);
                } else {
                    setRecords([]);
                }
            } catch (err) {
                console.error('Fetch error:', err);
                setRecords([]);
            }
        };
    
        fetchBetMarkets();
    }, [isAuthenticated, open]);
    
    
    return (
        <Fragment>
            {open && (
                <div
                    className="fixed inset-0 bg-black/40 z-[99]"
                    onClick={() => handleClose()}
                ></div>
            )}
            <div
                className={`fixed left-0 right-0 top-0 p-2 z-[100] shadow-lg rounded-b-md transform transition-transform duration-300
                    ${open ? "translate-y-0" : "-translate-y-full"}
                `}
            >
                <div className="bg-white p-2 relative">
                    <button
                        onClick={() => handleClose()}
                        className="text-black text-[18px] absolute right-1"
                    >
                        <IoClose />
                    </button>
                    <div className="mt-4">
                        <table className="w-full text-left text-sm border">
                            <thead>
                                <tr className="bg-[#222] text-white">
                                    <th className="p-1 border border-gray-700 text-center">Event Type</th>
                                    <th className="p-1 border border-gray-700 text-center">Event Name</th>
                                    <th className="p-1 border border-gray-700 text-center">Expose</th>
                                </tr>
                            </thead>
                            <tbody>
                                {records.length>0? (
                                    records.map((item, index) => (
                                        <tr key={item?._id} className="border-b text-xs">
                                            <td className="px-1 py-1.5 text-center border">{item?.eventTypeName}</td>
                                            <td className="px-1 py-1.5 text-center border">{item?.eventName}</td>
                                            <td className="px-1 py-1.5 text-center border">{item?.exposure > 0
                                                ? `+${getCurrencyFormat(item?.exposure)}`
                                                : getCurrencyFormat(item?.exposure)}</td>
                                        </tr>
                                    ))
                                ) : null}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </Fragment>
    )
}

export default memo(ExposureModal);
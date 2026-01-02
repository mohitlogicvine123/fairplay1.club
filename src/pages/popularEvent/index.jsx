import React from 'react'

const PopularEvent = () => {
    const eventsData = [
        {
            name: "India v South Africa",
            date: "03/12/2025 13:30",
            icon: "/assets/playgames/cricket.png",
        },
        {
            name: "New Zealand v West Indies",
            date: "02/12/2025 03:30",
            icon: "/assets/playgames/cricket.png",
        },
        {
            name: "Sharjah Warriors v Abu Dhabi Knight Riders",
            date: "03/12/2025 20:00",
            icon: "/assets/playgames/cricket.png",
        },
        {
            name: "Gulf Giants v MI Emirates",
            date: "04/12/2025 20:00",
            icon: "/assets/playgames/cricket.png",
        },
        {
            name: "Arsenal v Brentford",
            date: "04/12/2025 01:00",
            icon: "/assets/playgames/footbal.png",
        },
        {
            name: "Leeds v Chelsea",
            date: "04/12/2025 01:45",
            icon: "/assets/playgames/footbal.png",
        },
        {
            name: "Liverpool v Sunderland",
            date: "04/12/2025 01:45",
            icon: "/assets/playgames/footbal.png",
        },
        {
            name: "Burnley v Crystal Palace",
            date: "04/12/2025 01:00",
            icon: "/assets/playgames/footbal.png",
        },
    ];
  return (
    <div className='pb-4'>
      <div className='text-center bg-theme3 text-white py-1.5 text-[20px] uppercase font-semibold'>
        Popular Events
      </div>
      <div className='px-3.5 flex flex-col gap-0.5 mt-0.5'>
        {eventsData.map((item)=>(
            <div className='bg-[#595959] flex items-center gap-2.5 rounded-[8px] px-3 py-2' key={item.id}>
                <div>
                    <img src={item.icon} className='size-[18px]' alt={item.name} />
                </div>
                <div className=''>
                    <div className='text-white leading-none'>{item.name}</div>
                    <div className='flex'><div className='bg-[#167122] w-auto mt-1 font-bold text-xs px-1.5 py-[3px] rounded text-white'>{item.date}</div></div>
                </div>
            </div>
        ))}
      </div>
    </div>
  )
}

export default PopularEvent

import React from 'react'
import { FaHandPointRight } from 'react-icons/fa'

const SidebarHeading = () => {
  return (
    <div className="flex gap-2 items-center bg-black px-3 py-[7px] justify-end sm:mb-[0.5px]">
        <FaHandPointRight className="text-[18px] handanimation text-[#ff0]" />
        <div className="underline text-white uppercase">
            FootBall Studio Dice
        </div>
    </div>
  )
}

export default SidebarHeading
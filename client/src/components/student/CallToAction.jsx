import React from 'react'
import { assets } from "../../assets/assets";

const CallToAction = () => {
  return (
    <div className='flex flex-col gap-4 items-center pt-10 pb-24 px-8 md:px-0'>
      <h1 className='text-xl md:text-4xl text-gray-800 font-semibols'>Learn anything, anytime, anywhere</h1>
      <p className='text-gray-500 sm:text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, laborum. Architecto consequatur ratione, voluptatibus quisquam corrupti mollitia ut adipisci incidunt dem in.</p>
      <div className='flex item-center font-medium gap-6 mt-4'>
        <button className='bg-blue-600 px-10 py-3 rounded-md text-white cursor-pointer'>Get Started</button>
        <button className='flex items-center gap-3 cursor-pointer'>
          Learn More
          <img src={assets.arrow_icon} alt="arrow_icon" />
        </button>
      </div>
    </div>
  )
}

export default CallToAction
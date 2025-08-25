import React from 'react'
import { BsSuitcaseLgFill } from "react-icons/bs";
import { FiDollarSign } from "react-icons/fi";
import { SlEnvolopeLetter } from "react-icons/sl";
import { FaEye } from "react-icons/fa";

const Profile = () => {
  return (
    <div>
           <h3 className='font-bold text-[25px]'>Welcome Back, Alex!</h3>

           <div className='grid grid-cols-4 gap-4 mt-5'>

           <div className='flex flex-col w-[200px] items-start p-5 border border-gray-300 rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow duration-300'>
            <BsSuitcaseLgFill size={30} className='text-blue-500'/>
            <div className='mt-2 leading-[25px]'>
                <p className='text-[15px] text-gray-600'>Applied Jobs</p>
                <p className='font-bold text-[25px]'>14</p>
            </div>
           </div>


            <div className='flex flex-col items-start p-5 border border-gray-300 rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow duration-300'>
            <FiDollarSign size={30} className='text-blue-500'/>
            <div className='mt-2 leading-[25px]'>
                <p className='text-[15px] text-gray-600'>Active Offers</p>
                <p className='font-bold text-[25px]'>03</p>
            </div>
           </div>


            <div className='flex flex-col items-start p-5 border border-gray-300 rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow duration-300'>
            <SlEnvolopeLetter  size={30} className='text-blue-500'/>
            <div className='mt-2 leading-[25px]'>
                <p className='text-[15px] text-gray-600'>New Messages</p>
                <p className='font-bold text-[25px]'>07</p>
            </div>
           </div>


            <div className='flex flex-col items-start p-5 border border-gray-300 rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow duration-300'>
            <FaEye size={30} className='text-blue-500'/>
            <div className='mt-2 leading-[25px]'>
                <p className='text-[15px] text-gray-600'>Profile Views</p>
                <p className='font-bold text-[25px]'>189</p>
            </div>
           </div>

           </div>
    </div>
  )
}

export default Profile
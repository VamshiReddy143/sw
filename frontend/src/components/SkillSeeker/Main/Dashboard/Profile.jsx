import React from 'react'
import { BsSuitcaseLgFill } from "react-icons/bs";
import { CiStar } from "react-icons/ci";
import { LuMessageSquareDot } from "react-icons/lu";
import { IoTrendingUp } from "react-icons/io5";
import TopJobRecommendations from './TopJobRecommendations';
import RecentMessages from './RecentMessages';

const Profile = () => {
    return (
        <div>
            <h3 className='font-bold text-[25px]'>Welcome Back, Aisha!</h3>
            <p className='text-[15px] text-gray-600 mt-2'>Your personalized hub for skill growth and opportunities.</p>

            <div className='mt-7'>
                <h1 className='font-bold text-[20px]'>Your OverView</h1>
                <div className='grid grid-cols-4 gap-4 mt-3'>

                    <div className='shadow p-5 w-[200px] border border-gray-300 rounded-lg cursor-pointer hover:shadow-lg transition-shadow duration-300'>

                        <div className=' flex items-center justify-between '>
                            <p className='text-[15px] text-gray-600'>Applied Jobs</p>
                            <BsSuitcaseLgFill size={20} className='text-blue-500' />
                        </div>
                        <p className='font-bold text-[25px] mt-2'>18</p>
                    </div>


                    <div className='shadow p-5 w-[200px] border border-gray-300 rounded-lg cursor-pointer hover:shadow-lg transition-shadow duration-300'>

                        <div className=' flex items-center justify-between '>
                            <p className='text-[15px] text-gray-600'>Skills Acquired</p>
                            <CiStar size={20} className='text-[#E670AD]' />
                        </div>
                        <p className='font-bold text-[25px] mt-2'>04</p>
                    </div>



                    <div className='shadow p-5 w-[200px] border border-gray-300 rounded-lg cursor-pointer hover:shadow-lg transition-shadow duration-300'>

                        <div className=' flex items-center justify-between '>
                            <p className='text-[15px] text-gray-600'>Messages</p>
                            <LuMessageSquareDot size={20} className='text-[#FA666D]' />
                        </div>
                        <p className='font-bold text-[25px] mt-2'>7 New</p>
                    </div>


                    <div className='shadow p-5 w-[200px] border border-gray-300 rounded-lg cursor-pointer hover:shadow-lg transition-shadow duration-300'>

                        <div className=' flex items-center justify-between '>
                            <p className='text-[15px] text-gray-600'>Learning Hours</p>
                            <IoTrendingUp size={20} className='text-[#22C55E]' />
                        </div>
                        <p className='font-bold text-[25px] mt-2'>120h</p>
                    </div>
                </div>
            </div>
            <div className='mt-10 flex gap-5'>
                <TopJobRecommendations/>
                <RecentMessages/>
            </div>
        </div>
    )
}

export default Profile
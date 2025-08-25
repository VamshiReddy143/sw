import React from 'react'
import { SlCalender } from "react-icons/sl";

const OverView = () => {
  return (
    <div>
        <div className='flex items-center gap-5 mb-10'>
            <img src='/images/cuser1.jpg' alt='' className='h-15 w-15 rounded-full object-cover'/>
            <h3 className='font-bold text-[25px]'>Hello, Samantha Lee!</h3>
        </div>
        <div>
            <h2 className='font-bold text-[20px] mb-5'>Dashboard Overview</h2>
            <div className='grid grid-cols-3 gap-5'>
                <div className='border p-5 rounded-xl shadow-md'>
                    <div className='flex items-center justify-between mb-3'>
                        <h4 className='font-bold text-[17px]'>Applicants</h4>
                        <div className='flex items-center gap-2'>
                        <SlCalender />
                              <p className='text-[15px] text-gray-600'>Last 30 days</p>
                        </div>
                    </div>
                    <h1 className='font-extrabold text-[50px] text-blue-500'>128</h1>
                    <p className='text-[15px] text-gray-600'>Total Applicants</p>

                    <div className='flex items-center justify-between gap-2 mt-5'>
                         <div className='leading-[24px]'>
                            <h2 className='font-bold text-[25px] text-[#E670AD]'>35</h2>
                            <p className='text-[15px] text-gray-600'>New</p>
                         </div>
                          <div className='leading-[24px]'>
                            <h2 className='font-bold text-[25px] text-[#E670AD]'>80</h2>
                            <p className='text-[15px] text-gray-600'>Screened</p>
                         </div>
                          <div className='leading-[24px]'>
                            <h2 className='font-bold text-[25px] text-[#E670AD]'>13</h2>
                            <p className='text-[15px] text-gray-600'>Interviewed</p>
                         </div>
                    </div>
                </div>



                 <div className='border p-5 rounded-xl shadow-md'>
                    <div className='flex items-center justify-between mb-3'>
                        <h4 className='font-bold text-[17px]'>Jobs Postings</h4>
                        <div className='flex items-center gap-2'>
                        <SlCalender />
                              <p className='text-[15px] text-gray-600'>Today</p>
                        </div>
                    </div>
                    <h1 className='font-extrabold text-[50px] text-blue-500'>12</h1>
                    <p className='text-[15px] text-gray-600'>Active Postings</p>

                    <div className='flex items-center justify-between gap-2 mt-5'>
                         <div className='leading-[24px]'>
                            <h2 className='font-bold text-[25px] text-[#E670AD]'>08</h2>
                            <p className='text-[15px] text-gray-600'>Open</p>
                         </div>
                          <div className='leading-[24px]'>
                            <h2 className='font-bold text-[25px] text-[#E670AD]'>04</h2>
                            <p className='text-[15px] text-gray-600'>Draft</p>
                         </div>
                          <div className='leading-[24px]'>
                            <h2 className='font-bold text-[25px] text-[#E670AD]'>02</h2>
                            <p className='text-[15px] text-gray-600'>Filled</p>
                         </div>
                    </div>
                </div>




                 <div className='border p-5 rounded-xl shadow-md'>
                    <div className='flex items-center justify-between mb-3'>
                        <h4 className='font-bold text-[17px]'>Messages</h4>
                        <div className='flex items-center gap-2'>
                        <SlCalender />
                              <p className='text-[15px] text-gray-600'>Today</p>
                        </div>
                    </div>
                    <h1 className='font-extrabold text-[50px] text-blue-500'>07</h1>
                    <p className='text-[15px] text-gray-600'>Unread meaages</p>

                    <div className='flex items-center justify-between gap-2 mt-5'>
                         <div className='leading-[24px]'>
                            <h2 className='font-bold text-[25px] text-[#E670AD]'>03</h2>
                            <p className='text-[15px] text-gray-600'>Interviews</p>
                         </div>
                         
                          <div className='leading-[24px]'>
                            <h2 className='font-bold text-[25px] text-[#E670AD]'>04</h2>
                            <p className='text-[15px] text-gray-600'>Folllow-ups</p>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default OverView
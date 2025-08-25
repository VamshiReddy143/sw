import React from 'react'
import { FiRefreshCcw } from "react-icons/fi";
const ActivityFeed = () => {
  return (
    <div>
       <div className='flex items-center justify-between'>
         <h1 className='text-2xl font-bold mt-10 mb-5'>ActivityFeed</h1>
        <div className='text-blue-500 flex items-center gap-2 cursor-pointer w-fit'>
            <FiRefreshCcw />
            <p>Refresh</p>
        </div>
       </div>

       <div className='mt-7 space-y-1'>
       <div className='flex items-center justify-between border p-4 rounded-xl shadow-md'>
        <div className='flex items-center gap-5 '>
        <img src='/images/cuser1.jpg' alt='' className='h-10 w-10 rounded-full object-cover'/>
        <p className='text-[15px] text-gray-600'>You received 3 new applications for <span className='text-blue-500'>Senior Product Designer.</span></p>
       </div>
       <div>
        <p className='text-[12px] text-gray-600'>2 hours ago</p>
       </div>
       </div>


        <div className='flex items-center justify-between border p-4 rounded-xl shadow-md'>
        <div className='flex items-center gap-5 '>
        <img src='/images/cuser2.jpg' alt='' className='h-10 w-10 rounded-full object-cover'/>
        <p className='text-[15px] text-gray-600'>You scheduled an interview with <span className='text-blue-500'>Alex Johnson</span> for the Marketing Manager role.</p>
       </div>
       <div>
        <p className='text-[12px] text-gray-600'>5 hours ago</p>
       </div>
       </div>



        <div className='flex items-center justify-between border p-4 rounded-xl shadow-md'>
        <div className='flex items-center gap-5 '>
        <img src='/images/cuser3.jpg' alt='' className='h-10 w-10 rounded-full object-cover'/>
        <p className='text-[15px] text-gray-600'>Your job posting for <span className='text-blue-500'>Frontend Developer</span> went live.</p>
       </div>
       <div>
        <p className='text-[12px] text-gray-600'>Yesterday</p>
       </div>
       </div>



      

       </div>
    </div>
  )
}

export default ActivityFeed
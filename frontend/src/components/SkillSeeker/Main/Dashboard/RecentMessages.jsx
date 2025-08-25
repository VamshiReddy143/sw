import React from 'react'

const RecentMessages = () => {
  return (
    <div className='w-[35%]'>
         <h1 className='font-bold text-[20px]'>Recent Messages</h1>
         <div className='mt-2 flex flex-col gap-4'>

         <div className='flex items-center gap-3 p-3 w-full hover:bg-gray-300 rounded-xl cursor-pointer shadow-md'>
            <img src='/images/cuser1.jpg' alt='' className='h-10 w-10 rounded-full object-cover'/>
            <div>
                <div className='flex items-center justify-between'>
                    <p className='font-semibold text-[15px]'>Mentor Mike</p>
                    <p className='text-[10px] text-gray-600'>2 hours ago</p>
                </div>
                <p className='text-[12px] text-gray-600'>Your portfolio feedback is ready! Let's discuss a few points.</p>
            </div>
         </div>

           <div className='flex items-center gap-3 p-3 w-full hover:bg-gray-300 rounded-xl cursor-pointer shadow-md'>
            <img src='/images/cuser2.jpg' alt='' className='h-10 w-10 rounded-full object-cover'/>
            <div>
                <div className='flex items-center justify-between'>
                    <p className='font-semibold text-[15px]'>Community Support</p>
                    <p className='text-[10px] text-gray-600'>1 hours ago</p>
                </div>
                <p className='text-[12px] text-gray-600'>Your recent skill exchange request has been approved and is now live!</p>
            </div>
         </div>


           <div className='flex items-center gap-3 p-3 w-full hover:bg-gray-300 rounded-xl cursor-pointer shadow-md'>
            <img src='/images/cuser3.jpg' alt='' className='h-10 w-10 rounded-full object-cover'/>
            <div>
                <div className='flex items-center justify-between'>
                    <p className='font-semibold text-[15px]'>Sarah Chen</p>
                    <p className='text-[10px] text-gray-600'>Yesterday</p>
                </div>
                <p className='text-[12px] text-gray-600'>Looking forward to seeing you at the Figma session tomorrow!</p>
            </div>
         </div>

         </div>
    </div>
  )
}

export default RecentMessages
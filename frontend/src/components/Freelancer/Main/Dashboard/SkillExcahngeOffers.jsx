import React from 'react'

const SkillExcahngeOffers = () => {
  return (
 
           <div className='w-[50%] border p-5 rounded-lg border-gray-300'>
          <div className='flex items-center justify-between mb-5'>
            <h2 className='font-bold text-[20px] '>Skill Exchange Offers</h2>
            <p className='text-[13px] text-blue-500 cursor-pointer'>View All</p>
          </div>

          <div className='flex flex-col gap-5 '>
                <div className='border border-gray-300 p-5 shadow rounded-lg'>
                    <p className='text-[15px] font-bold text-gray-800'>Frontend Development</p>
                    <p className='text-[13px] text-gray-600'>Requested: UI/UX Design</p>

                    <p className='text-[12px] text-[#EA580C] mt-2 bg-[#FED7AA]/40 w-[80px] text-center p-1 rounded-full'>Active</p>
                    <p className='text-[12px] text-gray-600 mt-2'  >From: Alice Johnson</p>
                </div>


                 <div className='border border-gray-300 p-5 shadow rounded-lg'>
                    <p className='text-[15px] font-bold text-gray-800'>Content Writing</p>
                    <p className='text-[13px] text-gray-600'>Requested: SEO Optimization</p>

                    <p className='text-[12px] text-[#3892E5] mt-2 bg-[#3892E5]/40 w-[80px] text-center p-1 rounded-full'>Pending</p>
                    <p className='text-[12px] text-gray-600 mt-2'  >From: Bob Williams</p>
                </div>



                 <div className='border border-gray-300 p-5 shadow rounded-lg'>
                    <p className='text-[15px] font-bold text-gray-800'>Backend Engineer</p>
                    <p className='text-[13px] text-gray-600'>Global Solutions</p>

                    <p className='text-[12px] text-[#16A34A] mt-2 bg-[#16A34A]/40 w-[80px] text-center p-1 rounded-full'>Completed</p>
                    <p className='text-[12px] text-gray-600 mt-2'  >Applied on 2025-07-1</p>
                </div>
          </div>
    </div>
  
  )
}

export default SkillExcahngeOffers
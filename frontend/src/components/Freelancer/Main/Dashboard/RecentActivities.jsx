import React from 'react'
import { SlEnvolopeLetter } from "react-icons/sl";
import { PiSuitcase } from "react-icons/pi";
import { FiDollarSign } from "react-icons/fi";
import { MdOutlineDashboard } from "react-icons/md";
import { Progress } from '@/components/ui/progress';
import { FiArrowUpRight } from "react-icons/fi";
import { FaIdBadge } from "react-icons/fa6";
import AppliedJobs from './AppliedJobs';
import SkillExcahngeOffers from './SkillExcahngeOffers';
const RecentActivities = () => {
  return (
    <div className='mt-10'>

        <div className='flex gap-3'>

        {/* Recent Activities */}
            <div className='p-5 w-[70%] border border-gray-300 rounded-lg'>
                <h2 className='font-bold text-[20px] mb-5'>Recent Activities</h2>
                <div className='flex flex-col gap-5'>
                    <div className='flex items-center justify-between '>
                        <div className='flex items-center gap-3'>
                         <SlEnvolopeLetter size={20} className='text-blue-500'/>
                        <p className='text-[13px] text-gray-600'>New message from Acme Corp regarding Project A</p>
                       </div>
                       <div>
                        <p className='text-[11px] text-gray-600'>5 min ago</p>
                       </div>
                    </div>

                    <div className='flex items-center justify-between '>
                        <div className='flex items-center gap-3'>
                         <PiSuitcase size={20} className='text-blue-500'/>
                        <p className='text-[13px] text-gray-600'>Job application for UI/UX Designer updated to 'Interview'</p>
                       </div>
                       <div>
                        <p className='text-[11px] text-gray-600'>2 hours ago</p>
                       </div>
                    </div>


                    <div className='flex items-center justify-between '>
                        <div className='flex items-center gap-3'>
                         <FiDollarSign size={20} className='text-blue-500'/>
                        <p className='text-[13px] text-gray-600'>Skill offer for 'React Dev' accepted by Jane Doe</p>
                       </div>
                       <div>
                        <p className='text-[11px] text-gray-600'>1 day ago</p>
                       </div>
                    </div>

                    <div className='flex items-center justify-between '>
                        <div className='flex items-center gap-3'>
                         <MdOutlineDashboard  size={20} className='text-blue-500'/>
                        <p className='text-[13px] text-gray-600'>Your profile received 12 new views this week</p>
                       </div>
                       <div>
                        <p className='text-[11px] text-gray-600'>2 days ago</p>
                       </div>
                    </div>

                
                </div>
            </div>

            <div className='w-[30%] flex flex-col gap-3'>
            {/* profile completion */}
                <div className='py-5 px-2 border border-gray-300 rounded-lg'>
                     <h2 className='font-bold text-[20px] mb-5'>Profile Completion</h2>
                     <div className=''>
                        <Progress value={75}/>
                        <p className='text-[13px] text-blue-500 mt-2'>75% Complete</p>
                     </div>
                     <p className='text-[13px] text-gray-600 mt-3'>Complete your profile to unlock more opportunities.</p>
                     <div className='flex items-center gap-2 mt-3 cursor-pointer'>
                        <p className='text-[13px] text-blue-500 '>Edit Profile</p>
                        <FiArrowUpRight className='text-blue-500'/>
                     </div>
                </div>

                {/* Skills and Achievements */}

                  <div className='py-5 px-2 border border-gray-300 rounded-lg'>
                     <h2 className='font-bold text-[20px] mb-5'>Skills & Achievements</h2>
                     <div className='flex flex-wrap gap-2'>
                        <p className='text-[12px] text-[#E670AD] bg-[#E670AD]/20 px-2 py-1 rounded-full w-fit'>React.js</p>
                        <p className='text-[12px] text-[#E670AD] bg-[#E670AD]/20 px-2 py-1 rounded-full w-fit'>UI/UX Design</p>
                        <p className='text-[12px] text-[#E670AD] bg-[#E670AD]/20 px-2 py-1 rounded-full w-fit'>TypeScript</p>
                        <p className='text-[12px] text-[#E670AD] bg-[#E670AD]/20 px-2 py-1 rounded-full w-fit'>Node.js</p>
                        <div className='flex items-center gap-2 text-[#CC8F0D] bg-[#CC8F0D]/20 px-2 py-1 rounded-full w-fit'>
                            <FaIdBadge className='text-[#CC8F0D]'/>
                            <p className='text-[12px] '>Top Contribution</p>
                        </div>
                     </div>
                   
                </div>
            </div>
        </div>
  

  <div className='mt-10 flex gap-5'>
    <AppliedJobs/>
    <SkillExcahngeOffers/>
  </div>

    </div>
  )
}

export default RecentActivities
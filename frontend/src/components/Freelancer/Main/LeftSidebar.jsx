import React from 'react'
import { MdDashboard } from "react-icons/md";
import { RiWalletFill } from "react-icons/ri";
import { CgProfile } from "react-icons/cg";
import { FaBloggerB } from "react-icons/fa";
import { RiUserCommunityFill } from "react-icons/ri";
import { IoChatboxEllipsesOutline } from "react-icons/io5";
import { TbBrandLivewire } from "react-icons/tb";
import { SiMarketo } from "react-icons/si";
import { FaSuitcase } from "react-icons/fa";
import { GiSkills } from "react-icons/gi";
const LeftSidebar = () => {
  return (
    <div className='w-[20%] min-h-screen flex flex-col gap-2 border-r border-gray-300 pr-5'>
          <div className='flex items-center gap-2 p-3 w-full hover:bg-gray-300 rounded-xl cursor-pointer'>
          <MdDashboard size={20}/>
          <p className='text-[15px] text-gray-700 '>Dashboard</p>
          </div>

          <div className='flex items-center gap-2 p-3 w-full hover:bg-gray-300 rounded-xl cursor-pointer'>
          <FaSuitcase size={20}/>
          <p className='text-[15px] text-gray-700 '>Jobs</p>
          </div>



    <div className='flex items-center gap-2 p-3 w-full hover:bg-gray-300 rounded-xl cursor-pointer'>
          <GiSkills  size={20}/>
          <p className='text-[15px] text-gray-700 '>Skill Exchange</p>
          </div>


          <div className='flex items-center gap-2 p-3 w-full hover:bg-gray-300 rounded-xl cursor-pointer'>
          <SiMarketo size={20}/>
          <p className='text-[15px] text-gray-700 '>Marketplace</p>
          </div>


          <div className='flex items-center gap-2 p-3 w-full hover:bg-gray-300 rounded-xl cursor-pointer'>
          <TbBrandLivewire size={20}/>
          <p className='text-[15px] text-gray-700 '>Live Sessions</p>
          </div>


          <div className='flex items-center gap-2 p-3 w-full hover:bg-gray-300 rounded-xl cursor-pointer'>
          <IoChatboxEllipsesOutline size={20}/>
          <p className='text-[15px] text-gray-700 '>Chat</p>
          </div>


          <div className='flex items-center gap-2 p-3 w-full hover:bg-gray-300 rounded-xl cursor-pointer'>
          <RiUserCommunityFill  size={20}/>
          <p className='text-[15px] text-gray-700 '>Community</p>
          </div>


          {/* <div className='flex items-center gap-2 p-3 w-full hover:bg-gray-300 rounded-xl cursor-pointer'>
          <FaBloggerB  size={20}/>
          <p className='text-[15px] text-gray-700 '>Blog</p>
          </div> */}


          <div className='flex items-center gap-2 p-3 w-full hover:bg-gray-300 rounded-xl cursor-pointer'>
          <CgProfile size={20}/>
          <p className='text-[15px] text-gray-700 '>Profile</p>
          </div>


          <div className='flex items-center gap-2 p-3 w-full hover:bg-gray-300 rounded-xl cursor-pointer'>
          <RiWalletFill size={20}/>
          <p className='text-[15px] text-gray-700 '>Wallet</p>
          </div>
    </div>
  )
}

export default LeftSidebar
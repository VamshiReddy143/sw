
import LeftSidebar from '@/components/Freelancer/Main/LeftSidebar'
import RightSidebar from '@/components/Freelancer/Main/RightSidebar'
import React from 'react'

const Freelancer = () => {
  return (
    <div className='flex gap-10 px-10 py-10'>
        <LeftSidebar/>
        <RightSidebar/>
    </div>
  )
}

export default Freelancer
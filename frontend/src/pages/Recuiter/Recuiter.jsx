import LeftSidebar from '@/components/Recuiter/LeftSidebar'
import Sidebar from '@/components/Recuiter/Sidebar'
import React from 'react'

const Recuiter = () => {
  return (
    <div className='flex gap-10 px-10 py-10'>
        <Sidebar/>
        <LeftSidebar/>
    </div>
  )
}

export default Recuiter
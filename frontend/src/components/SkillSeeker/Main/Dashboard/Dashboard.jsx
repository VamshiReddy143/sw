import React from 'react'
import Profile from './Profile'

const Dashboard = () => {
  return (
    <div className='h-screen sticky no-scrollbar top-0 overflow-y-scroll  no-scrollbar  flex flex-col gap-10'>
        <Profile/>
    </div>
  )
}

export default Dashboard
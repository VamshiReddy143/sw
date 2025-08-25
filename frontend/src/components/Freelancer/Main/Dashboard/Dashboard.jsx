import React from 'react'
import Profile from './Profile'
import RecentActivities from './RecentActivities'

const Dashboard = () => {
  return (
    <div className='h-screen sticky no-scrollbar top-0 overflow-y-scroll  no-scrollbar p-5 flex flex-col gap-10'>
        <Profile/>
        <RecentActivities/>
    </div>
  )
}

export default Dashboard
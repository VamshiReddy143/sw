import React from 'react'
import OverView from './OverView'
import QuickActions from './QuickActions'
import ActivityFeed from './ActivityFeed'

const Profile = () => {
  return (
    <div className=' h-screen sticky no-scrollbar top-0 overflow-y-scroll  no-scrollbar p-5 flex flex-col gap-10'>
        <OverView/>
        <QuickActions/>
        <ActivityFeed/>
    </div>
  )
}

export default Profile
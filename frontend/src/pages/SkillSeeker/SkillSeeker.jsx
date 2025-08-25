import LeftSidebar from '@/components/SkillSeeker/Main/LeftSidebar'
import RightSidebar from '@/components/SkillSeeker/Main/RightSidebar'
import React, { useState } from 'react'

const SkillSeeker = () => {
  const [activeTab, setActiveTab] = useState("Dashboard") // default tab

  return (
    <div className='flex gap-10 px-10 py-10'>
      {/* Pass setActiveTab to LeftSidebar */}
      <LeftSidebar onTabChange={setActiveTab} activeTab={activeTab} />

      {/* Pass activeTab to RightSidebar */}
      <RightSidebar activeTab={activeTab} />
    </div>
  )
}

export default SkillSeeker

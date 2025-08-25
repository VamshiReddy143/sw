import React from 'react'
import { MdPeopleAlt } from "react-icons/md";
import { AiOutlineExperiment } from "react-icons/ai";
import { TfiAnnouncement } from "react-icons/tfi";

const QuickActions = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mt-10 mb-5">Quick Actions</h1>
      <div className="grid grid-cols-3 gap-5">
        
        {/* Card 1 */}
        <div className="flex flex-col items-center text-center gap-3 border p-4 rounded-xl shadow-md hover:shadow-lg cursor-pointer h-full min-h-[320px]">
          <MdPeopleAlt size={40} className="text-blue-500 mt-10" />
          <h2 className="text-xl font-bold">Source New Talent</h2>
          <p className="text-gray-600 text-[15px]">
            Discover and Connect with top candidates for your open positions using advanced search and filtering tools
          </p>
          <button className="bg-blue-500 text-white px-5 py-2 rounded-lg mt-auto hover:bg-blue-600 transition-colors duration-300 w-full">
            Start Sourcing
          </button>
        </div>

        {/* Card 2 */}
        <div className="flex flex-col items-center text-center gap-3 border p-4 rounded-xl shadow-md hover:shadow-lg cursor-pointer h-full min-h-[320px]">
          <AiOutlineExperiment size={40} className="text-blue-500 mt-10" />
          <h2 className="text-xl font-bold">Optimize Interview Process</h2>
          <p className="text-gray-600 text-[15px]">
            Optimize your interview process by using advanced search and filtering tools
          </p>
          <button className="bg-blue-500 text-white px-5 py-2 rounded-lg mt-auto hover:bg-blue-600 transition-colors duration-300 w-full">
            Manage Interviews
          </button>
        </div>

        {/* Card 3 */}
        <div className="flex flex-col items-center text-center gap-3 border p-4 rounded-xl shadow-md hover:shadow-lg cursor-pointer h-full min-h-[320px]">
          <TfiAnnouncement size={40} className="text-blue-500 mt-10" />
          <h2 className="text-xl font-bold">Post a New Job</h2>
          <p className="text-gray-600 text-[15px]">
            Post a new job and attract top talent using advanced search and filtering tools
          </p>
          <button className="bg-blue-500 text-white px-5 py-2 rounded-lg mt-auto hover:bg-blue-600 transition-colors duration-300 w-full">
            Create Job Post
          </button>
        </div>

      </div>
    </div>
  )
}

export default QuickActions

import React from 'react'
import { CiSearch } from 'react-icons/ci'

const SkillExchange = () => {
    return (
        <div className='min-h-screen'>

            {/* Top banner */}
            <div className='bg-indigo-100 p-7 rounded-xl flex flex-col gap-2 items-center text-center'>
                <h2 className='text-[25px] font-bold'>Empower Your Growth Through Skill Exchange</h2>
                <p>Unlock new opportunities by sharing your expertise and acquiring new skills from a vibrant community of professionals. Post what you offer, request what you need, and grow together.</p>
                <div className='flex gap-4 mt-5'>
                    <button className='bg-blue-500 px-5 py-2 rounded-lg text-white font-semibold cursor-pointer'>Offer a Skill</button>
                    <button className='bg-white px-5 py-2 rounded-lg text-black font-semibold cursor-pointer'>Request a Skill</button>
                </div>
            </div>

            {/* Filters */}
            <div className='flex items-center gap-4 mt-10 flex-wrap'>
                <div className="relative ">
                    <CiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={22} />
                    <input
                        type="text"
                        placeholder="Search for skills or users..."
                        className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none  text-gray-700 shadow-sm"
                    />
                </div>
                <select className="p-4 text-gray-700 border border-gray-300 rounded-xl focus:outline-none">
                    <option>Category</option>
                </select>
                <select className="p-4 text-gray-700 border border-gray-300 rounded-xl focus:outline-none">
                    <option>Skill Level</option>
                </select>
                <select className="p-4 text-gray-700 border border-gray-300 rounded-xl focus:outline-none">
                    <option>Exchange Type</option>
                </select>
                <select className="p-4 text-gray-700 border border-gray-300 rounded-xl focus:outline-none">
                    <option>Availability</option>
                </select>
            </div>

            {/* Search result cards */}
            <div className='mt-15 grid grid-cols-3 gap-4'>
                
                {/* Card 1 */}
                <div className='shadow-xl border border-gray-300 p-5 rounded-lg flex flex-col justify-between min-h-[320px]'>
                    <div>
                        <div className='flex items-center gap-3'>
                            <img src="/images/cuser1.jpg" alt="" className="h-10 w-10 rounded-full object-cover"/>
                            <div>
                                <h3 className="font-bold text-[15px]">Advanced React Development</h3>
                                <p className="text-[12px] text-gray-600">Alice Smith</p>
                            </div>
                        </div>
                        <p className='text-[13px] text-white px-4 py-1 bg-blue-400 rounded-full mt-3 w-fit'>Offering</p>
                        <p className='text-[13px] text-gray-600 mt-3'>
                            I can teach React hooks, Context API, and advanced state management patterns.
                        </p>
                        <div className='mt-4'>
                            <p className='text-gray-600 text-[14px]'><span className='font-semibold text-black'>Exchange:</span> Mentorship</p>
                            <p className='text-gray-600 text-[14px]'><span className='font-semibold text-black'>Level:</span> Expert</p>
                        </div>
                    </div>
                    <button className='border border-gray-700 px-5 py-2 mt-5 rounded-lg text-gray-700 font-semibold cursor-pointer'>View Profile</button>
                </div>

                {/* Card 2 */}
                <div className='shadow-xl border border-gray-300 p-5 rounded-lg flex flex-col justify-between min-h-[320px]'>
                    <div>
                        <div className='flex items-center gap-3'>
                            <img src="/images/cuser2.jpg" alt="" className="h-10 w-10 rounded-full object-cover"/>
                            <div>
                                <h3 className="font-bold text-[15px]">UI/UX Wireframing</h3>
                                <p className="text-[12px] text-gray-600">Bob Johnson</p>
                            </div>
                        </div>
                        <p className='text-[13px] text-white px-4 py-1 bg-pink-400 rounded-full mt-3 w-fit'>Requesting</p>
                        <p className='text-[13px] text-gray-600 mt-3'>
                            Looking for guidance to create wireframes and user flows for a mobile app idea.
                        </p>
                        <div className='mt-4'>
                            <p className='text-gray-600 text-[14px]'><span className='font-semibold text-black'>Exchange:</span> Collaboration</p>
                            <p className='text-gray-600 text-[14px]'><span className='font-semibold text-black'>Level:</span> Beginner</p>
                        </div>
                    </div>
                    <button className='border border-gray-700 px-5 py-2 mt-5 rounded-lg text-gray-700 font-semibold cursor-pointer'>View Profile</button>
                </div>

                {/* Card 3 */}
                <div className='shadow-xl border border-gray-300 p-5 rounded-lg flex flex-col justify-between min-h-[320px]'>
                    <div>
                        <div className='flex items-center gap-3'>
                            <img src="/images/cuser3.jpg" alt="" className="h-10 w-10 rounded-full object-cover"/>
                            <div>
                                <h3 className="font-bold text-[15px]">Public Speaking Coaching</h3>
                                <p className="text-[12px] text-gray-600">Grace Lee</p>
                            </div>
                        </div>
                        <p className='text-[13px] text-white px-4 py-1 bg-blue-400 rounded-full mt-3 w-fit'>Offering</p>
                        <p className='text-[13px] text-gray-600 mt-3'>
                            I help improve public speaking skills, boost confidence, and reduce stage fear.
                        </p>
                        <div className='mt-4'>
                            <p className='text-gray-600 text-[14px]'><span className='font-semibold text-black'>Exchange:</span> Mentorship</p>
                            <p className='text-gray-600 text-[14px]'><span className='font-semibold text-black'>Level:</span> Intermediate</p>
                        </div>
                    </div>
                    <button className='border border-gray-700 px-5 py-2 mt-5 rounded-lg text-gray-700 font-semibold cursor-pointer'>View Profile</button>
                </div>
            </div>

            <button className='border border-gray-700 px-5 py-2 mt-5 rounded-lg text-gray-700 font-semibold cursor-pointer'>See More</button>
        </div>
    )
}

export default SkillExchange

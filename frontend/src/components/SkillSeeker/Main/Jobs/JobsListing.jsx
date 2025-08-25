import React, { useState } from 'react'
import { MdDriveFolderUpload } from "react-icons/md";
import { CiSearch, CiHeart, CiClock2 } from "react-icons/ci";
import { FaLocationDot } from "react-icons/fa6";
import { FiDollarSign } from "react-icons/fi";

const JobsListing = () => {
    const [savedJobs, setSavedJobs] = useState([]);
    
    const toggleSaveJob = (jobId) => {
        if (savedJobs.includes(jobId)) {
            setSavedJobs(savedJobs.filter(id => id !== jobId));
        } else {
            setSavedJobs([...savedJobs, jobId]);
        }
    };

    const jobListings = [
        {
            id: 1,
            title: "Senior Frontend Engineer",
            company: "Tech Solutions Inc.",
            location: "Remote",
            type: "Full-time",
            salary: "$50,000 - $60,000",
            skills: ["React", "TypeScript", "Tailwind CSS"],
            description: "Join our dynamic team to build cutting-edge web applications using modern frontend technologies. We value clean code and innovative solutions.",
            posted: "2 days ago",
            logo: '/images/cuser1.jpg'
        },
        {
            id: 2,
            title: "UX Designer",
            company: "Creative Minds Studio",
            location: "New York, NY",
            type: "Contract",
            salary: "$70/hr - $90/hr",
            skills: ["Figma", "User Research", "Prototyping"],
            description: "We are looking for an experienced UX Designer to create intuitive and visually appealing user experiences for our next generation products.",
            posted: "5 days ago",
            logo: '/images/cuser2.jpg'
        },
        {
            id: 3,
            title: "Data Scientist",
            company: "Data Insights Corp.",
            location: "Hybrid (London, UK)",
            type: "Full-time",
            salary: "£80,000 - £100,000",
            skills: ["Python", "Machine Learning", "SQL"],
            description: "Analyze complex datasets, build predictive models, and extract actionable insights to drive business growth and innovation.",
            posted: "1 week ago",
            logo: '/images/cuser1.jpg'
        },
        {
            id: 4,
            title: "Mobile App Developer",
            company: "Innovate Apps",
            location: "Remote",
            type: "Full-time",
            salary: "$100,000 - $130,000",
            skills: ["React Native", "Swift", "Kotlin"],
            description: "Develop and maintain high-performance mobile applications for iOS and Android platforms. Experience with cross-platform frameworks is a plus.",
            posted: "2 days ago",
            logo: '/images/cuser4.jpg'
        },
        {
            id: 5,
            title: "Product Manager",
            company: "Visionary Products",
            location: "San Francisco, CA",
            type: "Full-time",
            salary: "$130,000 - $160,000",
            skills: ["Product Strategy", "Agile", "Market Analysis"],
            description: "Lead the product lifecycle from conception to launch, define product roadmaps, and work closely with engineering and design teams.",
            posted: "2 days ago",
            logo: '/images/cuser5.jpg'
        },
        {
            id: 6,
            title: "Cloud Solutions Architect",
            company: "Global Cloud Services",
            location: "Remote",
            type: "Full-time",
            salary: "$140,000 - $170,000",
            skills: ["AWS", "Azure", "Cloud Security"],
            description: "Design and implement scalable, secure, and reliable cloud solutions for enterprise clients. Strong expertise in cloud platforms is essential.",
            posted: "7 days ago",
            logo: '/images/cuser6.jpg'
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            {/* Header Section */}
            <div className='flex items-center justify-between mb-8'>
                <div>
                    <h2 className='font-bold text-3xl text-gray-800'>Job Listings</h2>
                    <p className='text-gray-500 mt-1'>Find your next career opportunity</p>
                </div>
                {/* <button className='flex items-center gap-2 cursor-pointer bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 transition-all duration-300 text-white px-6 py-3 rounded-xl shadow-md hover:shadow-lg'>
                    <MdDriveFolderUpload size={20} />
                    <p>Post a Job</p>
                </button> */}
            </div>

            {/* Search Bar */}
            <div className="relative w-full mb-8">
                <CiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={22} />
                <input
                    type="text"
                    placeholder="Search jobs, companies, or keywords"
                    className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none  text-gray-700 shadow-sm"
                />
            </div>

            {/* Filter Section */}
            <div className='mb-8 bg-white p-6 rounded-2xl shadow-md border border-gray-100'>
                <h2 className='font-bold text-xl text-gray-800 mb-4'>Filter Jobs</h2>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Skills Required</label>
                        <input 
                            type='text' 
                            placeholder='e.g. UI/UX Designer' 
                            className='w-full border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent' 
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Budget/Salary</label>
                        <select className='w-full border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent'>
                            <option value="1">$10,000 - $20,000</option>
                            <option value="2">$20,000 - $30,000</option>
                            <option value="3">$30,000 - $40,000</option>
                            <option value="4">$40,000 - $50,000</option>
                            <option value="5">$50,000 - $60,000</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Time Commitment</label>
                        <select className='w-full border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent'>
                            <option value="1">Full Time</option>
                            <option value="2">Part Time</option>
                            <option value="3">Contract</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                        <input 
                            type='text' 
                            placeholder='e.g. New York' 
                            className='w-full border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent' 
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
                        <select className='w-full border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent'>
                            <option value="1">Any</option>
                            <option value="2">0-1 Year</option>
                            <option value="3">2-3 Years</option>
                            <option value="4">4-5 Years</option>
                            <option value="5">5+ Years</option>
                        </select>
                    </div>
                    
                    <div className="flex items-end">
                        <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-lg transition-colors">
                            Reset Filters
                        </button>
                    </div>
                </div>
            </div>

            {/* Job Listings */}
            <div className='bg-white p-6 rounded-2xl shadow-md border border-gray-100'>
                <div className="flex justify-between items-center mb-6">
                    <h2 className='font-bold text-2xl text-gray-800'>Available Opportunities</h2>
                    <p className="text-gray-500">{jobListings.length} jobs found</p>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2'>
                    {jobListings.map((job) => (
                        <div key={job.id} className='bg-white p-5 rounded-xl border border-gray-200 hover:border-blue-200 hover:shadow-lg transition-all duration-300'>
                            <div className='flex items-start gap-3 justify-between mb-4'>
                                <img src={job.logo} alt={job.company} className='h-12 w-12 rounded-lg object-cover border border-gray-200' />
                                <div className="flex-1 min-w-0">
                                    <h3 className='font-bold text-lg text-gray-800 truncate'>{job.title}</h3>
                                    <p className='text-sm text-gray-600 mt-1'>{job.company}</p>
                                </div>
                                <button 
                                    onClick={() => toggleSaveJob(job.id)}
                                    className={`p-2 rounded-full ${savedJobs.includes(job.id) ? 'text-red-500 bg-red-50' : 'text-gray-400 hover:text-red-500 hover:bg-red-50'}`}
                                >
                                    <CiHeart size={24} />
                                </button>
                            </div>

                            <div className='mt-4 space-y-2'>
                                <div className='flex items-center gap-2'>
                                    <FaLocationDot className='text-gray-500' />
                                    <p className='text-sm text-gray-600'>{job.location}</p>
                                </div>

                                <div className='flex items-center gap-2'>
                                    <CiClock2 className='text-gray-500' />
                                    <p className='text-sm text-gray-600'>{job.type}</p>
                                </div>

                                <div className='flex items-center gap-2'>
                                    <FiDollarSign className='text-gray-500' />
                                    <p className='text-sm text-gray-600'>{job.salary}</p>
                                </div>
                            </div>

                            <div className='flex items-center gap-2 mt-5 flex-wrap'>
                                {job.skills.map((skill, index) => (
                                    <span key={index} className='text-xs font-medium text-blue-700 bg-blue-100 px-3 py-1.5 rounded-full'>
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            <p className='text-sm text-gray-600 mt-4 leading-relaxed line-clamp-3'>{job.description}</p>

                            <div className='flex items-center justify-between mt-6'>
                                <p className='text-xs text-gray-500'>{job.posted}</p>
                                <button className='bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-4 py-2 rounded-lg transition-colors shadow-sm hover:shadow-md'>
                                    Apply Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="mt-8 flex justify-center">
                    <button className="border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium py-2.5 px-5 rounded-lg transition-colors">
                        Load More Jobs
                    </button>
                </div>
            </div>
        </div>
    )
}

export default JobsListing
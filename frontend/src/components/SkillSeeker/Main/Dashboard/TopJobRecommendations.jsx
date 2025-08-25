import React from 'react'

const TopJobRecommendations = () => {
    return (
        <div className=' w-[65%]'>
            <h1 className='font-bold text-[20px]'>Top Job Recommendations</h1>
            <div className='grid grid-cols-2 gap-4 mt-3'>
                <div className='shadow-md p-5 border border-gray-300 rounded-lg'>
                    <div>
                        <h3 className='font-bold text-[15px]'>Junior UI/UX Designer</h3>
                        <p className='text-[13px] text-gray-600 '>Innovate Solutions</p>
                    </div>
                    <div className='mt-2'>
                        <p className='text-[13px] text-gray-800'>Remote</p>
                        <p className='text-blue-500 text-[13px]'>$45,000 - $55,000</p>
                    </div>

                    <div className='mt-5 flex gap-2 flex-wrap'>
                        <p className='text-[12px] font-semibold px-3 py-1 text-black bg-gray-300 rounded-full w-fit'>Figma</p>
                        <p className='text-[12px] font-semibold px-3 py-1 text-black bg-gray-300 rounded-full w-fit'>Sketch</p>
                        <p className='text-[12px] font-semibold px-3 py-1 text-black bg-gray-300 rounded-full w-fit'>User Research</p>
                        <p className='text-[12px] font-semibold px-3 py-1 text-black bg-gray-300 rounded-full w-fit'>Prototyping</p>
                    </div>

                </div>



                <div className='shadow-md p-5 border border-gray-300 rounded-lg'>
                    <div>
                        <h3 className='font-bold text-[15px]'>Frontend Developer (React)</h3>
                        <p className='text-[13px] text-gray-600 '>Tech Global</p>
                    </div>
                    <div className='mt-2'>
                        <p className='text-[13px] text-gray-800'>New York, USA</p>
                        <p className='text-blue-500 text-[13px]'>$60,000 - $75,000</p>
                    </div>

                    <div className='mt-5 flex gap-2 flex-wrap'>
                        <p className='text-[12px] font-semibold px-3 py-1 text-black bg-gray-300 rounded-full w-fit'>React</p>
                        <p className='text-[12px] font-semibold px-3 py-1 text-black bg-gray-300 rounded-full w-fit'>TypeScript</p>
                        <p className='text-[12px] font-semibold px-3 py-1 text-black bg-gray-300 rounded-full w-fit'>Tailwind CSS</p>
                        <p className='text-[12px] font-semibold px-3 py-1 text-black bg-gray-300 rounded-full w-fit'>APIs</p>
                    </div>

                </div>




                <div className='shadow-md p-5 border border-gray-300 rounded-lg'>
                    <div>
                        <h3 className='font-bold text-[15px]'>Data Analyst Intern</h3>
                        <p className='text-[13px] text-gray-600 '>Quant Insights</p>
                    </div>
                    <div className='mt-2'>
                        <p className='text-[13px] text-gray-800'>San Francisco, USA</p>
                        <p className='text-blue-500 text-[13px]'>$25/hour</p>
                    </div>

                    <div className='mt-5 flex gap-2 flex-wrap'>
                        <p className='text-[12px] font-semibold px-3 py-1 text-black bg-gray-300 rounded-full w-fit'>Python</p>
                        <p className='text-[12px] font-semibold px-3 py-1 text-black bg-gray-300 rounded-full w-fit'>SQL</p>
                        <p className='text-[12px] font-semibold px-3 py-1 text-black bg-gray-300 rounded-full w-fit'>Excel</p>
                        <p className='text-[12px] font-semibold px-3 py-1 text-black bg-gray-300 rounded-full w-fit'>Data Visualization</p>
                    </div>

                </div>




                <div className='shadow-md p-5 border border-gray-300 rounded-lg'>
                    <div>
                        <h3 className='font-bold text-[15px]'>Digital Marketing Specialist</h3>
                        <p className='text-[13px] text-gray-600 '>BrandBloom Agency</p>
                    </div>
                    <div className='mt-2'>
                        <p className='text-[13px] text-gray-800'>Remote</p>
                        <p className='text-blue-500 text-[13px]'>$50,000 - $65,000</p>
                    </div>

                    <div className='mt-5 flex gap-2 flex-wrap'>
                        <p className='text-[12px] font-semibold px-3 py-1 text-black bg-gray-300 rounded-full w-fit'>SEO</p>
                        <p className='text-[12px] font-semibold px-3 py-1 text-black bg-gray-300 rounded-full w-fit'>SEM</p>
                        <p className='text-[12px] font-semibold px-3 py-1 text-black bg-gray-300 rounded-full w-fit'>Content Strategy</p>
                        <p className='text-[12px] font-semibold px-3 py-1 text-black bg-gray-300 rounded-full w-fit'>Social Media</p>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default TopJobRecommendations
import React from 'react'

const Hero = () => {
  return (
    <div 
      className="relative h-screen bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center text-center"
      style={{ backgroundImage: "url('/images/herobg.png')" }}
    >
    
          <div className='absolute bg-gradient-to-t from-indigo-50 bottom-0 left-0 w-full  h-[70px] h-1/2'/>
      {/* White mask overlay */}
      <div className="absolute inset-0 bg-white/50"></div>

      {/* Content goes above mask */}
      <div className="relative z-10">
        <h1 className="text-6xl font-extrabold">Unlock Your  Potential</h1>
        <h1 className="text-6xl font-extrabold">Connect. Collaborate. Grow</h1>
        <p className="mt-5 text-lg text-gray-600">The ultimate skill exchange platform for Recruiters, Freelancers, and Skill Seekers.</p>
        <div className="flex items-center justify-center gap-4 mt-7">
          <button className="px-4 py-2 bg-black text-white rounded-lg cursor-pointer">
            Sign Up as a Recruiter
          </button>
          <button className="px-4 py-2 bg-black text-white rounded-lg cursor-pointer">
            Sign Up as a Freelancer/Skill Seeker
          </button>
        </div>
      </div>

    </div>
  )
}

export default Hero

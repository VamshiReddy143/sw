import React from 'react'
import { Globe } from "@/components/magicui/globe";
import { PiShoppingBagFill } from "react-icons/pi";
import { MdPeopleAlt } from "react-icons/md";
import { GiGraduateCap } from "react-icons/gi";
const Login = () => {
  return (
    <div className='flex gap-10 items-start pt-20 justify-center min-h-screen bg-gray-100 px-10'>
       <div className='w-[50%]'>
        <h1 className='text-3xl font-bold'>Join the Community</h1>
        <p className='text-gray-600 text-[15px] mt-2' >Select your role to get Started</p>

        <div className='flex items-center gap-5 mt-10'>
          <div className='border p-4 w-[140px] rounded-xl'>
          <PiShoppingBagFill size={30} className='text-blue-500'/>
          <div className='leading-[10px] mt-5'>
              <p className='text-black font-semibold text-[20px] gont-bold'>Recuiter</p>
            <p className='text-gray-600 text-[14px] mt-2'>Hire top talent</p>
          </div>
          </div>
          <div className='border p-4 w-[140px] rounded-xl'>
          <MdPeopleAlt  size={30} className='text-blue-500'/>

          <div className='leading-[10px] mt-5'>
            <p className='text-black font-semibold text-[20px] gont-bold'>Freelancer</p>
            <p className='text-gray-600 text-[14px] mt-2'>Offer your skills</p>
            </div>
          </div>

          <div className='border p-4 w-[140px] rounded-xl'>
          <GiGraduateCap size={30} className='text-blue-500'/>
          <div className='leading-[10px] mt-5'>
            <p className='text-black font-semibold text-[20px] gont-bold'>Skill Seeker</p>
            <p className='text-gray-600 text-[14px] mt-2'>Learn and grow</p>
            </div>
          </div>
        </div>

        {/* form */}
        <div className='mt-10'>
          <form className='flex flex-col gap-5'>

         <div className='flex flex-col gap-2'>
           <label className='text-gray-700 font-semibold'>Email Address</label>
            <input 
              type="email" 
              placeholder="your.email@example.com" 
              className='p-3 border border-gray-400 rounded-lg focus:outline-none '
            />
         </div>
           <div className='flex flex-col gap-2'>
             <label className='text-gray-700 font-semibold'>Password</label>
            <input 
              type="password" 
              placeholder="Password" 
              className='p-3 border border-gray-400 rounded-lg focus:outline-none '
            />
           </div>
            <button 
              type="submit" 
              className='bg-blue-500 font-semibold text-white p-3 rounded-lg cursor-pointer transition-colors duration-300'
            >
              Login
            </button>
          </form>
        </div>

        <div className='flex items-center justify-center gap-3 mt-8'>
          <div className='w-[150px] bg-gray-500 h-[1px]'/>
          <p>or</p>
           <div className='w-[150px] bg-gray-500 h-[1px]'/>
        </div>

        <div>
          <button className='w-full mt-8 border p-3 rounded-lg flex items-center justify-center gap-3 hover:shadow-md transition-shadow duration-300'>
            <img src="/images/google-logo.png" alt="Google Logo" className='w-[20px] h-[20px]' />
            <span className='font-semibold text-gray-700'>Continue with Google</span>
          </button>

          <div className='mt-5 text-center'>
            <p className='text-gray-600'>Don't have an account? <span className='text-blue-500 font-semibold cursor-pointer hover:underline'>Sign Up</span></p>
          </div>
        </div>
       </div>

         <div className="relative flex size-full max-w-lg items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-background px-40 pb-40 pt-8 md:pb-60">
      <span className="pointer-events-none whitespace-pre-wrap bg-gradient-to-b from-black to-gray-900 bg-clip-text text-center text-7xl font-bold leading-none  dark:from-white dark:to-slate-900/10">
       Our Community 
      </span>
      <Globe className="top-28" />
      <div className="pointer-events-none absolute inset-0 h-full bg-[radial-gradient(circle_at_50%_200%,rgba(0,0,0,0.2),rgba(255,255,255,0))]" />
    </div>
    </div>
  )
}

export default Login
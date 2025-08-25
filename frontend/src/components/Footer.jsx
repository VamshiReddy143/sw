import React from 'react'
import { FaInstagram } from "react-icons/fa";
import { AiOutlineLinkedin } from "react-icons/ai";
import { BsTwitterX } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
const Footer = () => {
    return (
        <div className='min-h-screen px-10   py-10 relative'>

        <div className='bg-gradient-to-b absolute from-white top-0 left-0 w-full h-[20px]'/>

        <div className='flex items-center gap-7 mb-10'>
          <FaInstagram  size={30} className='text-gray-700 hover:text-gray-700 hover:cursor-pointer hover:scale-110 hover:rotate-10'/>
          <AiOutlineLinkedin size={30} className='text-gray-700 hover:text-gray-700 hover:cursor-pointer hover:scale-110 hover:rotate-10' />
          <BsTwitterX size={30} className=' text-gray-700 hover:text-gray-700 hover:cursor-pointer hover:scale-110 hover:rotate-10'/>
          <FaFacebook size={30} className='text-gray-700 hover:text-gray-700 hover:cursor-pointer hover:scale-110 hover:rotate-10'/>
           <FaYoutube size={30} className='text-gray-700 hover:text-gray-700 hover:cursor-pointer hover:scale-110 hover:rotate-10'/>
           <FaGithub size={30} className='text-gray-700 hover:text-gray-700 hover:cursor-pointer hover:scale-110 hover:rotate-10'/>
        </div>

            <div className='grid grid-cols-4'>
                <div>
                    <h2 className='text-[22px] font-bold'>CONTACT</h2>
                    <div className='mt-5 flex flex-col gap-3 text-[15px]'>
                        <p className='font-semibold text-gray-600 hover:text-gray-800 cursor-pointer' >+91 9876543210</p>
                        <p className='font-semibold text-gray-600 hover:text-gray-800 cursor-pointer underline'>Contact Us</p>

                        <p className='font-semibold text-gray-600 leading-[20px] hover:text-gray-800 cursor-pointer'>Hitech City Sector 1 <br /> Eagle Eye Technologies</p>
                    </div>

                </div>

                     <div>
                    <h2 className='text-[22px] font-bold'>WHY US</h2>
                    <div className='mt-5 flex flex-col gap-3 text-[15px]'>
                        <p className='font-semibold text-gray-600 hover:text-gray-800 cursor-pointer hover:underline' >Solutions</p>
                        <p className='font-semibold text-gray-600 hover:text-gray-800 cursor-pointer hover:underline'>Partners</p>
                        <p className='font-semibold text-gray-600  hover:text-gray-800 cursor-pointer hover:underline'>Customers</p>
                        <p className='font-semibold text-gray-600  hover:text-gray-800 cursor-pointer hover:underline'>Products</p>
                        <p className='font-semibold text-gray-600  hover:text-gray-800 cursor-pointer hover:underline'>Success Stories</p>
                    </div>

                </div>


                  <div>
                    <h2 className='text-[22px] font-bold'>COMPANY</h2>
                    <div className='mt-5 flex flex-col gap-3 text-[15px]'>
                        <p className='font-semibold text-gray-600 hover:text-gray-800 cursor-pointer hover:underline' >About Us</p>
                        <p className='font-semibold text-gray-600 hover:text-gray-800 cursor-pointer hover:underline'>Blogs</p>
                        <p className='font-semibold text-gray-600  hover:text-gray-800 cursor-pointer hover:underline'>Compliance & Privacy</p>
                        <p className='font-semibold text-gray-600  hover:text-gray-800 cursor-pointer hover:underline'>Management</p>
                        <p className='font-semibold text-gray-600  hover:text-gray-800 cursor-pointer hover:underline'>Events</p>
                         <p className='font-semibold text-gray-600  hover:text-gray-800 cursor-pointer hover:underline'>Careers</p>
                          <p className='font-semibold text-gray-600  hover:text-gray-800 cursor-pointer hover:underline'>Newsroom</p>
                           <p className='font-semibold text-gray-600  hover:text-gray-800 cursor-pointer hover:underline'>Investor Relations</p>
                    </div>

                </div>




                  <div>
                    <h2 className='text-[22px] font-bold'>GET STARTED</h2>
                    <div className='mt-5 flex flex-col gap-3 text-[15px]'>
                        <p className='font-semibold text-gray-600 hover:text-gray-800 cursor-pointer hover:underline' >Login</p>
                        <p className='font-semibold text-gray-600 hover:text-gray-800 cursor-pointer hover:underline'>Pricing</p>
                        <p className='font-semibold text-gray-600  hover:text-gray-800 cursor-pointer hover:underline'>Support Plans</p>
                        <p className='font-semibold text-gray-600  hover:text-gray-800 cursor-pointer hover:underline'>Documentation</p>
                        <p className='font-semibold text-gray-600  hover:text-gray-800 cursor-pointer hover:underline'>Talk to Us</p>
                    </div>

                </div>
            </div>

            <div className='mt-10 flex items-center  gap-10'>
            <p className='text-[15px] text-gray-800 hover:underline cursor-pointer'>Privacy Policy</p>
            <p className='text-[15px] text-gray-800 hover:underline cursor-pointer'>Cookie Policy</p>
            <p className='text-[15px] text-gray-800 hover:underline cursor-pointer'>Terms & Conditions</p>
            <p className='text-[15px] text-gray-800 hover:underline cursor-pointer'>Acceptable Use Policy</p>
            <p className='text-[15px] text-gray-800 hover:underline cursor-pointer'>Sitemap</p>
            <p className='text-[15px] text-gray-800 hover:underline cursor-pointer'>Report Abuse Our Terms of Service</p>
            <p className='text-[15px] text-gray-800 hover:underline cursor-pointer'>Manage Cookies</p>
            </div>
                <p className='text-gray-600 text-[14px]  mt-10'>&copy; 2024 Skill Exchange Platform. All rights reserved.</p>

        </div>
    )
}

export default Footer
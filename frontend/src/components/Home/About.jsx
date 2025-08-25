import React, { useState } from 'react'
import { IoPeople } from "react-icons/io5";
import { FaSuitcase } from "react-icons/fa6";
import { LuBadgeCheck } from "react-icons/lu";
import { LuMessageSquareMore } from "react-icons/lu";
import { AiOutlineThunderbolt } from "react-icons/ai";
import { IoDiamondOutline } from "react-icons/io5";

const About = () => {
  const [hoveredIcon, setHoveredIcon] = useState(null);
  
  const features = [
    {
      icon: <IoPeople size={35} className='text-blue-500' />,
      title: "Diverse Talent Pool",
      description: "Access a wide range of skilled professionals from various fields and industries."
    },
    {
      icon: <FaSuitcase size={35} className='text-blue-500' />,
      title: "Project Collaboration",
      description: "Connect with like-minded professionals to work on exciting projects."
    },
    {
      icon: <LuBadgeCheck size={35} className='text-blue-500' />,
      title: "Skill Development",
      description: "Enhance your skills and knowledge by learning from experienced professionals."
    },
    {
      icon: <LuMessageSquareMore size={35} className='text-blue-500' />,
      title: "Real-time Communication",
      description: "Utilize real-time messaging and video conferencing to connect with others."
    },
    {
      icon: <AiOutlineThunderbolt size={35} className='text-blue-500' />,
      title: "Gamified Learning",
      description: "Engage in gamified learning experiences to enhance your skills and knowledge."
    },
    {
      icon: <IoDiamondOutline size={35} className='text-blue-500' />,
      title: "Secure Transactions",
      description: "Manage your earnings and payments with our reliable and transparent wallet system."
    }
  ];

  return (
    <div className='min-h-screen px-4 py-16 text-center bg-gradient-to-b from-gray-50 to-blue-50 sm:px-6 lg:px-8'>
      <div className='max-w-7xl mx-auto'>
        <h1 className='text-4xl font-bold mb-4 text-gray-900'>How Skill Exchange Platform Empowers You</h1>
        <p className='text-lg text-gray-600 max-w-3xl mx-auto mb-12'>
          Discover the features that make our platform the ideal place for skill development and professional collaboration
        </p>
        
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {features.map((feature, index) => (
            <div 
              key={index}
              className='flex flex-col items-center justify-center p-6 rounded-xl bg-white shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100'
              onMouseEnter={() => setHoveredIcon(index)}
              onMouseLeave={() => setHoveredIcon(null)}
            >
              <div className={`mb-4 p-3 rounded-full bg-blue-50 transition-all duration-300 
                ${hoveredIcon === index ? 'animate-giggle' : ''}`}>
                {feature.icon}
              </div>
              
              <h2 className='text-xl font-bold text-gray-800 mb-3'>{feature.title}</h2>
              <p className='text-gray-600 text-center'>{feature.description}</p>
            </div>
          ))}
        </div>
        
        {/* <div className='mt-12'>
          <button className='px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors duration-300 shadow-md hover:shadow-lg'>
            Explore All Features
          </button>
        </div> */}
      </div>
      
      <style jsx>{`
        @keyframes giggle {
          0%, 100% { transform: rotate(0deg) translate(0, 0); }
          25% { transform: rotate(2deg) translate(2px, 2px); }
          50% { transform: rotate(-2deg) translate(-2px, 0px); }
          75% { transform: rotate(1deg) translate(1px, -1px); }
        }
        
        .animate-giggle {
          animation: giggle 0.5s ease-in-out;
        }
      `}</style>
    </div>
  )
}

export default About
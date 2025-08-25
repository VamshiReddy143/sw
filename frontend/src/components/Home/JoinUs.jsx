import React, { useState } from 'react';
import { FiArrowRight, FiMail } from 'react-icons/fi';

const JoinUs = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail('');
      }, 3000);
    }, 1500);
  };

  return (
    <div className='bg-white to-indigo-50 px-4 py-16 relative'>
    <div className='absolute bg-gradient-to-b from-indigo-50 top-0 left-0 w-full to-white h-[70px] h-1/2'/>
      <div className='max-w-7xl mx-auto text-center rounded-2xl bg-white p-8  md:p-12 z-[9999]'>
        <h1 className='text-3xl md:text-4xl font-bold text-gray-900 mb-4'>
          Ready to Elevate Your Professional Journey?
        </h1>
        
        <p className='text-lg text-gray-600 mb-8 max-w-2xl mx-auto'>
          Join our Skill Exchange Platform today and take the first step towards unlocking your full potential.
        </p>
        
        {isSubmitted ? (
          <div className="bg-green-50 text-green-700 p-4 rounded-lg border border-green-200 max-w-md mx-auto">
            <div className="flex items-center justify-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Thank you! We've sent a confirmation email to your inbox.</span>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiMail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="pl-10 pr-4 py-3 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-300"
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-6 py-3 bg-black hover:bg-gray-700 cursor-pointer text-white font-medium rounded-lg flex items-center justify-center transition-all duration-300 ${
                isSubmitting ? 'opacity-75 cursor-not-allowed' : 'hover:from-indigo-700 hover:to-purple-700 transform hover:-translate-y-0.5'
              }`}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </>
              ) : (
                <>
                  Join Now
                  <FiArrowRight size={20} className="ml-2" />
                </>
              )}
            </button>
          </form>
        )}
        
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center  gap-6 text-sm text-gray-500">
          <div className="flex items-center ">
            <svg className="w-4 h-4 mr-2 bg-green-500 rounded-full  text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            No credit card required
          </div>
          
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-2 bg-green-500 rounded-full  text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Free 14-day trial
          </div>
          
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-2 bg-green-500 rounded-full  text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Cancel anytime
          </div>
        </div>
      </div>
    </div>
  );
};

export default JoinUs;
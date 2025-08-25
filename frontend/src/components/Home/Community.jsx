import React from 'react';

const Community = () => {
  const testimonials = [
    {
      id: 1,
      name: "Alex Johnson",
      role: "Freelancer",
      image: "/images/cuser1.jpg",
      content: "This platform has transformed the way I connect with professionals. The diverse talent pool and real-time communication features have made collaboration seamless and enjoyable.",
      rating: 5
    },
    {
      id: 2,
      name: "John Smith",
      role: "Recruiter",
      image: "/images/cuser2.jpg",
      content: "The skill exchange platform has been a game-changer for my career. I've had the opportunity to work on exciting projects and learn from industry experts.",
      rating: 4
    },
    {
      id: 3,
      name: "Sahekh Mohamed",
      role: "Skill Seeker",
      image: "/images/cuser3.jpg",
      content: "I love how this platform gamifies learning and skill development. It keeps me motivated and engaged while enhancing my abilities.",
      rating: 5
    }
  ];

  // Function to render star ratings
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <svg
        key={index}
        className={`w-5 h-5 ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <div className='min-h-screen flex flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50'>
      <div className='max-w-7xl mx-auto text-center'>
        <h1 className='text-4xl font-bold mb-4 text-gray-900'>What Our Community Says</h1>
        <p className='text-lg text-gray-600 max-w-3xl mx-auto mb-12'>
          Hear from our members about their experiences and success stories
        </p>
        
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id} 
              className='bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col'
            >
              <div className='p-6 flex-grow'>
                <div className='flex justify-center mb-4'>
                  <div className='relative'>
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name} 
                      className='w-20 h-20 rounded-full object-cover border-4 border-white shadow-md'
                    />
                    <div className='absolute -bottom-1 -right-1 bg-indigo-500 rounded-full p-1'>
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                  </div>
                </div>
                
                <div className='flex justify-center mb-4'>
                  <div className='flex'>
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
                
                <p className='text-gray-600 italic text-center mb-6'>
                  "{testimonial.content}"
                </p>
              </div>
              
              <div className=' p-4 text-center'>
                <h2 className='font-bold text- text-lg'>{testimonial.name}</h2>
                <span className=' text-sm'>{testimonial.role}</span>
              </div>
            </div>
          ))}
        </div>
        
        {/* <div className='mt-12 flex justify-center space-x-4'>
          <button className='px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors duration-300'>
            Join Our Community
          </button>
          <button className='px-6 py-3 border border-indigo-600 text-indigo-600 rounded-lg font-medium hover:bg-indigo-50 transition-colors duration-300'>
            Read More Stories
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default Community;
import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-black backdrop-blur-sm shadow-lg py-2' 
        : 'bg-black py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <span className={`text-2xl font-bold transition-colors duration-300 ${
              isScrolled ? 'text-indigo-600' : 'text-white'
            }`}>
              Brand
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
                    isScrolled
                      ? 'text-gray-700 hover:text-indigo-600 hover:bg-gray-100'
                      : 'text-gray-100 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          {/* Auth Buttons - Desktop */}
          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6 space-x-3">
              <button
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
                  isScrolled
                    ? 'text-indigo-600 hover:bg-indigo-100'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                Sign in
              </button>
              <button
                className={`px-4 py-2 rounded-md text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-colors duration-300 ${
                  !isScrolled && 'shadow-lg'
                }`}
              >
                Sign up
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`inline-flex items-center justify-center p-2 rounded-md transition-colors duration-300 ${
                isScrolled
                  ? 'text-gray-700 hover:bg-gray-100'
                  : 'text-white hover:bg-white/10'
              } focus:outline-none`}
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              ) : (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden ${isScrolled ? 'bg-white' : 'bg-gray-900'}`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isScrolled
                  ? 'text-gray-700 hover:text-indigo-600 hover:bg-gray-100'
                  : 'text-gray-100 hover:text-white hover:bg-white/10'
              }`}
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </a>
          ))}
          <div className="pt-4 pb-3 border-t border-gray-200">
            <div className="flex items-center px-5">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                  <span className="text-indigo-600 font-medium">JS</span>
                </div>
              </div>
              <div className="ml-3">
                <div className={`text-base font-medium ${isScrolled ? 'text-gray-800' : 'text-white'}`}>
                  John Smith
                </div>
                <div className={`text-sm font-medium ${isScrolled ? 'text-gray-500' : 'text-gray-300'}`}>
                  john.smith@example.com
                </div>
              </div>
            </div>
            <div className="mt-3 px-2 space-y-1">
              <a
                href="#profile"
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isScrolled
                    ? 'text-gray-700 hover:text-indigo-600 hover:bg-gray-100'
                    : 'text-gray-100 hover:text-white hover:bg-white/10'
                }`}
              >
                Your Profile
              </a>
              <a
                href="#settings"
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isScrolled
                    ? 'text-gray-700 hover:text-indigo-600 hover:bg-gray-100'
                    : 'text-gray-100 hover:text-white hover:bg-white/10'
                }`}
              >
                Settings
              </a>
              <a
                href="#signout"
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isScrolled
                    ? 'text-gray-700 hover:text-indigo-600 hover:bg-gray-100'
                    : 'text-gray-100 hover:text-white hover:bg-white/10'
                }`}
              >
                Sign out
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, X, ChevronDown, Phone, User, ArrowUp } from 'lucide-react';

const NavigationBar = ({ onJoinClick }) => {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [scrollStartTime, setScrollStartTime] = useState(null);
  const dropdownRef = useRef(null);
  const hideTimeoutRef = useRef(null);

  const navLinks = [
    { href: '/', label: 'Home' },
    {
      label: 'Listing',
      hasDropdown: true,
      dropdownItems: [
        // { href: '/for-sale', label: 'For Sale' }, // Commented out - only dealing with rentals
        { href: '/for-rent', label: 'For Rent' }
      ]
    },
    { href: '#property', label: 'Property' },
    { href: '/blog', label: 'Blog' },
    { href: '#aboutus', label: 'About us' },
  ];

  const handleNavClick = (href) => {
    if (href.startsWith('/')) {
      // Navigate to different page
      router.push(href);
    } else if (href.startsWith('#')) {
      // Scroll to section on same page
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollY;
      
      // Clear any existing timeout
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
      
      // At the top of the page
      if (currentScrollY < 10) {
        setIsVisible(true);
        setScrollStartTime(null);
        return;
      }
      
      // When scrolling starts from top (first scroll down)
      if (scrollDelta > 0 && lastScrollY < 50 && !scrollStartTime) {
        setScrollStartTime(Date.now());
        setIsVisible(false);
        
        // Reappear after a brief moment (300ms)
        hideTimeoutRef.current = setTimeout(() => {
          setIsVisible(true);
          setScrollStartTime(null);
        }, 300);
      }
      // Continue scrolling - keep visible
      else if (currentScrollY > 50) {
        setIsVisible(true);
        setScrollStartTime(null);
      }
      // Scrolling up - always visible
      else if (scrollDelta < 0) {
        setIsVisible(true);
        setScrollStartTime(null);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
    };
  }, [lastScrollY, scrollStartTime]);

  return (
    <header 
      className={`bg-[#718ba1]/80 backdrop-blur-sm fixed top-8 z-50 w-full transition-all duration-500 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
      }`}
      style={{
        transformOrigin: 'top center',
        boxShadow: isVisible ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center cursor-pointer">
            <img
              src="/logo-removebg-preview.png"
              alt="Rent Mtaani Logo"
              className="h-[60px] w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-10 relative" ref={dropdownRef}>
            {navLinks.map((link, index) => (
              <div
                key={link.href || link.label}
                className="relative"
                onMouseEnter={() => link.hasDropdown && setIsDropdownOpen(true)}
                onMouseLeave={() => link.hasDropdown && setIsDropdownOpen(false)}
              >
                <button
                  onClick={() => {
                    if (!link.hasDropdown) handleNavClick(link.href);
                  }}
                  className={`flex items-center px-3 py-2 rounded-md ${
                    index === 0
                      ? 'text-white hover:text-[#93c15f] hover:scale-105'
                      : 'text-white hover:text-[#93c15f] hover:scale-105'
                  } transition-all duration-200 font-medium transform`}
                >
                  {link.label}
                  {link.hasDropdown && <ChevronDown className="ml-1 h-4 w-4" />}
                </button>

                {/* Dropdown Menu */}
                {link.hasDropdown && isDropdownOpen && (
                  <div className="absolute top-full left-0 w-48 bg-white rounded-md shadow-lg z-50 animate-curtainDrop border-t-4 border-primary">
                    {link.dropdownItems.map((item) => (
                      <button
                        key={item.href}
                        onClick={() => {
                          handleNavClick(item.href);
                          setIsDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-200 first:rounded-t-md last:rounded-b-md"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop Right Section */}
          <div className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => router.push('/login')}
              className="flex items-center text-white hover:text-[#93c15f] transition-colors cursor-pointer"
            >
              <User className="h-5 w-5 mr-2" />
              Login / Register
            </button>
            <button
              onClick={onJoinClick}
              className="flex items-center bg-[#93c15f] border border-[#93c15f] text-white px-4 py-2 rounded-full hover:bg-[#7ba84f] hover:border-[#7ba84f] transition-colors duration-200 font-medium"
            >
              Add Property
              <ArrowUp className="ml-2 h-4 w-4" />
            </button>

            {/* Sidebar Button */}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="text-white hover:text-[#93c15f] p-2 ml-4 rounded-md transition-all duration-200 transform hover:scale-105"
              aria-label="Toggle sidebar menu"
            >
              <Menu size={24} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white hover:text-gray-200 p-2"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-300 py-4 bg-white">
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link, index) => (
                <div key={link.href || link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className={`text-left ${
                      index === 0
                        ? 'text-gray-700 hover:text-gray-600'
                        : 'text-gray-700 hover:text-gray-600'
                    } transition-colors duration-200 font-medium px-2 py-1`}
                  >
                    {link.label}
                  </button>
                  {link.hasDropdown && (
                    <div className="ml-4 mt-2 space-y-2">
                      {link.dropdownItems.map((item) => (
                        <button
                          key={item.href}
                          onClick={() => handleNavClick(item.href)}
                          className="block text-left text-gray-600 hover:text-gray-800 transition-colors duration-200 px-2 py-1"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <button
                onClick={() => {
                  router.push('/login');
                  setIsMobileMenuOpen(false);
                }}
                className="text-left text-gray-700 px-2 py-1 flex items-center hover:text-[#93c15f] transition-colors w-full"
              >
                <User className="h-5 w-5 mr-2" />
                Login / Register
              </button>
              <button
                onClick={() => {
                  onJoinClick();
                  setIsMobileMenuOpen(false);
                }}
                className="bg-[#93c15f] border border-[#93c15f] text-white px-4 py-2 rounded-full hover:bg-[#7ba84f] hover:border-[#7ba84f] transition-colors duration-200 font-medium text-left flex items-center"
              >
                Add Property
                <ArrowUp className="ml-2 h-4 w-4" />
              </button>
            </nav>
          </div>
        )}

        {/* Sidebar Overlay */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-50"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div
          className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
            isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <img
              src="/logo-removebg-preview.png"
              alt="Rent Mtaani Logo"
              className="h-10 w-auto"
            />
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="text-gray-500 hover:text-gray-700 p-2"
              aria-label="Close sidebar"
            >
              <X size={24} />
            </button>
          </div>

          <div className="p-4">
            <nav className="space-y-4">
              {navLinks.map((link, index) => (
                <button
                  key={link.href || link.label}
                  onClick={() => {
                    handleNavClick(link.href);
                    setIsSidebarOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-3 rounded-lg transition-colors duration-200 font-medium ${
                    index === 0
                      ? 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="mt-8 space-y-4">
              <button
                onClick={() => {
                  router.push('/login');
                  setIsSidebarOpen(false);
                }}
                className="w-full flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#93c15f] transition-colors rounded-lg"
              >
                <User className="h-5 w-5 mr-3" />
                <span>Login / Register</span>
              </button>
              <button
                onClick={() => {
                  onJoinClick();
                  setIsSidebarOpen(false);
                }}
                className="w-full flex items-center justify-center bg-[#93c15f] text-white px-4 py-3 rounded-lg hover:bg-[#7ba84f] transition-colors duration-200 font-medium"
              >
                <ArrowUp className="mr-2 h-5 w-5" />
                Add Property
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tailwind Animation */}
      <style jsx>{`
        @keyframes curtainDrop {
          from {
            opacity: 0;
            transform: scaleY(0);
            transform-origin: top;
          }
          to {
            opacity: 1;
            transform: scaleY(1);
            transform-origin: top;
          }
        }
        .animate-curtainDrop {
          animation: curtainDrop 0.3s ease-out forwards;
        }
      `}</style>
    </header>
  );
};

export default NavigationBar;

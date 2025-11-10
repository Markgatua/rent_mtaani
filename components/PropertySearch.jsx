'use client'

import { useState, useRef, useEffect } from "react";
import { Search, MapPin, Home, CreditCard, ChevronDown } from "lucide-react";

// Custom Select Component
const CustomSelect = ({ options, value, onChange, placeholder, icon: Icon }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle keyboard navigation
  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setIsOpen(!isOpen);
    } else if (event.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const handleOptionClick = (optionValue) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  const selectedOption = options.find(option => option.value === value);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        className="flex items-center justify-between w-full px-3 py-2 text-left bg-white border border-gray-200 rounded-lg shadow-sm hover:border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
      >
        <div className="flex items-center">
          {Icon && <Icon className="text-gray-400 w-4 h-4 mr-2" />}
          <span className={selectedOption ? "text-gray-900" : "text-gray-500"}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-[100] w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg animate-in fade-in-0 zoom-in-95">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleOptionClick(option.value)}
              className={`w-full px-3 py-2 text-left hover:bg-gray-50 focus:bg-gray-50 focus:outline-none transition-colors duration-150 ${
                value === option.value ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const PropertySearch = () => {
  // State variables for each search field
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [action, setAction] = useState("");

  // Options for dropdowns
  const locationOptions = [
    { value: "", label: "Select location" },
    { value: "nairobi", label: "Nairobi" },
    { value: "nakuru", label: "Nakuru" },
    { value: "mombasa", label: "Mombasa" }
  ];

  const typeOptions = [
    { value: "", label: "Select type" },
    { value: "apartment", label: "Apartment" },
    { value: "house", label: "House" },
    { value: "land", label: "Land" }
  ];

  const actionOptions = [
    { value: "", label: "Buy or rent" },
    { value: "buy", label: "Buy" },
    { value: "rent", label: "Rent" }
  ];

  // Handler for search button click
  const handleSearch = () => {
    const searchData = {
      query,
      location,
      type,
      action
    };
    console.log(searchData);
  };
  return (
    <section className="w-full bg-transparent py-6 md:py-8 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <h2 className="text-lg font-semibold mb-4">Search</h2>

        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 bg-white border rounded-2xl p-4 shadow-sm">
          {/* Search Input */}
          <div className="flex items-center w-full md:w-1/3 border-b md:border-b-0 md:border-r pr-4">
            <Search className="text-gray-400 w-5 h-5 mr-2" />
            <input
              type="text"
              placeholder="Search..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full outline-none bg-transparent text-gray-600 placeholder-gray-400"
            />
          </div>

          {/* Location */}
          <div className="flex items-center w-full md:w-1/4 border-b md:border-b-0 md:border-r pr-4">
            <CustomSelect
              options={locationOptions}
              value={location}
              onChange={setLocation}
              placeholder="Select location"
              icon={MapPin}
            />
          </div>

          {/* Property Type */}
          <div className="flex items-center w-full md:w-1/4 border-b md:border-b-0 md:border-r pr-4">
            <CustomSelect
              options={typeOptions}
              value={type}
              onChange={setType}
              placeholder="Select type"
              icon={Home}
            />
          </div>

          {/* Buy or Rent */}
          <div className="flex items-center w-full md:w-1/4 border-b md:border-b-0 pr-4">
            <CustomSelect
              options={actionOptions}
              value={action}
              onChange={setAction}
              placeholder="Buy or rent"
              icon={CreditCard}
            />
          </div>

          {/* Search Button */}
          <button
            onClick={handleSearch}
            className="w-full md:w-auto bg-black text-white font-medium px-8 py-3 rounded-full hover:bg-gray-800 transition"
          >
            SEARCH
          </button>
        </div>
      </div>
    </section>
  );
};

export default PropertySearch;

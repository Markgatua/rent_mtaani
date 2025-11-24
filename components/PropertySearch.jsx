'use client'

import { useState } from "react";
import { Search, Home, Filter, Building2, Building, House } from "lucide-react";
import AdvancedFilterModal from "./AdvancedFilterModal";

const PropertySearch = () => {
  const [activeTab, setActiveTab] = useState("rent"); // Changed default from "buy" to "rent"
  const [searchQuery, setSearchQuery] = useState("");
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  const tabs = [
    // { id: "buy", label: "Buy" }, // Commented out - only dealing with rentals
    { id: "rent", label: "Rent" },
    // { id: "sold", label: "Sold" } // Commented out - only dealing with rentals
  ];

  const getPlaceholder = () => {
    switch (activeTab) {
      // case "buy":
      //   return "Search Products for Buy"; // Commented out - only dealing with rentals
      case "rent":
        return "Search Products for Rent";
      // case "sold":
      //   return "Search Sold Products"; // Commented out - only dealing with rentals
      default:
        return "Search Products for Rent";
    }
  };

  const handleSearch = () => {
    console.log("Searching for:", searchQuery, "Tab:", activeTab);
  };

  const handleAdvancedSearch = (filters) => {
    console.log("Advanced filters:", filters);
    // Handle advanced search with filters
  };

  const propertyCategories = [
    { icon: Home, label: "Houses" },
    { icon: Building2, label: "Apartments" },
    { icon: Building, label: "Office" },
    { icon: House, label: "Villa" }
  ];

  return (
    <section className="w-full bg-transparent py-6 md:py-8">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Tabs */}
        <div className="mb-4">
          <div className="inline-flex bg-white rounded-lg shadow-sm p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-2 rounded-md font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-gray-900 text-white shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="h-0.5 bg-black mt-1 mx-auto w-8"></div>
                )}
              </button>
            ))}
          </div>
          </div>

        {/* Main Search Bar */}
        <div className="bg-white rounded-xl shadow-lg p-4 mb-4">
          <div className="flex items-center gap-4">
            {/* Search Input */}
            <div className="flex-1 flex items-center gap-3">
              <Home className="text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={getPlaceholder()}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 outline-none text-gray-700 placeholder-gray-400"
            />
          </div>

            {/* Advanced Button */}
            <button
              onClick={() => setIsFilterModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors border border-gray-200 rounded-lg hover:border-gray-300"
            >
              <Filter className="w-4 h-4" />
              <span className="font-medium">Advanced</span>
            </button>

          {/* Search Button */}
          <button
            onClick={handleSearch}
              className="bg-black text-white p-3 rounded-full hover:bg-gray-800 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Property Categories */}
        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
          {propertyCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <button
                key={index}
                className="flex flex-col items-center gap-2 p-4 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                  <IconComponent className="w-6 h-6 text-gray-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">{category.label}</span>
          </button>
            );
          })}
        </div>
      </div>

      {/* Advanced Filter Modal */}
      <AdvancedFilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        onSearch={handleAdvancedSearch}
      />
    </section>
  );
};

export default PropertySearch;

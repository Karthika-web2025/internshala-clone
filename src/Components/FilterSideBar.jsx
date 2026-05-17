import {
  ChevronDown,
  ChevronUp,
  CircleHelp,
} from "lucide-react";

import { useState } from "react";




const FilterSidebar = ({ filters, setFilters }) => {

    const [showMoreFilters, setShowMoreFilters] =
  useState(false);
  return (

    <div className="bg-white p-5 rounded-xl shadow-sm border sticky top-24">

      {/* Header */}
      <div className="flex justify-between items-center mb-5">

        <h2 className="text-lg font-bold">
          Filters
        </h2>

        <button
          onClick={() =>
            setFilters({
              profile: "",
              location: "",
              duration: "",
              stipend: 0,
              workFromHome: false,
              partTime: false,
            })
          }
          className="text-blue-600 text-sm"
        >
          Clear All
        </button>

      </div>

      {/* Profile */}
      <div className="mb-5">

        <label className="text-sm font-semibold text-gray-700">
          Profile
        </label>

        <input
          type="text"
          placeholder="e.g. React Developer"
          value={filters.profile}
          onChange={(e) =>
            setFilters({
              ...filters,
              profile: e.target.value,
            })
          }
          className="w-full border rounded-lg p-3 mt-2 outline-none focus:border-blue-500"
        />

      </div>

      {/* Location */}
      <div className="mb-5">

        <label className="text-sm font-semibold text-gray-700">
          Location
        </label>

        <input
          type="text"
          placeholder="e.g. Chennai"
          value={filters.location}
          onChange={(e) =>
            setFilters({
              ...filters,
              location: e.target.value,
            })
          }
          className="w-full border rounded-lg p-3 mt-2 outline-none focus:border-blue-500"
        />

      </div>

      {/* Checkboxes */}
      <div className="space-y-4 mb-6">

        <label className="flex items-center gap-3 cursor-pointer">

          <input
            type="checkbox"
            checked={filters.workFromHome}
            onChange={(e) =>
              setFilters({
                ...filters,
                workFromHome: e.target.checked,
              })
            }
            className="w-4 h-4"
          />

          <span className="text-gray-700">
            Work from home
          </span>

        </label>

        <label className="flex items-center gap-3 cursor-pointer">

          <input
            type="checkbox"
            checked={filters.partTime}
            onChange={(e) =>
              setFilters({
                ...filters,
                partTime: e.target.checked,
              })
            }
            className="w-4 h-4"
          />

          <span className="text-gray-700">
            Part-time
          </span>

        </label>

      </div>

      {/* Duration */}
      <div className="mb-6">

        <label className="text-sm font-semibold text-gray-700">
          Duration
        </label>

        <input
          type="text"
          placeholder="e.g. 3 Months"
          value={filters.duration}
          onChange={(e) =>
            setFilters({
              ...filters,
              duration: e.target.value,
            })
          }
          className="w-full border rounded-lg p-3 mt-2 outline-none focus:border-blue-500"
        />

      </div>

      {/* Stipend Slider */}
      <div>

        <div className="flex justify-between items-center mb-2">

          <label className="text-sm font-semibold text-gray-700">
            Desired minimum monthly stipend
          </label>

          <span className="text-blue-600 font-semibold">
            ₹ {filters.stipend}k
          </span>

        </div>

        <input
          type="range"
          min="0"
          max="10"
          step="1"
          value={filters.stipend}
          onChange={(e) =>
            setFilters({
              ...filters,
              stipend: e.target.value,
            })
          }
          className="w-full accent-blue-600"
        />

        <div className="flex justify-between text-sm text-gray-500 mt-1">
          <span>0k</span>
          <span>10k</span>
        </div>

      </div>

      {/* View More Filters */}

<div className="mt-6 border-t pt-4">

  <button
    onClick={() =>
      setShowMoreFilters(!showMoreFilters)
    }
    className="flex items-center justify-between w-full text-blue-600 font-medium"
  >

    <span>View more filters</span>

    {showMoreFilters ? (
      <ChevronUp size={18} />
    ) : (
      <ChevronDown size={18} />
    )}

  </button>

  {showMoreFilters && (

    <div className="mt-5 space-y-5">

      {/* Starting From */}

      <div>

        <label className="text-sm font-semibold text-gray-700">
          Starting from (or after)
        </label>

        <input
          type="date"
          className="w-full border rounded-lg p-3 mt-2 outline-none focus:border-blue-500"
        />

      </div>

      {/* Max Duration */}

      <div>

        <label className="text-sm font-semibold text-gray-700">
          Max. duration (months)
        </label>

        <input
          type="number"
          placeholder="e.g. 6"
          className="w-full border rounded-lg p-3 mt-2 outline-none focus:border-blue-500"
        />

      </div>

      {/* Checkbox Filters */}

      <div className="space-y-4">

        {/* Internship with Job Offer */}

        <label className="flex items-center justify-between cursor-pointer">

          <div className="flex items-center gap-3">

            <input type="checkbox" className="w-4 h-4" />

            <span className="text-gray-700">
              Internship with job offer
            </span>

          </div>

          <CircleHelp
            size={16}
            className="text-gray-400"
          />

        </label>

        {/* Fast Response */}

        <label className="flex items-center justify-between cursor-pointer">

          <div className="flex items-center gap-3">

            <input type="checkbox" className="w-4 h-4" />

            <span className="text-gray-700">
              Fast response
            </span>

          </div>

          <CircleHelp
            size={16}
            className="text-gray-400"
          />

        </label>

        {/* Early Applicant */}

        <label className="flex items-center justify-between cursor-pointer">

          <div className="flex items-center gap-3">

            <input type="checkbox" className="w-4 h-4" />

            <span className="text-gray-700">
              Early applicant
            </span>

          </div>

          <CircleHelp
            size={16}
            className="text-gray-400"
          />

        </label>

        {/* Internships for Women */}

        <label className="flex items-center justify-between cursor-pointer">

          <div className="flex items-center gap-3">

            <input type="checkbox" className="w-4 h-4" />

            <span className="text-gray-700">
              Internships for women
            </span>

          </div>

          <CircleHelp
            size={16}
            className="text-gray-400"
          />

        </label>

      </div>


      {/* Keyword Search */}

{/* Keyword Search */}

<div className="mt-6 border-t pt-5 text-center">

  <label className="text-sm font-semibold text-gray-700 block mb-3">
    Keyword Search
  </label>

  <div className="relative">

    {/* Search Icon */}

    <div className="absolute inset-y-0 left-0 flex items-center pl-3">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5 text-blue-600"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
    </div>

    {/* Input */}

    <input
      type="text"
      placeholder="e.g. Design, MBA, Android..."
      value={filters.keyword || ""}
      onChange={(e) =>
        setFilters({
          ...filters,
          keyword: e.target.value,
        })
      }
      className="w-full bg-blue-50 border border-blue-200 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-blue-500"
    />

  </div>

</div>

    </div>

  )}

</div>

    </div>
  );
};

export default FilterSidebar;
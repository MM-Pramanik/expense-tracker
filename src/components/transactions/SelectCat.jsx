import React, { useState, useRef, useEffect, useCallback } from "react";

const SelectCat = ({ stateSet, onClick, selectOpt }) => {
  const [isToggle, setIsToggle] = useState(false);
  const container = useRef(null);
  const { category, setCategory } = stateSet;

  useEffect(() => {
    const handClickOutside = (e) => {
      if (container.current && !container.current.contains(e.target)) {
        setIsToggle(false);
      }
    };
    document.addEventListener("click", handClickOutside);
    return () => {
      document.removeEventListener("click", handClickOutside);
    };
  }, [container]);
  return (
    <div ref={container} className="relative">
      <span
        onClick={() => setIsToggle(!isToggle)}
        className={`inline-flex items-center justify-between min-w-32 px-3 py-2 text-sm font-semibold text-gray-700 bg-blue-400 rounded-md shadow-sm cursor-pointer transition-all duration-200 hover:bg-blue-300 hover:border-blue-200`}
      >
        {category ? `${category}` : `Category`}
        {/* Icon svg */}
        <svg
          className={`ml-2 h-4 w-4 transition-transform duration-200 ${isToggle ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </span>
      {isToggle && (
        <ul className="absolute top-10 p-2 border border-gray-300 rounded-sm w-full bg-white shadow-lg z-10 py-1">
          {selectOpt?.map((item, index) => {
            return (
              <li
                onClick={() => {
                  setCategory(item);
                  setIsToggle(false);
                }}
                key={index}
                className="px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer transition-colors duration-150"
              >
                {item}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default SelectCat;

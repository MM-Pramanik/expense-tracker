//ACT: Imports
import React, { useState, useRef, useEffect } from "react";

function SelectRecur({ stateSet, className, selectOpt }) {
  // States
  const [isToggle, setIsToggle] = useState(false);
  // useRef
  const container = useRef(null);
  //Destructuring
  const { recurrence, setRecurrence } = stateSet;

  //ACT: useEffect
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (container.current && !container.current.contains(e.target)) {
        setIsToggle(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [container]);
  return (
    <div ref={container} className="relative">
      <span
        onClick={() => setIsToggle(!isToggle)}
        className="inline-flex items-center justify-between min-w-32 px-3 py-2 text-sm font-semibold text-gray-700 bg-amber-300 rounded-md shadow-sm cursor-pointer transition-all duration-200 hover:bg-amber-200 hover:border-amber-300"
      >
        {recurrence ? `${recurrence}` : `Recurrence`}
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
          {selectOpt?.map((item) => {
            return (
              <li
                onClick={() => {
                  setRecurrence(item.recur);
                  setIsToggle(false);
                }}
                key={item.id}
                className="px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer transition-colors duration-150"
              >
                {item.recur}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default SelectRecur;

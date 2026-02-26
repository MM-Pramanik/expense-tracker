import React, { useState } from "react";
function SelectField({ className }) {
  const [isToggle, setIsToggle] = useState(false);
  return (
    <select className={`${className}`}>
      <option className="border-0" value="">
        Weekly
      </option>
      <option value="">Monthly</option>
    </select>
  );
}

export default SelectField;

import React, { useState } from "react";
import "../styles/toggleSwitch.css";

export default function ToggleSwitch({ onToggle,leftLabel, rightLabel }) {

   const [isChecked, setIsChecked] = useState(false);

    const handleToggle = (e) => {
    const checked = e.target.checked;
    onToggle(checked);   // send value to parent
    setIsChecked(checked); 
  };
   
  return (
    <div className="toggleContainer">
    <label htmlFor="filter" className="switch" aria-label="Toggle Filter">
        <input type="checkbox" checked={isChecked}
          onChange={handleToggle} id="filter" />
        <span>{leftLabel}</span>
        <span>{rightLabel}</span>
      </label>
      </div>
  )
}

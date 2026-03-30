import React, { useState } from "react";
import "../styles/checkbox.css";

export default function CheckBox({ onToggle,leftLabel, rightLabel }) {

   const [isChecked, setIsChecked] = useState(false);

    const handleToggle = (e) => {
    const checked = e.target.checked;
    onToggle(checked);   // send value to parent
    setIsChecked(checked); 
  };
   
  return (
    <div className="toggleContainer">
   <label className="containertoggle">
        <input type="checkbox"
        checked={isChecked}
          onChange={handleToggle} />
        <div className="checkmarktoggle" />
      </label>
      </div>
  )
}
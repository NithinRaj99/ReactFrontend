import React, { useState } from 'react'
import "../styles/auth.css";
import CheckBox from '../components/CheckBox';


export default function Signup() {

const [creator,setCreator]=useState(false);;

const handleToggle = (value) => {
   if (value) {
    console.log("ALL selected");
    setCreator(true);

  } else {
    console.log("my selected");
      setCreator(false);
  }
};
  return (
    <div>
       <div className="auth-wrapper">
      <div className="auth-card glass">
        <h2>Create Account ✨</h2>
        <p className="auth-subtitle">Start your learning journey</p>

        <form className="auth-form">
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <CheckBox  onToggle={handleToggle}  />

          <button className="btn glass-btn">Sign Up</button>
        </form>

        <p className="auth-footer">
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
    </div>
  )
}

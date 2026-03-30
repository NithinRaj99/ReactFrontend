import React from 'react';
import '../styles/UserProfile.css'; 
import { useLocation } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const UserProfile = () => {

var user;
    const token = localStorage.getItem("coursetoken");

if (token) {
 user = jwtDecode(token);

  console.log(user.userName);
  console.log(user.role);
   console.log(user.sub);
}

  return (
    // ... rest of your component code ...
    <div className="container" >
       <div className="page-title" style={{ textAlign: 'center' }}>
          <h1>My <span style={{ color: '#38bdf8' }}>Profile</span></h1>
        </div>

        {/* Profile Card utilizing the 'glass' class */}
        <div className="glass profile-card">
          
          {/* Hidden User ID */}
          <input type="hidden" name="userId" value={user.userName} />

          <div className="profile-header">
            <div className="avatar-container">
              {/* Using UI Avatars to generate a default pic with your theme color */}
              <img 
                src={`https://ui-avatars.com/api/?name=${user.userName}&background=38bdf8&color=fff&size=128`} 
                alt="Profile" 
                className="profile-pic" 
              />
            </div>
            
            <div className="profile-info">
              <h2 className="username">{user.userName}</h2>
              <span className="role-badge">{user.role}</span>
            </div>
          </div>

          <hr className="divider" />
<div className='extra-details'>
          <div className="profile-details">
            <div className="detail-item">
              <label>Email Address</label>
              <p>{user.sub}</p>
            </div>
            
            <div className="detail-item">
              <label>Membership</label>
              <p>Standard Access</p>
            </div>
          </div>

          <div className="profile-actions">
            <button className="btn glass-btn">Edit Details</button>
          </div>
</div>
        </div>
    </div>
  );
};

export default UserProfile;
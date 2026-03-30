import React from 'react'
import "../styles/courses.css";
import { Link } from 'react-router-dom'
import { jwtDecode } from "jwt-decode";


export default function CourseCard({ id,title, description, level, duration,price,url }) {
  const course = {
    id,
    title,
    description,
    level,
    duration,
    price,
    url
  };
    var user;
    var role;
    const token = localStorage.getItem("coursetoken");
  if (token) {
   user = jwtDecode(token);
   role=user.role=="UPLOADER"
    console.log(user.userName);
    console.log(user.role);
     console.log(user.sub);
  }
  const baseMediaUrl = import.meta.env.VITE_API_MEDIA_URL;

  return (
    <div>
       <div className="course-card glass">
      <img 
        src={`${baseMediaUrl}${url}`} 
        alt={title} 
        className="course-image"
      />
      <h3 className="course-title">{title}</h3>

      <p className="course-desc">{description}</p>

      <div className="course-meta">
        <span>{level}</span>
        <span>{duration}</span>
      </div>

      {!role&&<Link
        to="/viewcourse"
        state={{ course }}
        className="course-link"
      >
        View Course →
      </Link>}

    </div>
   
    </div>
  )
}

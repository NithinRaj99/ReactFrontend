import React from "react";
import { useLocation } from "react-router-dom";
import "../styles/view-course.css";

function ViewCourse() {

     const { state } = useLocation();
  const { course } = state || {};

  if (!course) {
    return <p>No course data found</p>;
  }
  const videos = [
    
      "Introduction to React",
      "JSX & Components",
      "Props and State",
      "React Hooks Deep Dive",
      "React Router",
      "Performance Optimization"] ;

  return (
    <div className="container">
      <div className="view-course glass">
        {/* Left: Image */}
        <div className="course-image">
          <img src={""} alt={course.title} />
        </div>

        {/* Right: Details */}
        <div className="course-info">
          <h1>{course.title}</h1>
          <p className="course-description">{course.description}</p>

          <div className="course-price">
            <span>Price</span>
            <h2>{course.price}</h2>
          </div>

          <button className="btn enroll-btn">Enroll Now</button>
        </div>
      </div>

      {/* Video List */}
      <div className="video-section glass">
        <h2>Course Content</h2>

        <ul className="video-list">
          {videos.map((video, index) => (
            <li key={index}>
              <span className="video-index">{index + 1}</span>
              <span className="video-title">{video}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ViewCourse;

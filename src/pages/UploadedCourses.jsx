import React,{ useState ,useEffect} from 'react'
import "../styles/courses.css";
import CourseCard from '../components/CourseCard'
import ToggleSwitch from '../components/ToggleSwitch';
import axios from "axios";
import api from "../api/axiosClient";
import { Link } from "react-router-dom";

export default function Courses() {
  const token = localStorage.getItem("coursetoken");
  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  const [allCourse, setAllCourse] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);



function getCourses(page) {
  api.get(`/courses/uploader/my-courses`, {
    headers: {
      Authorization: `Bearer ${token}`
    },
    params: { page: page, size: 10 }
  })
  .then(res => {
    setAllCourse(res.data.content);
    setTotalPages(res.data.totalPages);
  })
  .catch(err => console.error(err));
}

useEffect(() => {
  getCourses(page);
}, [page]);


  return (
<>

    <div>
      <div className='addCourseContainer'>
      <Link to="/add-course" className="addCourseButton">+ Add Course</Link>
      </div>
       <div className="container">

      <div className="course-grid">
        {allCourse.map((course) => (
          <CourseCard
            key={course.id}
            id={course.id}
            title={course.title}
            url={course.thumbnailUrl}
            role="UPLOADER"
          />
        ))}
      </div>
    </div>
    <div>
  {Array.from({ length: totalPages }, (_, i) => (
    <button 
      key={i} 
      onClick={() => setPage(i)}
      style={{ margin: "5px", fontWeight: page === i ? "bold" : "normal" }}
    >
      {i + 1}
    </button>
  ))}
</div>
    </div>
    </>
  )
}

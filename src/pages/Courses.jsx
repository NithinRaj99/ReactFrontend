import React,{ useState ,useEffect} from 'react'
import "../styles/courses.css";
import CourseCard from '../components/CourseCard'
import ToggleSwitch from '../components/ToggleSwitch';
import axios from "axios";
import api from "../api/axiosClient";

export default function Courses() {
  const token = localStorage.getItem("coursetoken");
  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  const [allCourse, setAllCourse] = useState([]);
  const [myCourse, setMyCourse] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const handleToggle = (value) => {
    

   if (value) {
    console.log("ALL selected");
    setShowAll(true);

  } else {
    console.log("my selected");
      setShowAll(false);
  }
};


function getCourses(page) {
 api.get(`/courses/allCourses`, {
  params: { page: page, size: 10 }
})
.then(res => {
  setAllCourse(res.data.content);
  setTotalPages(res.data.totalPages);
})
.catch(err => console.error(err));
}

 useEffect(() => {

  if (showAll) {
    if (allCourse.length === 0){
   getCourses(0);
  }
  } else {

    api.get(`/enrollments/user/enrollments`)
    .then(res => {
      setMyCourse(res.data);
    })
    .catch(err => console.error(err));

  }

}, [showAll]);

useEffect(() => {
  getCourses(page);
}, [page]);


  return (
<>
{token&&<ToggleSwitch leftLabel="My Courses"
  rightLabel="All Courses" onToggle={handleToggle} />}
    <div>
       <div className="container">

      <div className="course-grid">
        {(showAll?allCourse:myCourse).map((course) => (
          <CourseCard
            key={course.id}
            title={course.title}
            id={course.id}
            url={course.thumbnailUrl}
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
      {i+1}
    </button>
  ))}
</div>
    </div>
    </>
  )
}

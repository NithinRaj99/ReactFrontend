import { useState,useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Home from './pages/Home'
import Navbar from './pages/Navbar'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Courses from './pages/Courses'
import ViewCourse from './pages/ViewCourse'
import UserProfile from './pages/UserProfile'
import UploadedCourses from './pages/UploadedCourses'
import AddCourse from './pages/AddCourse'
import EditCourse from './pages/EditCourse'
import {isTokenExpired} from "./utils/authUtil";

function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const token = localStorage.getItem("coursetoken");

    if (token && isTokenExpired(token)) {
      localStorage.removeItem("coursetoken");
      window.location.href = "/login";
    }
  }, []);

  return (
    <>
    <Navbar/>
     <Routes>
      <Route path="/" element={<Home />} />
       <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/viewcourse" element={<ViewCourse />} />
        <Route path="/userprofile" element={<UserProfile />} />
        <Route path="/uploadedcourses" element={<UploadedCourses/>} />
        <Route path="/add-course" element={<AddCourse/>} />
        <Route path="/edit-course/:id" element={<EditCourse />} />
    </Routes>
    </>
  )
}

export default App

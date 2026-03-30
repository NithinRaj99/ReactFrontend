import React, { useState,useEffect } from 'react'
import { useParams } from "react-router-dom";
import api from "../api/axiosClient";

export default function EditCourse() {
    const { id } = useParams();
    const baseMediaUrl = import.meta.env.VITE_API_MEDIA_URL;

    const [course,setcourse]= useState("");

    useEffect(() => {
   
    api.get(`/courses/${id}`)
  .then(res => {
    setcourse(res.data);
  })
  .catch(err => console.error(err));

    }, []);
  return (
    <div>
      <img 
                src={`${baseMediaUrl}${course.thumbnailUrl}`} 
                alt="preview" 
                width="200"
                />
      <h2>{course.title}</h2>
      <p>{course.description}</p>
      <p>{course.price}</p>
      <p>{course.level}</p>
      <p>{course.category}</p>
    </div>
  )
}

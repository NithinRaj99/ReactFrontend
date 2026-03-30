import React,{useState} from 'react'
import axios from "axios";
import api from "../api/axiosClient";
import { useNavigate } from "react-router-dom";

export default function AddCourse() {
    const [courseName, setCourseName] = useState("");
    const [courseDesc, setCourseDesc] = useState("");
    const [courseImg, setCourseImg] = useState(null);
    const [preview, setPreview] = useState(null);
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [level, setLevel] = useState("");
    const navigate = useNavigate();

    const baseMediaUrl = import.meta.env.VITE_API_MEDIA_URL;
    const baseUrl = import.meta.env.VITE_API_BASE_URL;
    const token = localStorage.getItem("coursetoken");

    const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Only image files are allowed!");
      e.target.value = null;

      setCourseImg(null);

      return;
  }
    setCourseImg(file);

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };


  const handleCourse = async (e) => {
    e.preventDefault(); // stop page refresh

  if (
    !courseName ||
    !courseDesc ||
    !courseImg ||
    !price ||
    !level ||
    !category
  ) {
    alert("Please fill all required fields");
    return;
  }
     if (!courseImg) {
      alert("Select file first");
      return;
    }

    try {
      
      const formData = new FormData();
      formData.append("file", courseImg);

      const uploadRes = await axios.post(
        `${baseMediaUrl}/upload`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      const videoUrl = uploadRes.data.url;
      console.log("Video URL:", videoUrl);


      const courseData = {
        title: courseName,
        description: courseDesc,
        thumbnailUrl: videoUrl,
        category: category,
        price: price,
        level: level
      };

      const springRes = await api.post("/courses", courseData);

      console.log("Saved in Spring:", springRes.data);

      alert("Upload + Save successful!");
      navigate(`/edit-course/${springRes.data.id}`);

    } catch (error) {
      console.error(error);
      alert("Error occurred");
    }

  };
  return (
    <div>
       <form className="course-form" onSubmit={handleCourse}>
         <div>
            <input
                  type="Text"
                  placeholder="Course Name"
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                  required
                />
          </div>
          <div>
             <textarea
                  value={courseDesc}
                  onChange={(e) => setCourseDesc(e.target.value)}
                  placeholder="Course Description"
                  rows={5}
                  cols={40}
              />
          </div>
          <div>
             {preview && (
                <img 
                src={preview} 
                alt="preview" 
                width="200"
                />
      )}
              <input type="file" accept="image/*" onChange={handleImageChange} />
            
          </div>
          <div>
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Select Category</option>
                <option value="1">Java</option>
                <option value="4">Frontend</option>
                <option value="3">Python</option>
              </select>
          </div>
          <div>
            <input
                  type="Number"
                  placeholder="Price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
          </div>
          <div>
              <select 
                value={level} 
                onChange={(e) => setLevel(e.target.value)}
              >
                <option value="">Select Level</option>
                <option value="BEGINNER">BEGINNER</option>
                <option value="INTERMEDIATE">INTERMEDIATE</option>
                <option value="ADVANCED">ADVANCED</option>
              </select>
          </div>
          <button>Save</button>
          </form>
    </div>
  )
}

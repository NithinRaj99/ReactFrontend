import { Link,useNavigate  } from 'react-router-dom'
import { jwtDecode } from "jwt-decode";


export default function Navbar() {

  const token = localStorage.getItem("coursetoken");
  var user = null;
  var role = null;
  if (token) {
   user = jwtDecode(token);
   role = user.role;
  }
   
  const navigate = useNavigate();
   const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    
    if (confirmLogout) {
      localStorage.removeItem("coursetoken");
      navigate("/login");
    }
  };
  return (
    <nav className="glass-nav navbar">
      <h2 className="logo">Course<span>Glass</span></h2>
      <div >
        <Link to="/">Home</Link>
        {role=="UPLOADER"?<Link to="/uploadedcourses">Uploaded Courses</Link>:<Link to="/courses">Courses</Link>}
        {token?
        <>
        <Link to="/userprofile">Profile</Link>
        <button onClick={handleLogout}>Logout</button>
        </>
        :<><Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
        </>}
        
      </div>
    </nav>
  )
}

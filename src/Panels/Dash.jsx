/*import { courses } from "../data.jsx";
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      
      <aside className="dashboard-sidebar">
        <h3>Menu</h3>
        <ul>
          <li ><Link to="/Courses">All Courses</Link></li>
          <li><Link to="/assignment">My Assignments</Link></li>
          <li><Link to="/grades">Grades</Link></li>
          <li><a href="#">Settings</a></li>
        </ul>
      </aside>
    <div className="dashboard-content">
      <br></br>
      <br></br>
      <h2 style={{color:"magenta"}}>Achive your career goals with cicada✨✨✨</h2>
    <br></br>
      <div className="templates-section">
        <b><h2 style={{color:"black"}}>Trending Courses</h2></b>
        <div className="template-grid">
          {courses.map((template) => (
            <div key={template.id} className="template-card">
              <img 
              src={template.image}
              alt={template.title}
              className="template-image"/>
              <h3>{template.title}</h3>
              <p>{template.description}</p>
              <Link to={`/courses/${template.id}`} className="use-template-btn">
                View Courses
              </Link>
            </div>
          ))}
          
        </div>
      </div>
      </div>
    </div>
    
    
  );
};

export default Dashboard;*/
import { courses } from "../data.jsx";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const user = JSON.parse(sessionStorage.getItem("currentUser"));

  return (
    <div className="dashboard-container">
      
      <aside className="dashboard-sidebar">
        <h3>Menu</h3>
        <ul>
          <li><Link to="/courses">All Courses</Link></li>
          <li><Link to="/assignment">My Assignments</Link></li>
          <li><Link to="/grades">Grades</Link></li>
          <li><a href="#">Settings</a></li>
        </ul>
      </aside>

      <div className="dashboard-content">
        <br />
        <br />
        <h2 style={{ color: "magenta" }}>
          Welcome {user?.name || "Guest"} 👋
        </h2>

    

        <h2 style={{ color: "pink" }}>
          Achieve your career goals with CICADA ✨✨✨
        </h2>

        <br />

        <div className="templates-section">
          <b><h2 style={{ color: "black" }}>Trending Courses</h2></b>

          <div className="template-grid">
            {courses.map((template) => (
              <div key={template.id} className="template-card">
                <img
                  src={template.image}
                  alt={template.title}
                  className="template-image"
                />

                <h3>{template.title}</h3>
                <p>{template.description}</p>

                <Link
                  to={`/courses/${template.id}`}
                  className="use-template-btn"
                >
                  View Courses
                </Link>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
import Navbar from "./Comp/Navbar.jsx";
import Dashboard from "./Panels/Dash.jsx";
import Courses from "./Panels/Courses.jsx";
import CourseDetail from "./Panels/courseinfo.jsx";
import Footer from "./Comp/Footer.jsx";
import Login from "./Panels/login.jsx";      
import Register from "./Panels/register.jsx";
import Assignments from "./Panels/assignment.jsx";
import Grades from "./Panels/grades.jsx";
import Cart from "./Panels/cart.jsx";
import "./App.css";
import { BrowserRouter as Router,Routes,Route } from "react-router-dom";

const App = () => {
  return (
    <Router>
      <Navbar />
      <div className="container" style={{flexGrow:1}}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/assignment" element={<Assignments />} />
          <Route path="/grades" element={<Grades />} />
          <Route path="/cart" element={<Cart />} />        
        </Routes>
      </div>
      <Footer />
    </Router>
  );
};

export default App

/*import Navbar from "./Comp/Navbar.jsx";
import Dashboard from "./Panels/Dash.jsx";
import Courses from "./Panels/Courses.jsx";
import CourseDetail from "./Panels/courseinfo.jsx";
import Footer from "./Comp/Footer.jsx";
import Login from "./Panels/login.jsx";      
import Register from "./Panels/register.jsx";
import Assignments from "./Panels/assignment.jsx";
import Grades from "./Panels/grades.jsx";
import Cart from "./Panels/cart.jsx";
import Help from "./Panels/help&support.jsx";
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
          <Route path="/help&support" element={<Help/>} />    
        </Routes>
      </div>
      <Footer />
    </Router>
  );
};

export default App;*/
/*import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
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
import Help from "./Panels/help&support.jsx";
import "./App.css";

const App = () => {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Component to protect private routes
  const ProtectedRoute = ({ children }) => {
    if (!isAuthenticated) {
      // If not logged in, redirect to login page
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  return (
    <Router>
      {/* Pass auth state to Navbar to show/hide logout button */
    /*  <Navbar isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
      
      <Routes>
        {/* Public Routes */
      /*  <Route path="/login" element={<Login setAuth={setIsAuthenticated} />} />
        <Route path="/register" element={<Register setAuth={setIsAuthenticated} />} />

        {/* Protected Routes - Wrapping children in ProtectedRoute */
      /*  <Route path="/" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/Courses" element={
          <ProtectedRoute>
            <Courses />
          </ProtectedRoute>
        } />
        <Route path="/CourseDetail/:id" element={
          <ProtectedRoute>
            <CourseDetail />
          </ProtectedRoute>
        } />
        <Route path="/Assignments" element={
          <ProtectedRoute>
            <Assignments />
          </ProtectedRoute>
        } />
        <Route path="/Grades" element={
          <ProtectedRoute>
            <Grades />
          </ProtectedRoute>
        } />
        <Route path="/Cart" element={
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        } />
        <Route path="/Help" element={
          <ProtectedRoute>
            <Help />
          </ProtectedRoute>
        } />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;*/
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
import Help from "./Panels/help&support.jsx";
import ProtectedRoute from "./ProtectedRoute";
import "./App.css";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <Router>
      <Navbar />

      <div className="container" style={{ flexGrow: 1 }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/help&support" element={<Help/>} />    
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/assignment" element={<Assignments />} />
            <Route path="/grades" element={<Grades />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />

          </Route>

        </Routes>
      </div>

      <Footer />
    </Router>
  );
};

export default App;
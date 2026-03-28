/*

 import { Link } from "react-router-dom";
import {useState,useEffect} from "react";

const Navbar = ({}) => {
  const [navSearch,setNavSearch]= useState("");
   
  const handleSearchSubmit =(e) =>{
    e.preventDefault();
    console.log("Searching for:", navSearch);
  };
  return (
    <div className="navbar">
     <img className="gimm" src="src\assets\—Pngtree—transparent insect wings png material_4701283.png"></img>
     
      <div className="navbrand"><b><h2 >CICADA</h2></b></div>
      <form className="nav-search" onSubmit={handleSearchSubmit}>
    <input type="text"
    placeholder="Search..."
    value={navSearch}
    onChange={(e)=> setNavSearch(e.target.value)} 
    className="nav-searchinput"/>
      </form>

     <b> <div className="ddd" style={{display:'flex',gap:"10px",height:"30px"}}>
        <Link to="/" className="dam">Home</Link>
        <Link to="/courses" className="damm">Courses</Link>
        <Link to="/login" className="dammm">Login</Link>
        <Link to="/register" className="dammmm">Register</Link>
        <Link to="/cart" className="damm">Cart🛒</Link>
      </div></b>
     
        


      
    </div>
  );
};

export default Navbar;*/
/*import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Navbar = ({ isAuthenticated, setIsAuthenticated }) => {
  const [navSearch, setNavSearch] = useState("");
  const navigate = useNavigate();
   
  const handleLogout = () => {
    setIsAuthenticated(false);
    navigate("/login");
  };

  return (
    <div className="navbar">
      <img className="gimm" src="src/assets/—Pngtree—transparent insect wings png material_4701283.png" alt="logo" />
      <div className="navbrand"><b><h2>CICADA</h2></b></div>
      
      <div className="navlinks">
        {isAuthenticated && (
          <>
            <Link to="/">Dashboard</Link>
            <Link to="/Courses">Courses</Link>
            <Link to="/Assignments">Assignments</Link>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </>
        )}
        {!isAuthenticated && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </div>
  ); 
};

export default Navbar;*/
/*import { Link } from "react-router-dom";
import {useState,useEffect} from "react";

const Navbar = ({isAuthenticated, setIsAuthenticated}) => {
  const [navSearch, setNavSearch] = useState("");
  const navigate = useNavigate();
   
  const handleLogout = () => {
    setIsAuthenticated(false);
    navigate("/login");};
  /*const [navSearch,setNavSearch]= useState("");
   */
 /* const handleSearchSubmit =(e) =>{
    e.preventDefault();
    console.log("Searching for:", navSearch);
  };
  return (
    <div className="navbar">
     <img className="gimm" src="src\assets\—Pngtree—transparent insect wings png material_4701283.png"></img>
     
      <div className="navbrand"><b><h2 >CICADA</h2></b></div>
      <div className="navlinks">
        <div className="ddd" style={{display:'flex',gap:"10px",height:"30px"}}>
         {isAuthenticated && (
          <>
      <form className="nav-search" onSubmit={handleSearchSubmit}>
    <input type="text"
    placeholder="Search..."
    value={navSearch}
    onChange={(e)=> setNavSearch(e.target.value)} 
    className="nav-searchinput"/>
      </form>

     <b> 
        <Link to="/" className="dam">Home</Link>
        <Link to="/courses" className="damm">Courses</Link>
        
        <Link to="/cart" className="damm">Cart🛒</Link>
 <button onClick={handleLogout} className="logout-btn">Logout</button></b>
          </>
        )}
{!isAuthenticated && (
          <>
        <Link to="/login" className="dammm">Login</Link>
        <Link to="/register" className="dammmm">Register</Link>
        </>
      )}
      
     </div>   
        


      </div>
    </div>
  );
};

export default Navbar;*/
/*import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Navbar = ({ isAuthenticated, setIsAuthenticated }) => {
  const [navSearch, setNavSearch] = useState("");
  const navigate = useNavigate();
   
  const handleLogout = () => {
    setIsAuthenticated(false);
    navigate("/login");
  };
  const handleSearchSubmit =(e) =>{
    e.preventDefault();
    console.log("Searching for:", navSearch);
  };

  return (
    <div className="navbar">
      <img className="gimm" src="src/assets/—Pngtree—transparent insect wings png material_4701283.png" alt="logo" />
      <div className="navbrand"><b><h2>CICADA</h2></b></div>
        <form className="nav-search" onSubmit={handleSearchSubmit}>
    <input type="text"
    placeholder="Search..."
    value={navSearch}
    onChange={(e)=> setNavSearch(e.target.value)} 
    className="nav-searchinput"/>
      </form>
      <div className="ddd" style={{display:'flex',gap:"10px",height:"30px"}}>
        {isAuthenticated && (
        /*  <>
            <Link to="/">Dashboard</Link>
            <Link to="/Courses">Courses</Link>
            <Link to="/Assignments">Assignments</Link>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </>*/
          <>*/</>
    {/* /*      <Link to="/" className="dam">Home</Link> */}
        {/* <Link to="/courses" className="damm">Courses</Link> */}
        {/* <Link to="/cart" className="damm">Cart🛒</Link> */}
 {/* <button onClick={handleLogout} className="logout-btn">Logout</button></>/* */}
        {/* )} */}
    
        {/* <Link to="/login" className="dammm">Login</Link> */}
        {/* <Link to="/register" className="dammmm">Register</Link>*/ }
        {/* </> */}
        {/* )} */}
      {/* </div> */}
  
{/* export default Navbar; */}
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [navSearch, setNavSearch] = useState("");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("currentUser"));
    setUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
    alert("Logged out!");
    navigate("/login");
  };

 
  const handleSearchSubmit = (e) => {
    e.preventDefault();

    if (navSearch.trim() !== "") {
      navigate(`/courses?search=${navSearch}`);
    } else {
      navigate("/courses");
    }

    setNavSearch(""); 
  };

  return (
    <div className="navbar">
      
      <img
        className="gimm"
        src="src/assets/—Pngtree—transparent insect wings png material_4701283.png"
        alt="logo"
      />

      <div className="navbrand">
        <b><h2>CICADA</h2></b>
      </div>
<form className="nav-search" onSubmit={handleSearchSubmit}>
  
  <div className="search-box">
    
    
   

    <input
      type="text"
      placeholder="Search courses..."
      value={navSearch}
      onChange={(e) => setNavSearch(e.target.value)}
      className="nav-searchinput"
    />

  </div>

</form>
      <b>
        <div className="ddd" style={{ display: "flex", gap: "10px" }}>
          
          <Link to="/" className="dam">Home</Link>
          <Link to="/courses" className="damm">Courses</Link>

          
          {user ? (
            <>
              <span style={{ color: "white" }}>
                Hi, {user.name}
              </span>

              <button onClick={handleLogout} className="damm">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="dammm">Login</Link>
              <Link to="/register" className="dammmm">Register</Link>
            </>
          )}

          <Link to="/cart" className="damm">Cart🛒</Link>

        </div>
      </b>
    </div>
  );
};

export default Navbar;
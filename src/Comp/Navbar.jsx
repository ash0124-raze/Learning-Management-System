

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

export default Navbar;
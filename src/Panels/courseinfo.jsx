// import React from "react";
/* import { Link, useParams } from "react-router-dom";
import { courses } from "../data.jsx";

const CourseDetail = () => {
  const { id } = useParams();
  const course = courses.find(c => c.id === parseInt(id));

  if (!course) return (<div style={{ padding: "40px", textAlign: "center" }}>
      <h2>Course not found</h2>
      <Link to="/courses" className="use-template-btn">Browse Courses</Link>
    </div>);

  return (
    <div>
      <h1>{course.title}</h1>
      <p><strong>Instructor:</strong> {course.instructor}</p>
      
      <p style={{marginBottom:"20px"}}>{course.description}</p>
      <a 
          href={course.youtubeLink} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="use-template-btn"
        >
          Watch on YouTube
        </a>
      
    </div>
  );
};*/


/*import { useParams, Link } from "react-router-dom";
import { courses } from "../data.jsx";

const CourseDetail = () => {
  const { id } = useParams();
  const course = courses.find(c => c.id === parseInt(id));

  if (!course) return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>Course not found</h2>
      <Link to="/courses" className="use-template-btn">Browse Courses</Link>
    </div>
  );

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto", textAlign: "left" }}>
      <Link to="/courses" style={{ color: "var(--accent)", textDecoration: "none", display: "inline-block", marginBottom: "20px" }}>
        &larr; Back to Courses
      </Link>
      
      
     {course.youtubeId ? (
        <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: '10px', backgroundColor: '#000' }}>
          <iframe 
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
            src={`https://www.youtube.com/embed/${course.youtubeLink}`} 
            title={course.title}
            
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          ></iframe>
        </div>
      ) : (
        <img 
          src={course.image} 
          alt={course.title} 
          style={{ width: "100%", height: "300px", objectFit: "cover", borderRadius: "10px", backgroundColor: "var(--code-bg)" }} 
        />
      )}
      
      <h1 style={{ marginTop: "20px" }}>{course.title}</h1>
      <p style={{ fontSize: "1.2rem", color: "var(--text-h)" }}>
        <strong>Instructor:</strong> {course.instructor}
      </p>
      <p style={{ lineHeight: "1.6" }}>{course.description}</p>
    </div>
  );
};

export default CourseDetail;*/
import { useParams, Link } from "react-router-dom";
import { courses } from "../data.jsx";

const getYouTubeId = (url) => {
  if (!url) return null;

  const regExp = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/;
  const match = url.match(regExp);
  return match ? match[1] : null;
};

const CourseDetail = () => {
  const { id } = useParams();
  const course = courses.find(c => c.id === parseInt(id));

  const addToCart = (course) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const exists = cart.find(item => item.id === course.id);

    if (!exists) {
      cart.push({
        ...course,
        price: course.price || 49 
      });

      localStorage.setItem("cart", JSON.stringify(cart));
      alert("Added to cart 🛒");
    } else {
      alert("Already in cart ⚠️");
    }
  };

  if (!course) return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>Course not found</h2>
      <Link to="/courses" className="use-template-btn">
        Browse Courses
      </Link>
    </div>
  );

  const videoId = getYouTubeId(course.youtubeLink);

  return (
    <div style={{
      padding: "20px",
      maxWidth: "800px",
      margin: "0 auto"
    }}>

      <Link
        to="/courses"
        style={{
          textDecoration: "none",
          display: "inline-block",
          marginBottom: "20px",
          color: "var(--accent)"
        }}
      >
        &larr; Back to Courses
      </Link>

      {videoId ? (
        <div style={{
          position: "relative",
          paddingBottom: "56.25%",
          height: 0,
          overflow: "hidden",
          borderRadius: "10px",
          background: "#000"
        }}>
          <iframe
            src={`https://www.youtube.com/embed/${videoId}`}
            title={course.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%"
            }}
          ></iframe>
        </div>
      ) : (
        <img
          src={course.image}
          alt={course.title}
          style={{
            width: "100%",
            height: "300px",
            objectFit: "cover",
            borderRadius: "10px"
          }}
        />
      )}

      <h1 style={{ marginTop: "20px" }}>{course.title}</h1>

      <p style={{ fontSize: "1.2rem" }}>
        <strong>Instructor:</strong> {course.instructor}
      </p>

      <p style={{ lineHeight: "1.6" }}>
        {course.description}
      </p>

      <button
        onClick={() => addToCart(course)}
        className="use-template-btn"
        style={{
          marginTop: "20px",
          padding: "12px 25px",
          background: "#00c853",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "1rem"
        }}
      >
        Add to Cart 🛒
      </button>

    </div>
  );
};

export default CourseDetail;
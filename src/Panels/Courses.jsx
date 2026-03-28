/*
import { courses } from "../data.jsx";
import CourseCard from "../Comp/Cards.jsx";

const Courses = () => {
  return (
    <div>
      <h1>Courses</h1>
      <div className="grid">
        {courses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
};

export default Courses;*/
import { courses } from "../data.jsx";
import CourseCard from "../Comp/Cards.jsx";
import { useLocation } from "react-router-dom";

const Courses = () => {
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const searchTerm = queryParams.get("search")?.toLowerCase() || "";

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchTerm)
  );

  return (
    <div>
      <h1>Courses</h1>

   
      {searchTerm && (
        <p style={{ color: "gray" }}>
          Showing results for: <b>{searchTerm}</b>
        </p>
      )}

      <div className="grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))
        ) : (
          <h3 style={{ color: "red" }}>
            No courses found <img className="miku3" src="\src\assets\pngwing.com (2).png"></img>
          </h3>
        )}
      </div>
    </div>
  );
};

export default Courses;


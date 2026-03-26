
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

export default Courses;

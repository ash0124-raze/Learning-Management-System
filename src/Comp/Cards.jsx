import { Link } from "react-router-dom";

const CourseCard = ({ course }) => {
  return (
    <div className="card">
      <h3>{course.title}</h3>
      <p><strong>Instructor:</strong> {course.instructor}</p>
      <Link to={`/courses/${course.id}`}>View Details</Link>
    </div>
  );
};

export default CourseCard;
/*import { Link } from "react-router-dom";

const Assignments = () => {
  // Mock data for assignments
  const assignments = [
    { id: 1, course: "Advanced JavaScript", title: "Closure & Hoisting Exercises", status: "Pending", dueDate: "Oct 25" },
    { id: 2, course: "React for Beginners", title: "Build a To-Do App", status: "Completed", dueDate: "Oct 20" },
    { id: 3, course: "UI/UX Design", title: "Wireframe a Landing Page", status: "Graded", dueDate: "Oct 15" }
  ];

  return (
    <div style={{ padding: "40px 20px", color: "lightblue", textAlign: "left", maxWidth: "800px", margin: "0 auto", minHeight: "70vh" }}>
      <h2 style={{ color: "var(--text-h)", marginBottom: "30px", fontSize: "2.5rem" }}>My Assignments</h2>
      
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {assignments.map((assignment) => (
          <div key={assignment.id} className="card" style={{ background: "rgba(51, 78, 234, 0.3)", backdropFilter: "blur(15px)", border: "1px solid var(--border)" }}>
            <h3 style={{ color: "#fff", marginBottom: "10px" }}>{assignment.title}</h3>
            <p style={{ margin: "5px 0", color: "#ddd" }}><strong>Course:</strong> {assignment.course}</p>
            <p style={{ margin: "5px 0", color: "#ddd" }}><strong>Due Date:</strong> {assignment.dueDate}</p>
            <p style={{ margin: "10px 0", fontSize: "1.1rem" }}>
              <strong>Status: </strong> 
              <span style={{ 
                color: assignment.status === "Pending" ? "tomato" : "lightgreen",
                fontWeight: "bold"
              }}>
                {assignment.status}
              </span>
            </p>
            {assignment.status === "Pending" && (
              <button className="use-template-btn" style={{ marginTop: "15px", width: "150px" }}>
                Submit Work
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Assignments;*/
import { useState } from "react";
import { Link } from "react-router-dom";

const Assignments = () => {
  
  const [assignments, setAssignments] = useState([
    { id: 1, title: "Introduction to React", dueDate: "2023-11-15", status: "Pending", submittedFile: null },
    { id: 2, title: "Advanced CSS Techniques", dueDate: "2023-11-20", status: "Submitted", submittedFile: "flexbox_layout.pdf" },
    { id: 3, title: "JavaScript Fundamentals", dueDate: "2023-11-25", status: "Pending", submittedFile: null },
  ]);

  const handleFileUpload = (id, event) => {
    const file = event.target.files[0];
    if (file) {
      setAssignments((prev) =>
        prev.map((asn) =>
          asn.id === id 
            ? { ...asn, status: "Submitted", submittedFile: file.name } 
            : asn
        )
      );
      alert(`File "${file.name}" uploaded successfully for Assignment ${id}!`);
    }
  };

  return (
    <div style={{ padding: "40px 20px", color: "lightblue", textAlign: "left", maxWidth: "900px", margin: "0 auto", minHeight: "70vh" }}>
      <h2 style={{ color: "var(--text-h)", marginBottom: "30px", fontSize: "2.5rem" }}>Assignments</h2>
      
      <div style={{ display: "grid", gap: "20px" }}>
        {assignments.map((assignment) => (
          <div key={assignment.id} style={{ 
            background: "rgba(51, 78, 234, 0.1)", 
            padding: "25px", 
            borderRadius: "12px", 
            border: "1px solid var(--border)",
            backdropFilter: "blur(10px)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}>
            <div>
              <h3 style={{ margin: "0 0 10px 0", color: "#fff" }}>{assignment.title}</h3>
              <p style={{ margin: 0, opacity: 0.8 }}>Due Date: {assignment.dueDate}</p>
              <p style={{ 
                margin: "10px 0 0 0", 
                fontWeight: "bold", 
                color: assignment.status === "Submitted" ? "#4caf50" : "#ff9800" 
              }}>
                Status: {assignment.status}
              </p>
              {assignment.submittedFile && (
                <p style={{ fontSize: "0.85rem", color: "var(--accent)", marginTop: "5px" }}>
                  📄 {assignment.submittedFile}
                </p>
              )}
            </div>

            <div>
              {assignment.status === "Pending" ? (
                <label className="use-template-btn" style={{ cursor: "pointer", display: "inline-block" }}>
                  Upload File
                  <input 
                    type="file" 
                    hidden 
                    onChange={(e) => handleFileUpload(assignment.id, e)} 
                  />
                </label>
              ) : (
                <button className="use-template-btn" style={{ opacity: 0.6, cursor: "not-allowed" }} disabled>
                  Submitted
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "40px", textAlign: "center" }}>
        <Link to="/" style={{ color: "var(--accent)", textDecoration: "none" }}>&larr; Back to Dashboard</Link>
      </div>
    </div>
  );
};

export default Assignments;
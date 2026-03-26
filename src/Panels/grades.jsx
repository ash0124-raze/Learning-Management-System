const Grades = () => {
  const grades = [
    { id: 1, course: "Advanced JavaScript", grade: "A-", score: "92%" },
    { id: 2, course: "React for Beginners", grade: "B+", score: "88%" },
    { id: 3, course: "UI/UX Design", grade: "A", score: "96%" }
  ];

  return (
    <div style={{ padding: "40px 20px", color: "lightblue", textAlign: "left", maxWidth: "800px", margin: "0 auto", minHeight: "70vh" }}>
      <h2 style={{ color: "var(--text-h)", marginBottom: "30px", fontSize: "2.5rem" }}>My Grades</h2>
      
      <div style={{ background: "rgba(51, 78, 234, 0.3)", backdropFilter: "blur(15px)", borderRadius: "10px", border: "1px solid var(--border)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ background: "rgba(0,0,0,0.4)", color: "white" }}>
              <th style={{ padding: "20px" }}>Course Name</th>
              <th style={{ padding: "20px" }}>Score</th>
              <th style={{ padding: "20px" }}>Letter Grade</th>
            </tr>
          </thead>
          <tbody>
            {grades.map((g) => (
              <tr key={g.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                <td style={{ padding: "20px", color: "#fff" }}>{g.course}</td>
                <td style={{ padding: "20px", color: "#ddd" }}>{g.score}</td>
                <td style={{ padding: "20px", fontWeight: "bold", color: "lightgreen", fontSize: "1.2rem" }}>{g.grade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Grades;
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        backgroundColor: "#0f172a",
        minHeight: "100vh",
        color: "white",
        padding: "60px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "50px",
        }}
      >
        
        <div style={{ flex: "1", minWidth: "300px" }}>
          <h1
            style={{
              fontSize: "60px",
              lineHeight: "1.2",
              marginBottom: "20px",
            }}
          >
            Check Your Resume <br />
            With AI ATS Analyzer
          </h1>

          <p
            style={{
              fontSize: "18px",
              color: "#cbd5e1",
              lineHeight: "1.8",
              maxWidth: "550px",
            }}
          >
            Upload your resume and get ATS score, missing keywords,
            skill matching, and improvement suggestions instantly.
          </p>

          <button
            onClick={() => navigate("/login")}
            style={{
              marginTop: "30px",
              padding: "15px 30px",
              backgroundColor: "#3b82f6",
              border: "none",
              borderRadius: "10px",
              color: "white",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            Start Analyzing
          </button>
        </div>

        
        <div
          style={{
            flex: "1",
            minWidth: "300px",
            backgroundColor: "#1e293b",
            padding: "30px",
            borderRadius: "16px",
          }}
        >
          
          <div
            style={{
              backgroundColor: "#0f172a",
              padding: "20px",
              borderRadius: "12px",
              marginBottom: "20px",
            }}
          >
            <h2>ATS Score</h2>

            <div
              style={{
                width: "100%",
                height: "12px",
                backgroundColor: "#334155",
                borderRadius: "20px",
                marginTop: "15px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: "82%",
                  height: "100%",
                  backgroundColor: "#3b82f6",
                }}
              ></div>
            </div>

            <p style={{ marginTop: "10px", color: "#cbd5e1" }}>
              Resume Match: 82%
            </p>
          </div>

          
          <div
            style={{
              backgroundColor: "#0f172a",
              padding: "20px",
              borderRadius: "12px",
              marginBottom: "20px",
            }}
          >
            <h2>Matching Skills</h2>

            <div
              style={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap",
                marginTop: "15px",
              }}
            >
              {["React", "JavaScript", "HTML", "CSS"].map((skill) => (
                <span
                  key={skill}
                  style={{
                    backgroundColor: "#3b82f6",
                    padding: "8px 16px",
                    borderRadius: "20px",
                    fontSize: "14px",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          
          <div
            style={{
              backgroundColor: "#0f172a",
              padding: "20px",
              borderRadius: "12px",
            }}
          >
            <h2>Suggestions</h2>

            <ul
              style={{
                marginTop: "15px",
                lineHeight: "2",
                color: "#cbd5e1",
              }}
            >
              <li>Add more React projects</li>
              <li>Include ATS keywords</li>
              <li>Improve resume formatting</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
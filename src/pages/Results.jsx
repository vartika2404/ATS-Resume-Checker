import { useLocation, useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";

function Results() {
  const location = useLocation();
  const navigate = useNavigate();

  const feedback = location.state?.feedback || "";

  return (
    <div
      style={{
        backgroundColor: "#0f172a",
        minHeight: "100vh",
        color: "white",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "auto",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          <h1
            style={{
              fontSize: "42px",
              marginBottom: "10px",
            }}
          >
            ATS Analysis Result 
          </h1>

          <p
            style={{
              color: "#94a3b8",
              fontSize: "16px",
            }}
          >
            AI generated resume feedback
          </p>
        </div>

        <div
          style={{
            backgroundColor: "#1e293b",
            padding: "35px",
            borderRadius: "16px",
            lineHeight: "1.9",
          }}
        >
          <div
            style={{
              color: "#e2e8f0",
              fontSize: "16px",
            }}
          >
            <ReactMarkdown>{feedback}</ReactMarkdown>
          </div>
        </div>

        <div
          style={{
            textAlign: "center",
            marginTop: "30px",
          }}
        >
          <button
            onClick={() => navigate("/analyzer")}
            style={{
              padding: "14px 28px",
              backgroundColor: "#3b82f6",
              border: "none",
              borderRadius: "10px",
              color: "white",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            Analyze Another Resume
          </button>
        </div>
      </div>
    </div>
  );
}

export default Results;
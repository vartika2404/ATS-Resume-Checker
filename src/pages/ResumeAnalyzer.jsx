import { useState } from "react";
import { useNavigate } from "react-router-dom";
import withAuth from "../hoc/withAuth";

function ResumeAnalyzer() {
  const [jobDescription, setJobDescription] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleDrop = (e) => {
    e.preventDefault();

    const uploadedFile = e.dataTransfer.files[0];

    if (uploadedFile) {
      setFile(uploadedFile);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleAnalyze = async () => {
    try {
      if (!file || !jobDescription) {
        alert("Please upload resume and enter job description");
        return;
      }

      setLoading(true);

      const user = JSON.parse(localStorage.getItem("user"));

      const formData = new FormData();
      formData.append("resume", file);
      formData.append("jobDescription", jobDescription);
      formData.append("userId", user?._id || "guest");

      const response = await fetch("http://localhost:5000/analyze", {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      const data = await response.json();

      setLoading(false);

      navigate("/results", {
        state: {
          feedback: data?.feedback || "No feedback received",
        },
      });
    } catch (error) {
      console.log(error);

      setLoading(false);

      navigate("/results", {
        state: {
          feedback: "Something went wrong while analyzing resume",
        },
      });
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#0f172a",
        minHeight: "100vh",
        color: "white",
        padding: "50px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "42px",
          marginBottom: "30px",
        }}
      >
        Resume Analyzer
      </h1>

      <div
        style={{
          maxWidth: "750px",
          margin: "auto",
          backgroundColor: "#1e293b",
          padding: "35px",
          borderRadius: "12px",
        }}
      >
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          style={{
            border: "2px dashed #3b82f6",
            borderRadius: "12px",
            padding: "35px",
            textAlign: "center",
            marginBottom: "25px",
            backgroundColor: "#111827",
          }}
        >
          <h3>Upload Resume</h3>

          <p style={{ color: "#94a3b8" }}>
            Drag & Drop your PDF/DOCX here
          </p>

          <p>or</p>

          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setFile(e.target.files[0])}
            style={{ color: "white" }}
          />

          {file && (
            <p
              style={{
                marginTop: "15px",
                color: "#60a5fa",
                fontWeight: "bold",
              }}
            >
              {file.name}
            </p>
          )}
        </div>

        <textarea
          placeholder="Paste Job Description Here..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          style={{
            width: "100%",
            height: "180px",
            padding: "15px",
            borderRadius: "10px",
            border: "none",
            resize: "none",
            marginBottom: "20px",
            fontSize: "15px",
            boxSizing: "border-box",
          }}
        />

        <button
          onClick={handleAnalyze}
          disabled={loading}
          style={{
            width: "100%",
            padding: "15px",
            backgroundColor: loading ? "#64748b" : "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontSize: "17px",
            cursor: "pointer",
          }}
        >
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>
      </div>
    </div>
  );
}

export default withAuth(ResumeAnalyzer);
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px 30px",
        backgroundColor: "#1e293b",
        color: "white",
      }}
    >
      <h2>ATS Checker</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <NavLink
          to="/"
          style={({ isActive }) => ({
            color: isActive ? "#3b82f6" : "white",
            textDecoration: "none",
            fontWeight: isActive ? "bold" : "normal",
          })}
        >
          Home
        </NavLink>

        <NavLink
          to="/analyzer"
          style={({ isActive }) => ({
            color: isActive ? "#3b82f6" : "white",
            textDecoration: "none",
            fontWeight: isActive ? "bold" : "normal",
          })}
        >
          Analyzer
        </NavLink>

        <NavLink
          to="/login"
          style={({ isActive }) => ({
            color: isActive ? "#3b82f6" : "white",
            textDecoration: "none",
          })}
        >
          Login
        </NavLink>

        <NavLink
          to="/signup"
          style={({ isActive }) => ({
            color: isActive ? "#3b82f6" : "white",
            textDecoration: "none",
          })}
        >
          Signup
        </NavLink>
      </div>
    </div>
  );
}

export default Navbar;
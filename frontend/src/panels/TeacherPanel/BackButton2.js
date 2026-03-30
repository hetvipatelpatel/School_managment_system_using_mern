import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

function BackButton2() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    if (location.pathname === "/teacher/dashboard") {
      // If we are already on dashboard → go to home
      navigate("/");
    } else {
      // Any other page → go to dashboard
      navigate("/teacher/dashboard");
    }
  };

  // Hide back button on Home (optional)
  if (location.pathname === "/") {
    return null;
  }

  return (
    <button 
      onClick={handleBack} 
       style={{
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        border: "none",
        background: "#007bff",
        color: "#fff",
        fontSize: "20px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: "12px",
      }}
    >
      ⬅ 
    </button>
  );
}

export default BackButton2;

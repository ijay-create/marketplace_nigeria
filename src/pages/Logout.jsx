import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // 🔐 Clear auth data
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Optional: clear session storage
    sessionStorage.clear();

    // Redirect after logout
    setTimeout(() => {
      navigate("/login"); // or "/" if you prefer
    }, 1000);
  }, [navigate]);

  return (
    <div className="logout-page">
      <h2>Logging you out...</h2>
      <p>Please wait</p>
    </div>
  );
};

export default Logout;

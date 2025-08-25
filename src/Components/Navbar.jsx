import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../reusable";
import swal from "sweetalert";

const Navbar = ({ collapsed }) => {
  const [hospitalId, setHospitalId] = useState(null);
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const hospitalCookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith("hospitalId="))
      ?.split("=")[1];

    setHospitalId(hospitalCookie);
  }, []);

  useEffect(() => {
    if (hospitalId) fetchHospital();
  }, [hospitalId]);

  const fetchHospital = async () => {
    try {
      const res = await apiRequest("POST", "admin/gethospitals", { hospitalId }, false);
      setData(res.data?.hospitals || []);
    } catch (err) {
      console.error("Fetch error:", err.message);
    }
  };

  const handleLogout = () => {
    swal({
      title: "Are you sure?",
      text: "You will be logged out of this session.",
      icon: "warning",
      buttons: ["Cancel", "Logout"],
      dangerMode: true,
    }).then((willLogout) => {
      if (willLogout) {
        // Clear the cookie
        document.cookie = "hospitalId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        navigate("/login");
      }
    });
  };

  return (
    <nav className={`navbar ${collapsed ? "collapsed" : ""}`}>
      <div style={{ flexGrow: 1 }}>{data?.[0]?.ownerName || "Medicare"}</div>
      <button
        onClick={handleLogout}
        style={{
          padding: "8px 16px",
          background: "#ef4444",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Sign Out
      </button>
    </nav>
  );
};

export default Navbar;

import React, { use } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate, NavLink } from "react-router";

const PriverRoute = ({ children }) => {
  const { user, loading } = use(AuthContext);

  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center">
        {" "}
        <span className="loading loading-ball loading-xl"></span>
      </div>
    );
  }
  if (user) {
    return children;
  }
  return <Navigate to="/login"></Navigate>;
};

export default PriverRoute;

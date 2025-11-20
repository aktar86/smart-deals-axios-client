import React, { use } from "react";

import { NavLink, useNavigate } from "react-router";
import Google from "../assets/google.png";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

const Login = () => {
  const { signInUser } = use(AuthContext);
  const navigate = useNavigate();
  const handleSignInUser = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    signInUser(email, password)
      .then((result) => {
        console.log(result.user);
        toast.success("Account Login Successfully");
        e.target.reset();
        navigate("/");
      })
      .catch((error) => {
        console.log(error.message);
      });
  };
  return (
    <div className="flex flex-col justify-center items-center min-h-screen py-5">
      {/* card section */}
      <div className="w-md border-2 border-[#9F62F2] shadow-xl rounded-lg p-5 py-10">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-center bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent  mb-2">
            Login Your Account
          </h1>
          <p className="text-center">
            Don't have account? please{" "}
            <NavLink to="/register" className="text-blue-500">
              Register Now
            </NavLink>
          </p>
        </div>
        <form onSubmit={handleSignInUser}>
          {/* Email  */}
          <div className="p-2 space-y-2">
            <label className="block bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
              {" "}
              Email
            </label>
            <input
              className="border-2 rounded-sm p-2 w-full outline-0 border-[#632EE3] "
              type="email"
              name="email"
              placeholder="Email"
            />
          </div>

          {/* pasword  */}
          <div className="p-2 space-y-2">
            <label className="block bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
              {" "}
              Password
            </label>
            <input
              className="border-2 rounded-sm p-2 w-full outline-0 border-[#632EE3] "
              type="password"
              name="password"
              placeholder="Password"
            />
            <p>Forgot Password?</p>
          </div>
          {/* submit button */}
          <div className="p-2 space-y-2">
            <input
              className=" text-white rounded-sm p-2 w-full bg-linear-to-r from-[#632EE3] to-[#9F62F2]"
              type="submit"
              value="Login"
            />
          </div>

          {/* or */}
          <div className="flex justify-center items-center gap-3 px-2 ">
            <hr className="flex-1 text-gray-300" />
            <h1 className="text-gray-600">OR</h1>
            <hr className="flex-1 text-gray-300" />
          </div>

          {/* Google SignIn */}

          <div className="flex justify-center items-center gap-3 px-2 border-2 border-[#632EE3] mx-2 py-2 rounded-sm">
            <img className="w-6" src={Google} alt="" />
            <button>Sign In With Google</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;

// className = " text-[#632EE3] rounded-sm p-2 w-full border-2 border-[#632EE3]";

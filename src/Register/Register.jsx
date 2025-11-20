import React, { use } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import Google from "../assets/google.png";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";
import { updateProfile } from "firebase/auth";

const Register = () => {
  const { signInWithGoogle, createUser } = use(AuthContext);
  const navigate = useNavigate();

  //google sign in handler
  const handleGoogleSignIn = () => {
    signInWithGoogle()
      .then((result) => {
        console.log(result.user);

        const newUser = {
          name: result.user.displayName,
          email: result.user.email,
          image: result.user.photoURL,
        };

        //create user in the database
        fetch("http://localhost:4000/users", {
          method: "post",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(newUser),
        })
          .then((res) => res.json())
          .then((data) => {
            console.log("data after user save", data);
          });
        navigate("/");
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  //sign in with email and pass

  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photourl.value || "https://i.pravatar.cc/300";
    const email = e.target.email.value;
    const password = e.target.password.value;
    const terms = e.target.terms.checked;
    // console.log(name, photo, email, terms);
    const passwordPattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%&^*(),.?:"{}|<>]).{6,}$/;

    if (!passwordPattern.test(password)) {
      return toast.error("password is not valid");
    }

    if (!terms) {
      return toast.error("Please accept our terms and conditions");
    }

    createUser(email, password)
      .then((result) => {
        console.log(result.user);
        const user = result.user;
        //update Profile
        const profile = {
          displayName: name,
          photoURL: photo,
        };
        updateProfile(user, profile)
          .then(() => {
            toast.success("Account Create Successfully");
            e.target.reset();
            navigate("/");
          })
          .catch((error) => console.log(error.message));
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen py-5">
      <div className="w-md border-2 border-[#9F62F2] shadow-xl rounded-lg p-5 py-10">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-center bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent ">
            Register Your Account
          </h1>
          <p className="text-center">
            Already have an account? please{" "}
            <NavLink to="/login" className="text-blue-500">
              Login Now
            </NavLink>
          </p>
        </div>
        <form onSubmit={handleRegister}>
          {/* name  */}
          <div className="p-2 space-y-2">
            <label className="block bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
              {" "}
              Name
            </label>
            <input
              className="border-2 rounded-sm p-2 w-full outline-0 border-[#632EE3] "
              type="text"
              name="name"
              placeholder="Your Name"
            />
          </div>

          {/* Photo URL  */}
          <div className="p-2 space-y-2">
            <label className="block bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
              {" "}
              Photo URL
            </label>
            <input
              className="border-2 rounded-sm p-2 w-full outline-0 border-[#632EE3] "
              type="text"
              name="photourl"
              placeholder="Photo URL"
            />

            <p className="text-sm text-gray-500">
              eg: https://i.pravatar.cc/300
            </p>
          </div>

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
          </div>

          {/* Checkbox */}
          <div className="px-2">
            <label className="label">
              <input
                type="checkbox"
                name="terms"
                className="checkbox  rounded-full"
              />
              Accept our terms and conditions
            </label>
          </div>
          {/* submit button */}
          <div className="p-2 space-y-2">
            <input
              className=" text-white rounded-sm p-2 w-full bg-linear-to-r from-[#632EE3] to-[#9F62F2]"
              type="submit"
              value="Register"
            />
          </div>

          {/* or */}
          <div className="flex justify-center items-center gap-3 px-2 my-5">
            <hr className="flex-1 text-gray-300" />
            <h1 className="text-gray-600">OR</h1>
            <hr className="flex-1 text-gray-300" />
          </div>
        </form>
        {/* Google SignIn */}

        <div
          onClick={handleGoogleSignIn}
          className="flex justify-center items-center gap-3 px-2 border-2 border-[#632EE3] hover:bg-[#632EE3] hover:text-white mx-2 py-2 rounded-sm cursor-pointer"
        >
          <img className="w-6 cursor-pointer" src={Google} alt="" />
          <button className="cursor-pointer">Sign In With Google</button>
        </div>
      </div>
    </div>
  );
};

export default Register;

// class="w-30 rounded-sm text-center py-2 text-white bg-linear-to-r from-[#632EE3] to-[#9F62F2]"


import { IoEye } from "react-icons/io5";
import { Link } from "react-router";
import { FaEyeSlash } from "react-icons/fa6";
import { useRef, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";




const Login = () => {
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

console.log("API URL:", import.meta.env.VITE_USER_BASE_URL);


  const AlertRef = useRef(null);

  // const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  // const passwordRegex = /^(?=.*[@_-]).{1,15}$/;

  const passHandler = () => {
    setShowPassword((prev) => !prev);
  };

  const showAlert = (message) => {
    AlertRef.current.innerText = message;
    AlertRef.current.style.display = "block";
  };

  const hideAlert = () => {
    AlertRef.current.innerText = "";
    AlertRef.current.style.display = "none";
  };


 
const sendData = async () => {
  try {
    const datasend = await axios.post(
      `${import.meta.env.VITE_USER_BASE_URL}/user-login`,
      {
        email: username,
        password,
      },
      {
        withCredentials: true,
      }
    );

   navigate("/mainpage")

  } catch (error) {
    console.log(error.response?.data);
  }
};



  const submitHandler = (e) => {
    e.preventDefault();
sendData();
    

    hideAlert();



    // Send login credentials to your backend API here.
    // Do not log passwords in production.
  };

  return (
    <>
      {/* Navbar */}
      <div className="w-full h-20 bg-[var(--navbar-color)] flex justify-between sticky top-0">
        <img src="/Logo.png" alt="Logo" />

        <Link
          to="/"
          className="bg-amber-500 text-amber-50 w-35 text-2xl font-semibold hover:bg-amber-300 p-6 cursor-pointer"
        >
          Home
        </Link>
      </div>

      {/* Login Form */}
      <div className="flex justify-center items-center w-full min-h-lvh py-10 fixed">
        <div className="bg-[var(--navbar-color)] min-h-100 w-full max-w-2xl mx-4 rounded-lg">
          <form onSubmit={submitHandler}>
            <div className="w-full flex flex-col items-center text-amber-50">
              <h1 className="text-4xl font-semibold mt-5">
                Log In
              </h1>
              <h2>Welcome Back!</h2>
            </div>

            <div className="flex flex-col items-center mt-15 gap-10">
              {/* Email */}
              <input
                type="text"
                placeholder="Enter Email Id"
                className="bg-amber-50 w-[60%] h-10 pl-5 border-none outline-none rounded-[10px]"
                value={username}
                onChange={(e) => setUserName(e.target.value)}
              />

              {/* Password */}
              <div className="relative w-[60%]">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter Password"
                  className="bg-amber-50 w-full h-10 pl-5 pr-12 border-none outline-none rounded-[10px]"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  maxLength={15}
                />

                <button
                  type="button"
                  onClick={passHandler}
                  className="absolute right-3 top-2 text-2xl cursor-pointer"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? <IoEye /> : <FaEyeSlash />}
                </button>
              </div>

              {/* Error Message */}
              <span
                ref={AlertRef}
                className="hidden w-[60%] -mt-8 text-red-600 text-sm"
                role="alert"
              ></span>

              {/* Submit */}
              <button
                type="submit"
                className="bg-amber-500 w-[60%] -mt-8 h-10 rounded-2xl text-2xl font-semibold text-amber-50 cursor-pointer hover:bg-amber-400"
              >
                Log In
              </button>

              {/* Sign Up Link */}
              <h2 className="-mt-8 text-amber-50">
                Don't Have an Account?{" "}
                <Link
                  to="/signIn"
                  className="text-blue-300 font-semibold"
                >
                  Create Account
                </Link>
              </h2>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;

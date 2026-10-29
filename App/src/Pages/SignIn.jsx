import { IoEye } from "react-icons/io5";
import { Link } from "react-router";
import { FaEyeSlash } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { useRef, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";



const SignIn = () => {
  const [fullname, setFullName] = useState("");
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const AlertRef = useRef(null);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[@_-]).{1,15}$/;

  const navigate = useNavigate();

  const passHandler = () => {
    setShowPassword((prev) => !prev);
  };

  const showAlert = (message) => {
    if (AlertRef.current) {
      AlertRef.current.innerText = message;
      AlertRef.current.style.display = "block";
    }
  };

  const hideAlert = () => {
    if (AlertRef.current) {
      AlertRef.current.innerText = "";
      AlertRef.current.style.display = "none";
    }
  };

  const vall = () => {
    if (!fullname.trim() || !username.trim() || !password) {
      showAlert("All fields required.");
      return false;
    }

    return true;
  };

  const regexcheck = () => {
    if(fullname.length > 20){
       showAlert("Name should not be more then 20 characters");
      return false;
    }
    if (!emailRegex.test(username.trim())) {
      showAlert("Email should be like: example@gmail.com");
      return false;
    }

    if (!passwordRegex.test(password)) {
      showAlert(
        "Password must contain at least one @, _, or - and have a maximum of 15 characters."
      );
      return false;
    }

    hideAlert();
    return true;
  };

  const sendData = async (userData) => {
    try {
      setLoading(true);

      const response = await axios.post(
        `${import.meta.env.VITE_USER_BASE_URL}/saveuserdata`,
        userData,
        {
          withCredentials: true,
        }
      );

      hideAlert();
      alert(response.data);

      setFullName("");
      setUserName("");
      setPassword("");
      setShowPassword(false);

      navigate("/logIn")


    } catch (error) {
      console.error(
        "Error sending data:",
        error.response?.data || error.message
      );

      showAlert(
        error.response?.data?.message ||
          "Unable to create account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const submitHandler = (e) => {
    e.preventDefault();

    if (!vall()) return;
    if (!regexcheck()) return;

    const userData = {
      username: fullname.trim(),
      email: username.trim(),
      password: password,
    };

    sendData(userData);
  };

  return (
    <>
      <div className="w-full h-20 bg-[var(--navbar-color)] flex justify-between sticky top-0">
        <img src="/Logo.png" alt="Logo" />

        <Link
          to="/"
          className="bg-amber-500 text-amber-50 w-35 text-2xl font-semibold hover:bg-amber-300 p-6 cursor-pointer"
        >
          Home
        </Link>
      </div>

      <div className="flex justify-center items-center w-full min-h-lvh py-10">
        <div className="bg-[var(--navbar-color)] min-h-150 w-full max-w-2xl mx-4 rounded-lg">
          <form onSubmit={submitHandler}>
            <div className="w-full flex flex-col items-center text-amber-50">
              <h1 className="text-4xl font-semibold mt-5">
                Sign Up
              </h1>
              <h2>Create Account</h2>
            </div>

            <div className="flex flex-col items-center mt-15 gap-10">
              <input
                type="text"
                placeholder="Enter Full Name"
                className="bg-amber-50 w-[60%] h-10 pl-5 border-none outline-none rounded-[10px]"
                value={fullname}
                onChange={(e) => setFullName(e.target.value)}
                maxLength={20}
              />

              <input
                type="email"
                placeholder="Enter Email Id"
                className="bg-amber-50 w-[60%] h-10 pl-5 border-none outline-none rounded-[10px]"
                value={username}
                onChange={(e) => setUserName(e.target.value)}
              />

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

              <span
                ref={AlertRef}
                className="hidden w-[60%] -mt-8 text-red-700 text-sm"
                role="alert"
              ></span>

              <button
                type="submit"
                disabled={loading}
                className="bg-amber-500 w-[60%] -mt-8 h-10 rounded-2xl text-2xl font-semibold text-amber-50 cursor-pointer hover:bg-amber-400 disabled:opacity-50"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>

              <h2 className="-mt-8 text-amber-50">
                Already Have Account?{" "}
                <Link
                  to="/logIn"
                  className="text-blue-300 font-semibold"
                >
                  Login
                </Link>
              </h2>

              <button
                type="button"
                className="w-[60%] bg-amber-50 rounded-2xl cursor-pointer -mt-8"
              >
                <span className="flex items-center justify-center gap-2 p-3">
                  <FcGoogle className="text-4xl" />
                  <span>Sign up with Google</span>
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default SignIn;
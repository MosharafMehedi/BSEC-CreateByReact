import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserTie } from "react-icons/fa";
import { PiLockKeyFill } from "react-icons/pi";
import { users } from "../data/usersData";

const Login = () => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("Nothi");
  const [mobileOrEmail, setMobileOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const mobileRegex = /^\d{10}$/;

  const validate = () => {
    const newErrors = {};

    if (!mobileOrEmail.trim()) {
      newErrors.mobileOrEmail = "Mobile or Email is required.";
    } else {
      if (mobileOrEmail.includes("@")) {
        if (!emailRegex.test(mobileOrEmail)) {
          newErrors.mobileOrEmail = "Please enter a valid email address.";
        }
      } else {
        if (!mobileRegex.test(mobileOrEmail)) {
          newErrors.mobileOrEmail =
            "Please enter a valid 10-digit mobile number.";
        }
      }
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const user = users.find(
      (u) =>
        (u.mobile === mobileOrEmail ||
          u.email.toLowerCase() === mobileOrEmail.toLowerCase()) &&
        u.password === password
    );

    if (user) {
      const { password, ...userData } = user;
      localStorage.setItem("loggedInUser", JSON.stringify(userData));
      navigate("/dashboard");
    } else {
      alert("Invalid Mobile/Email or Password");
    }
  };

  return (
    <div className="min-h-screen bg-[#D9DDFF] flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-[#C5C5C5] rounded-lg shadow-md overflow-hidden">
        <div className="p-6 sm:p-8">
          <div className="w-full max-w-xs mx-auto mb-8">
            <img 
              src="Banner.webp" 
              alt="Banner" 
              className="w-full h-auto"
            />
          </div>
          
          <div className="space-y-6">
            <h1 className="text-2xl font-semibold text-[#001BFE] text-center">
              Login
            </h1>

            <div className="flex">
              <button
                type="button"
                onClick={() => setActiveTab("Nothi")}
                className={`font-bold flex-1 h-12 rounded-tl-lg rounded-bl-lg ${
                  activeTab === "Nothi"
                    ? "bg-[#8B98FF] text-white"
                    : "bg-white text-black"
                }`}
              >
                Nothi
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("General")}
                className={`font-bold flex-1 h-12 rounded-tr-lg rounded-br-lg ${
                  activeTab === "General"
                    ? "bg-[#8B98FF] text-white"
                    : "bg-white text-black"
                }`}
              >
                General
              </button>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block mb-2 font-bold">Mobile/ Email</label>
                <div className="relative flex">
                  <div className="flex items-center justify-center bg-blue-700 text-white w-12 h-12 rounded-l-md">
                    <FaUserTie className="h-5 w-5" />
                  </div>
                  <input
                    type="text"
                    placeholder="Mobile/Email"
                    value={mobileOrEmail}
                    onChange={(e) => setMobileOrEmail(e.target.value)}
                    className={`bg-white flex-1 h-12 pl-3 border rounded-r-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.mobileOrEmail
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300"
                    }`}
                  />
                </div>
                {errors.mobileOrEmail && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors.mobileOrEmail}
                  </p>
                )}
              </div>

              <div>
                <label className="block mb-2 font-bold">Password</label>
                <div className="relative flex">
                  <div className="flex items-center justify-center bg-blue-700 text-white w-12 h-12 rounded-l-md">
                    <PiLockKeyFill className="h-5 w-5" />
                  </div>
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`bg-white flex-1 h-12 pl-3 border rounded-r-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.password
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300"
                    }`}
                  />
                </div>
                {errors.password && (
                  <p className="text-red-600 text-sm mt-1">{errors.password}</p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row justify-between text-sm gap-2">
                <button type="button" className="text-blue-700 hover:underline text-left">
                  Forgot Password?
                </button>
                <div className="flex items-center">
                  <span className="mr-1">Don't have an account?</span>
                  <button
                    type="button"
                    className="text-blue-700 hover:underline"
                  >
                    Register
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-12 bg-[#001BFE] font-bold text-white rounded-md hover:bg-blue-800 transition-colors"
              >
                Login
              </button>
            </form>

            <hr className="my-6 border-t border-gray-400" />

            <div className="flex flex-col sm:flex-row justify-between items-center text-sm gap-4">
              <p>Copyrights © 2025 - BSEC</p>
              <div className="flex items-center">
                <span className="mr-2 font-bold">কারিগরী সহায়তায়:</span>
                <img src="mysoft.png" alt="Mysoft Logo" className="h-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
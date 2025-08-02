import axios from "axios";
import { useState } from "react";
import toast, { Toaster } from 'react-hot-toast';
import { Link, useNavigate } from "react-router-dom";
import { AiOutlineMail, AiOutlineLock } from "react-icons/ai";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("All fields are required");
      return;
    }
    try {
      await axios.post("http://localhost:8000/auth/login", {
        email,
        password,
      });
      toast.success("Successfully login.");
      setTimeout(() => {
        navigate("/");
      }, 3000);
    } catch (error) {
        if (error.response) {            
            if (error.response.data.message === 'User does not exist') {
                toast.error("User does not exist.");
            } else {
                toast.error('Invalid credentials');
            }
        } else {
            toast.error('Server error');
        }
    }
  };

  return (
    <div className="w-full h-[85vh] flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="text-[.9rem] w-[16rem] sm:w-[22rem] rounded-sm flex flex-col p-2 sm:p-4 border-slate-300 bg-gray-50 shadow-2xl border"
      >
        <h1 className="mb-[2rem] text-2xl font-semibold">Login</h1>
        <label>Email id</label>
        <div className="flex items-center border h-[2rem] px-2 border-slate-400 rounded-sm mb-2">
          <AiOutlineMail className="mr-2 text-slate-600" />
          <input
            type="text"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 outline-none"
          />
        </div>
        <label>Password</label>
        <div className="flex items-center border h-[2rem] px-2 border-slate-400 rounded-sm">
          <AiOutlineLock className="mr-2 text-slate-600" />
          <input
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="flex-1 outline-none"
          />
        </div>
        <Link
          to={"/verify_email"}
          className="flex justify-end mt-2 text-[.8rem] font-semibold text-blue-500 hover:underline"
        >
          Forget Password
        </Link>
        <button className="border h-[2rem] mt-[1rem] border-slate-400 rounded-sm bg-slate-600 text-white hover:bg-slate-500">
          Login
        </button>
        <p className="text-[.8rem] mt-2">
          I don't have an account?{" "}
          <Link to={"/register"} className="ml-2 text-blue-500 hover:underline">
            Register
          </Link>
        </p>
        <Toaster position="top-center" reverseOrder={false} />
      </form>
    </div>
  );
}

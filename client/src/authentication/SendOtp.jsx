import { Link, useNavigate } from "react-router-dom";
import { AiOutlineMail } from "react-icons/ai";
import { useState } from "react";
import { FaArrowLeft } from "react-icons/fa";

export default function SendOtp() {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();
  const handelSubmit = (e) => {
    e.preventDefault();
    console.log(email);

    setTimeout(() => {
      navigate("/verify_otp");
    }, 3000);
  };

  

  return (
    <div className="w-full h-[85vh] flex items-center justify-center">
      <form
        onSubmit={handelSubmit}
        className="w-[16rem] sm:w-[22rem] rounded-sm flex flex-col p-2 sm:p-4 border-slate-300 bg-gray-50 shadow-2xl border"
      >
        <div className="flex items-center justify-between mb-6">
          <Link to={'/login'}><FaArrowLeft/></Link>
          <h1 className="text-2xl font-semibold">Forget Password</h1>
        </div>
        <label>Email id</label>
        <div className="flex items-center border h-[2rem] px-2 border-slate-400 rounded-sm mb-2">
          <AiOutlineMail className="mr-2 text-slate-600" />
          <input
            type="email"
            onChange={e => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 outline-none"
          />
        </div>
        <button className="border h-[2rem] mt-[1rem] border-slate-400 rounded-sm bg-slate-600 text-white hover:bg-slate-500">
          Send OTP
        </button>
      </form>
    </div>
  );
}

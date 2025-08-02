import { useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

export default function VerifyOtp() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const handleChange = (e, index) => {
    const value = e.target.value;

    // Allow only numeric input
    if (/^[0-9]$/.test(value) || value === "") {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Focus next input automatically
      if (value !== "" && index < otp.length - 1) {
        document.getElementById(`otp-input-${index + 1}`).focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && otp[index] === "") {
      if (index > 0) {
        document.getElementById(`otp-input-${index - 1}`).focus();
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(otp)
    setTimeout(() => {
      navigate('/set_password');
    }, 3000);
  } 

  return (
    <div className="w-full h-[85vh] flex items-center justify-center">
      <form onSubmit={handleSubmit} className="w-[16rem] sm:w-[22rem] rounded-sm flex flex-col p-2 sm:p-4 border-slate-300 bg-gray-50 shadow-2xl border">
        <div className="flex items-center justify-between mb-6">
          <Link to={"/verify_email"}>
            <FaArrowLeft />
          </Link>
          <h1 className="text-2xl font-semibold">Verify Code</h1>
        </div>
        <p className="flex items-center text-justify text-[.7rem] font-semibold">
          Please enter the OTP sent to your email to verify your account.
        </p>
        <label>Enter OTP</label>
        <div className="flex items-center justify-between h-[2rem] border-slate-400 rounded-sm mb-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              id={`otp-input-${index}`}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-[2rem] h-[2rem] text-center border rounded-sm mt-4"
            />
          ))}
        </div>
        <button className="border h-[2rem] mt-[1rem] border-slate-400 rounded-sm bg-slate-600 text-white hover:bg-slate-500">
          Verify
        </button>
      </form>
    </div>
  );
}

import axios from 'axios';
import { useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import toast, { Toaster } from 'react-hot-toast';
import { Link, useNavigate } from "react-router-dom";

export default function VerifyRegister() {
  const navigate = useNavigate();


  const [code, setCode] = useState(''); // Store OTP as a string
  const [error, setError] = useState(null); // State to store error message

  const handleSubmit = async (e) => {
    e.preventDefault();
   
    try {
      const response = await axios.post('http://localhost:8000/auth/verify_email', {code});  
      if (response.status === 200) {
        toast.success('Email verify successfully.')
        const res_data = await response.json();
        console.log("res from server", res_data);
        storeToken(res_data.token);
        setTimeout(() => {
          navigate('/');
        }, 3000);
      } else {
        toast.error('Wrong OTP.')
      }
    } catch (error) {
      toast.error('Request not send to the server.')
    }
  };

  return (
    <div className="w-full h-[85vh] flex items-center justify-center">
      <form onSubmit={handleSubmit} className="w-[16rem] sm:w-[22rem] rounded-sm flex flex-col p-2 sm:p-4 border-slate-300 bg-gray-50 shadow-2xl border">
        <div className="flex items-center justify-between mb-6">
          <Link to={""}>
            <FaArrowLeft />
          </Link>
          <h1 className="text-2xl font-semibold">Verify Code</h1>
        </div>
        <p className="flex items-center text-justify text-[.7rem] font-semibold">
          Please enter the OTP sent to your email to verify your account.
        </p>
        <label>Enter OTP</label>
        <div className="flex items-center justify-between h-[2rem] border-slate-400 rounded-sm mb-2">
          <input 
            type="text" 
            className="border w-full h-[2rem] rounded-sm text-center tracking-widest" 
            maxLength={6} 
            value={code}
            onChange={e => setCode(e.target.value)}
            placeholder="Enter OTP"
          />
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>} {/* Display error message */}

        <button className="border h-[2rem] mt-[1rem] border-slate-400 rounded-sm bg-slate-600 text-white hover:bg-slate-500 cursor-pointer">
          Verify
        </button>
        <Toaster position="top-center" reverseOrder={false} />

      </form>
    </div>
  );
}

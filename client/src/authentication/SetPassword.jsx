import { Link } from "react-router-dom";
import { AiOutlineLock } from "react-icons/ai";
import { FaArrowLeft } from "react-icons/fa";

export default function SetPassword() {
  return (
    <div className="w-full h-[85vh] flex items-center justify-center">
      <div className="text-[.9rem] w-[16rem] sm:w-[22rem] rounded-sm flex flex-col p-2 sm:px-4 border-slate-300 bg-gray-50 shadow-2xl border">
        <div className="flex items-center justify-between mb-6">
          <Link to={"/login"}>
            <FaArrowLeft />
          </Link>
          <h1 className="text-2xl font-semibold">Set Password</h1>
        </div>

        <label>New Password</label>
        <div className="flex items-center border h-[2rem] px-2 border-slate-400 rounded-sm mb-2">
          <AiOutlineLock className="mr-2 text-slate-600" />
          <input
            type="password"
            placeholder="Enter your password"
            className="flex-1 outline-none"
          />
        </div>

        <label>Confirm Password</label>
        <div className="flex items-center border h-[2rem] px-2 border-slate-400 rounded-sm mb-2">
          <AiOutlineLock className="mr-2 text-slate-600" />
          <input
            type="password"
            placeholder="Confirm your password"
            className="flex-1 outline-none"
          />
        </div>

        <button className="border h-[2rem] mt-[1rem] border-slate-400 rounded-sm bg-slate-600 text-white hover:bg-slate-500">
          Set Password
        </button>
      </div>
    </div>
  );
}

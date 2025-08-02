import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import { Link, useNavigate } from "react-router-dom";
import { AiOutlineUser, AiOutlineMail, AiOutlineLock } from "react-icons/ai";
import { useState } from 'react';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [cpassword, setCpassword] = useState('');

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        if(!name || !email || !password || !cpassword){
            toast.error('Every fields are required')
        }
        else{
            if (password === cpassword) {
                // Make the POST request to register the user
                axios.post('http://localhost:8000/auth/register', {
                    name,
                    email,
                    password
                })
                .then(response => {
                    toast.success('OTP sent to your email id.')
                    setTimeout(() => {
                        navigate('/verify_register');
                    }, 3000);
                })
                .catch(error => {
                    toast.error("Email already exist, please try other email for register.");
                });
            } else {
                toast.error('Password does not match');
            }
        }
        
    };

    return (
        <div className="w-full h-[85vh] flex items-center justify-center">
            <form onSubmit={handleSubmit} className="text-[.9rem] w-[16rem] sm:w-[22rem] rounded-sm flex flex-col p-2 sm:px-4 border-slate-300 bg-gray-50 shadow-2xl border">
                <h1 className="mb-[1.5rem] text-2xl font-semibold">Register</h1>
                
                <label>Full name</label>
                <div className="flex items-center border h-[2rem] px-2 border-slate-400 rounded-sm mb-2">
                    <AiOutlineUser className="mr-2 text-slate-600" />
                    <input
                        type="text"
                        placeholder="Enter your full name"
                        className="flex-1 outline-none"
                        onChange={e => setName(e.target.value)}
                        value={name}
                    />
                </div>

                <label>Email id</label>
                <div className="flex items-center border h-[2rem] px-2 border-slate-400 rounded-sm mb-2">
                    <AiOutlineMail className="mr-2 text-slate-600" />
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="flex-1 outline-none"
                        onChange={e => setEmail(e.target.value)}
                        value={email}
                    />
                </div>

                <label>Password</label>
                <div className="flex items-center border h-[2rem] px-2 border-slate-400 rounded-sm mb-2">
                    <AiOutlineLock className="mr-2 text-slate-600" />
                    <input
                        type="password"
                        placeholder="Enter your password"
                        className="flex-1 outline-none"
                        onChange={e => setPassword(e.target.value)}
                        value={password}
                    />
                </div>

                <label>Confirm Password</label>
                <div className="flex items-center border h-[2rem] px-2 border-slate-400 rounded-sm mb-2">
                    <AiOutlineLock className="mr-2 text-slate-600" />
                    <input
                        type="password"
                        placeholder="Confirm your password"
                        className="flex-1 outline-none"
                        onChange={e => setCpassword(e.target.value)}
                        value={cpassword}
                    />
                </div>
                
                <button
                    type="submit"
                    className="border h-[2rem] mt-[1rem] border-slate-400 rounded-sm bg-slate-600 text-white hover:bg-slate-500"
                >
                    Register
                </button>
                
                <p className="text-[.8rem] mt-2">
                    Already have an account? <Link to={'/login'} className="ml-2 text-blue-500 hover:underline">Login</Link>
                </p>
                <Toaster position="top-center" reverseOrder={false} />
            </form>
        </div>
    );
}

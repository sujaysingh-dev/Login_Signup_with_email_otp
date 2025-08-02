import Footer from "./components/Footer";
import Header from "./components/Header";
import {Routes, Route} from "react-router-dom";
import Home from "./pages/Home";
import Login from "./authentication/Login";
import Error from "./components/Error";
import Register from "./authentication/Register";
import SendOtp from "./authentication/SendOtp";
import VerifyOtp from "./authentication/VerifyOtp";
import SetPassword from "./authentication/SetPassword";
import VerifyRegister from "./authentication/VerifyRegister";
import Profile from "./authentication/Profile";

export default function App(){
  return(
    <div className="">
      <Header/>

        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/verify_register" element={<VerifyRegister/>}/>
          <Route path="/verify_email" element={<SendOtp/>}/>
          <Route path="/verify_otp" element={<VerifyOtp/>}/>
          <Route path="/set_password" element={<SetPassword/>}/>
          <Route path="/profile" element={<Profile/>} />
          <Route path="*" element={<Error/>}/>
        </Routes>

      <Footer/>
    </div>
  )
}
import { SendVerificationCode, Welcome_Email } from "../middleware/Email.js";
import User from "../models/userSchema.js";
import bcrypt from 'bcrypt';

const register = async (req, res) => {
    try{
        const {email, name, password} = req.body;
        if(!email || !name || !password){
            return res.status(400).json({success: false, message:'All fields are required'})
        }
        const existUser = await User.findOne({email});
        if(existUser){
            return res.status(400).json({success: false, message: 'User already existed'})
        }
        const hashPassword = await bcrypt.hash(password, 10);
        const verificationCode = Math.floor(100000+Math.random()*900000).toString()
        const user = new User({
            email,
            name,
            password: hashPassword,
            verificationCode
        });
        await user.save();
        SendVerificationCode(user.email, verificationCode)
        return res.status(200).json({success: true, message:'User register successfully'});
    }catch(error){
        console.log(`error from authcontroller file`);
        return res.status(500).json({success: false, message:'Internal server error'})
    }
}


const verify_email = async(req, res) => {
    try{
        const {code} = req.body;
        const user = await User.findOne({verificationCode: code});
        if(!user){
            return res.status(400).json({success: false, message:'Invalid or Expired code'});
        }
        user.isVerified = true,
        user.verificationCode = undefined,
        await user.save();
        await Welcome_Email(user.email, user.name);
        return res.status(200).json({success: true, message:'Email verified successfully'});
    }catch(error){
        console.log(`error from verifyRoutes`)
    }
}

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });        
        if (!user) {
            return res.status(400).json({ success: false, message: 'User does not exist' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: 'Invalid credentials' });
        }
        return res.status(200).json({ success: true, message: 'Login successful' });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: 'Server error' });
    }
};


export {register, verify_email, login}
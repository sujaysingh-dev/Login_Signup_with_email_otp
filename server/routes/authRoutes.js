import express from 'express';
import { login, register, verify_email } from '../controllers/authController.js';

const authRoutes = express.Router();


authRoutes.post('/login', login)
authRoutes.post('/register', register)
authRoutes.post('/verify_email', verify_email)


export default authRoutes;
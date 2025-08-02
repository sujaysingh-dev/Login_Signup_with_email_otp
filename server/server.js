import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
dotenv.config();

import dbConnection from './dbConfig/dbConnection.js';
import authRoutes from './routes/authRoutes.js';

const port = process.env.PORT || 8002;
const app = express();
app.use(express.json());
app.use(cors());

dbConnection();

app.use('/auth', authRoutes);

app.listen(port, () => {
    console.log(`Server is running on port : ${port}`);
})
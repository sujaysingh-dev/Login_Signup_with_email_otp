import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, 
  auth: {
    user: "sujayydv12345@gmail.com",
    pass: "pmrf tqsx qcbw vpvt",
  },
});



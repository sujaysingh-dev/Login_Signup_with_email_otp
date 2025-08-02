import { transporter } from "./Email.config.js";
import { Welcome_Email_Tamplate } from "./EmailTemplate.js";
import { Verification_Email_Template, } from "./EmailTemplate.js";

export const SendVerificationCode = async (email, verificationCode) => {
  try {
    const response = await transporter.sendMail({
      from: '"SUJAY SINGH" <sujayydv12345@gmail.com>', // sender address
      to: email, // recipient address
      subject: "Dear User", // subject line
      text: `Your verification code: ${verificationCode}`, // plain text version
      html: Verification_Email_Template.replace("{verificationCode}", verificationCode), // html version
    });
    
    console.log(`Email sent successfully`, response);
  } catch (error) {
    console.error(`Error sending email:`, error); // Log the actual error to understand the issue
  }
};


export const Welcome_Email = async (email, name) => {
    try {
      const response = await transporter.sendMail({
        from: '"SUJAY SINGH" <sujayydv12345@gmail.com>', // sender address
        to: email, // recipient address
        subject: "Dear User", // subject line
        text: `Hello`, // plain text version
        html: Welcome_Email_Tamplate.replace("{name}", name), // html version
      });
      
      console.log(`Email sent successfully`, response);
    } catch (error) {
      console.error(`Error sending email:`, error); // Log the actual error to understand the issue
    }
  };
  
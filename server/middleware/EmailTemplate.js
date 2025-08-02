export const Verification_Email_Template = `
<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #f4f4f4;
        }
        .email-container {
            max-width: 600px;
            margin: 20px auto;
            background-color: #ffffff;
            border: 1px solid #ddd;
            border-radius: 8px;
            overflow: hidden;
        }
        .email-header {
            background-color: #007bff;
            color: #ffffff;
            padding: 20px;
            text-align: center;
        }
        .email-body {
            padding: 20px;
        }
        .email-footer {
            background-color: #f4f4f4;
            color: #888;
            text-align: center;
            padding: 10px;
            font-size: 12px;
        }
        .button {
            display: inline-block;
            background-color: #007bff;
            color: #ffffff;
            text-decoration: none;
            padding: 10px 20px;
            border-radius: 5px;
            font-weight: bold;
        }
        .verification-code{
            font-size: 2rem;
        }
        .button:hover {
            background-color: #0056b3;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="email-header">
            <h1>Welcome to Our Service!</h1>
        </div>
        <div class="email-body">
            <p>Hi there,</p>
            <p>Thank you for joining us! We're excited to have you on board. Feel free to explore our features and let us know if you need any help.</p>
            <span class="verification-code">{verificationCode}</span>
            <p>Click below to get started:</p>
            <p><a href="#" class="button">Get Started</a></p>
        </div>
        <div class="email-footer">
            <p>&copy; ${
              new Date().getFullYear
            } Company Name. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
`;

export const Welcome_Email_Tamplate = `
<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            margin: 0;
            padding: 0;
            font-family: Arial, sans-serif;
            background-color: #f5f5f5;
        }
        .email-container {
            width: 100%;
            max-width: 600px;
            margin: 20px auto;
            background-color: #ffffff;
            border: 1px solid #ddd;
            border-radius: 10px;
            overflow: hidden;
        }
        .header {
            background-color: #4CAF50;
            color: #ffffff;
            text-align: center;
            padding: 20px;
        }
        .header h1 {
            margin: 0;
            font-size: 28px;
        }
        .body {
            padding: 20px;
            line-height: 1.6;
            color: #333333;
        }
        .body p {
            margin: 15px 0;
        }
        .cta-button {
            display: block;
            width: fit-content;
            margin: 20px auto;
            padding: 10px 20px;
            text-decoration: none;
            background-color: #4CAF50;
            color: #ffffff;
            border-radius: 5px;
            font-weight: bold;
            text-align: center;
        }
        .cta-button:hover {
            background-color: #45a049;
        }
        .footer {
            text-align: center;
            font-size: 14px;
            color: #777777;
            padding: 10px;
            background-color: #f5f5f5;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="header">
            <h1>Welcome to Our Community!</h1>
        </div>
        <div class="body">
            <p>Hi there, {name}</p>
            <p>We're thrilled to welcome you to our community! Thank you for joining us and becoming a part of something special.</p>
            <p>Take a moment to explore the amazing features we've crafted just for you. If you have any questions, feel free to reach out—we're here to help.</p>
            <a href="#" class="cta-button">Get Started</a>
            <p>Looking forward to seeing you around!</p>
        </div>
        <div class="footer">
            <p>&copy; 2025 Your Company Name. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
`;

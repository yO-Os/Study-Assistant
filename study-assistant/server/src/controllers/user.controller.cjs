const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const User= require("../models/user.cjs")
const nodemailer = require('nodemailer');


const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
    try {
        const { userName, password } = req.body;
        console.log(password);
        console.log(userName);
        const user = await User.findOne({ name:userName });
        console.log(user);
        if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }
        if(!(user.verified)){
            return res.status(401).json({ success: false, message: "not verified" });
        }

        
        const token = jwt.sign(
            { id: user._id, userName: user.userName }, 
            process.env.JWT_SECRET, 
            { expiresIn: '24h' }
        );

        res.status(200).json({ 
            success: true, 
            token: token, // Send this to the frontend
            userName: user.userName 
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};
exports.signUp=async (req,res)=>{
    try{
        const {userName,email,password}=req.body
        const verifyToken = crypto.randomBytes(32).toString('hex');
        const salt=await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt);
        await User.create({
            name:userName,
            email:email,
            passwordHash:hashedPassword,
            verifyToken:verifyToken
        })
        sendVerificationEmail(email,verifyToken)
        res.status(200).json({success:true})
    }catch(err){
        re.status(500).json(err)
    }
}
exports.verify = async (req, res) => {
    try {
        
        const { email, token } = req.query; 

        
        const user = await User.findOne({ email: email, verifyToken: token });

        if (!user) {
            return res.status(400).json({ success: false, message: "Invalid or expired token" });
        }

        
        user.verified = true; 
        user.verifyToken = undefined; 
        await user.save();

        res.status(200).send("<h1>Account Verified!</h1><p>You can now close this window and log in.</p>");
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false
});

const sendVerificationEmail = async (userEmail, token) => {
    const url = `http://localhost:5000/api/user/verify?email=${userEmail}&token=${token}`;

    await transporter.sendMail({
        from: '"Study Assistant" <noreply@study.com>',
        to: userEmail,
        subject: "Verify your account",
        html: `<p>Click <a href="${url}">here</a> to verify.</p>`
    });
};
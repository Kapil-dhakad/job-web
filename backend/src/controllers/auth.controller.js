const User = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const registerUser = async (req, res) => {
    try {  
        const { name, email, password } = req.body;

        let userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }
    
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
             name, 
             email, 
             password: hashedPassword 
        });
        res.status(201).json({
            message: 'User registered successfully',
            user: user._id
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const loginUser = async (req, res) => {
   try {
       const { email, password } = req.body;
         const user = await User.findOne({ email });
       if (!user) {
           return res.status(400).json({ message: 'Invalid credentials' });
       }
         const isMatch = await bcrypt.compare(password, user.password);
         if (!isMatch) {
              return res.status(400).json({ message: 'Invalid credentials' });  
        }
         
        const token = jwt.sign(
            {id: user._id},
            process.env.JWT_SECRET,
            {expiresIn: '1h'}
        )
        res.cookie('token', token, {
            httpOnly: true,
            secure: false,
            sameSite: 'Strict',
            maxAge: 24 * 60 * 60 * 1000 
        });
        res.json({ 
            message: 'Login successful',
            token
         });
   }catch (err) {
       res.status(500).json({ message: err.message });
   }

};

 const logoutUser = (req, res) => {
       res.cookie('token','',{
        httpOnly: true,
        expires: new Date(0)
  });
       res.json({ message: 'Logout successful' });
   }

const getMe = (req, res) => {
res.json({
    userId: req.user
})
   }
module.exports = { registerUser, loginUser, logoutUser, getMe };
          
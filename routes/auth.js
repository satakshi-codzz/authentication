const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const auth = require("../middleware/authmiddleware");


const router = express.Router();

router.post("/register", async(req, res)=>{
    try{
        const { firstName, lastName, userName, email, password} = req.body;

        if (!firstName || !lastName || !userName || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        
        const existingUser = await User.findOne({email});
        if(existingUser) return res.status(400).json({message: "User already exist."});

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({firstName, lastName, userName, email, password: hashedPassword});
        await newUser.save();

        res.status(200).json({message: "User registered successfully"});
    } catch(err){
        res.status(500).json({error: err});
    }
    
});


router.post("/login", async(req,res) =>{
    try{
        const {email, password} = req.body;

        const user = await User.findOne({email});
        if(!user) return res.status(401).json({message:"User not found"});

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.status(400).json({message:"Invalid Credetials"});

        const token = jwt.sign(
            { id: user._id}, 
            process.env.JWT_SECRET,
            {expiresIn: "1h"}
        );
        // res.status(200).json({message:"User logged in successfully"});
        res.json({token});

    } catch(err){
        res.status(500).json({error: err});
    }
});

router.get("/profile", auth, async(req,res) =>{
    try{
        const user = await User.findById(req.user).select("-password");
        res.json(user);
    } catch(err){
        res.status(500).json({error: err});
    }
});

module.exports = router;
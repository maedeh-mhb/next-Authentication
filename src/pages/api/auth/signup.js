import { hashPassword } from "../../../../utils/auth";
import connectDB from "../../../../utils/connectDB";
import User from "../../../../models/User";

async function handler(req,res) {
    if (req.method !== "POST") return;
    try {
        await connectDB()
    }
    catch(err){
        res.status(500).json({
            status:"failed",
            message:"Error in connecting to database"
        });
        return;
    }
    const {email,password} = req.body;
    console.log(email,password);
    
    if(!email || !password) {return res.status(402).json({
        status:"failed",
        message:"Invalid data"
    });}
    const registerUser =await User.findOne({email :email});
    console.log(registerUser);
    if(registerUser) {
        return res.status(422).json({
            status:'failed',
            message:"user exists already!"
        })
    };

    const hashedPassword =await hashPassword(password);
    const newUser = User.create({
        email:email,
        password:hashedPassword
    });
    res.status(201).json({
        status:"success",
        message:"user created successfully",
        data:newUser
    })

};

export default handler;
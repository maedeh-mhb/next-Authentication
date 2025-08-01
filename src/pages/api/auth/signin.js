import { hashPassword, verifyPassword } from "../../../../utils/auth";
import connectDB from "../../../../utils/connectDB";
import User from "../../../../models/User";
import { sign } from "jsonwebtoken";
import { serialize } from "cookie";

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
    const secretKy = process.env.SECRET_KEY;
    const expiration = 1*60*60;
  

    if(!email || !password) {return res.status(402).json({
        status:"failed",
        message:"Invalid data"
    });}

    const user =await User.findOne({email :email});
    if(!user) {
        return res.status(422).json({
            status:'failed',
            message:"user not found"
        })
    };

    const isValid = await verifyPassword(password,user.password);
    console.log(isValid);
    if (!isValid) {
        return res.status(422).json({status:"failed",message:"username or password is incorrect"})
    }

    const token = sign({email},secretKy,{expiresIn:expiration});
    if (isValid){
       return res.status(200).setHeader("Set-Cookie",serialize("token",token,{
        httpOnly:true,
        maxAge:expiration,
        path:"/"
    })).json({status:"success",
        message:"succsessfull login",
        data:{email:user.email}
    })
    }
};

export default handler;
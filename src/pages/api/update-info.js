import { verifyPassword, verifyToken } from "../../../utils/auth";
import User from "../../../models/User";
import connectDB from "../../../utils/connectDB";

async function handler(req,res) {
    if (req.method !=="POST") return;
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

    const {name,lastName,password} =  req.body;
    const {token} = req.cookies;
    const secretKey = process.env.SECRET_KEY;

    if(!token) {
        return res.status(401).json({
            status:"failed",
            message:"you are not logged in"
        })
    }
    const result = verifyToken(token,secretKey);
    if(!result) {
          return res.status(401).json({
            status:"failed",
            message:"you are unauthorized"
        })
    };

    const user =await User.findOne({email:result.email});
    if(!user) {
          return res.status(401).json({
            status:"failed",
            message:"user doesnt exists"
        })
    };
    const isValid = await verifyPassword(password,user.password);
    if(!isValid) {
          return res.status(401).json({
            status:"failed",
            message:"password is incorrect"
        })
    };
    user.name =name;
    user.lastName=lastName;
    user.save();

    res.status(200).json({
        status:"success",
        message:"user info updated successfully",
        data:{name,lastName,email:result.email}
    })
};

export default handler;
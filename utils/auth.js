import { hash,compare } from "bcryptjs";
import { verify } from "jsonwebtoken";


async function hashPassword(pass) {
    const hashedPassword = await hash(pass,12);
    return hashedPassword;
 };

async function verifyPassword(password,hashedPassword){
    const isValid = await compare(password,hashedPassword);
    console.log(isValid);
    return isValid
}

function verifyToken (token,secretKey) {
    try{
        const result = verify(token,secretKey);
        return {email:result.email}
    }
    catch(err){
        return false;
    }
}

 export {hashPassword,verifyPassword,verifyToken}


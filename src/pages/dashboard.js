import React, { useState } from 'react';
import { verifyToken } from '../../utils/auth';


const Dashboard = ({result}) => {
   const [name,setName] =useState("");
   const [lastName,setLastName] =useState("");
   const [password,setPassword] =useState("");

   const submitHandler = async ()=>{
    const res= await fetch ("/api/update-info",{
        method:"POST",
        body:JSON.stringify({name,lastName,password}),
        headers:{
            "Content-Type":"application/json"
        }
    });
    const data =await res.json();
    console.log(data)
   }
    return (
        <div>
           <h3> Dashboard</h3>
           <p>Your email is ${result.email}</p>
           <h3>copmlete your profile:</h3>
           <input 
           type='text' 
           placeholder='name'
           value={name} 
           onChange={(e)=>setName(e.target.value)} />
             <input 
           type='text' 
           placeholder='last name'
           value={lastName} 
           onChange={(e)=>setLastName(e.target.value)} />
             <input 
           type='password' 
           placeholder='password'
           value={password} 
           onChange={(e)=>setPassword(e.target.value)} />
           <button onClick={submitHandler}>Submit</button>
        </div>
    );


}

export default Dashboard;

export async function getServerSideProps(context) {
    const {token} = context.req.cookies;
    const secretKey =process.env.SECRET_KEY;
    const result = verifyToken(token,secretKey);
    if(!result) {
        return {
            redirect:{destination:"/signin",permanent:false}
        }
    }

    return {
        props: {result}
    }
        
}


import Link from "next/link";

export default function Home() {

  const signOutHandler =async () =>{
    const res = await fetch("/api/auth/signout");
    const data =await res.json();
    console.log(data);
  }
  return (
    <>
        
        <button><Link href={'/signup'}>Sign up</Link></button>
        <button><Link href={'/signin'}>Sign In</Link></button>
        <button><Link href={'/dashboard'}>Dashboard</Link></button>
        <button onClick={signOutHandler}>Log out</button>
    </>
  );
}

import Link from "next/link";
import React from "react";
import { auth, signIn, signOut } from "../../auth";
import Image from "next/image";

const Navbar = async () => {
  const session = await auth();
  return (
    <header>
      <nav className="flex justify-between items-center p-2 bg-white"> 
        {session && session.user ? (
            <>
             <Link href="/">
          <Image src={session.user.image} width={50} height={100} alt="User Profile" className="rounded"></Image>
        </Link></>):(
            <Link href="/">
          <Image src={`/MJ.jpg`} width={50} height={100} alt="User Profile" className="rounded"></Image>
        </Link>
        )}
       
        <div className="flex items-center gap-4 text-black">
          {session && session.user ? (
            <>
            <span>Create One</span>
            <form 
              action={async () => {
                "use server"
                await signOut({redirectTo:"/"});
              }}
            >
              <button type="submit">Logout</button>
            </form>
              <span>Welcome, {session.user.name}</span>
            </>
          ) : (
            <form
              action={async () => {
                "use server";
                await signIn("github",{redirectTo:"/admin"});
              }}
            >
              <button type="submit">Signin with GitHub</button>
            </form>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

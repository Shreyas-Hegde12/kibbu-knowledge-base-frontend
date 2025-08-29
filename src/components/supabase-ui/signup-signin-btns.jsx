'use client'
import {useRouter} from "next/navigation";
export function SignUpSignInButtons(){
    const router = useRouter();
    return (
        <>
          <button onClick={(e) => {router.push('/auth/sign-up')}} className="bg-accent-foreground text-accent btn btn-ghost px-4 py-2 border rounded-xl cursor-pointer">Start for free</button>
          <button onClick={(e) => {router.push('/auth/login')} }  className="btn btn-primary px-4 py-2 border rounded-xl bg-accent cursor-pointer" >Sign in</button>
        </>
    );
}
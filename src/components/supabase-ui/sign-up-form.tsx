"use client";

import { cn } from "../../lib/utils";
import { createClient } from "../../../utils/supabase/client";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Github } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function SignUpForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

    const handleSocialSignUp = async (provider: "github" | "google") => {
      const supabase = createClient();
      setIsLoading(true);
      setError(null);
  
      try {
        const { error } = await supabase.auth.signInWithOAuth({
          provider,
          options: {
            redirectTo: `${window.location.origin}/auth/oauth?next=/kb`,
          },
        });
        if (error) throw error;
      } catch (error: unknown) {
        setError(error instanceof Error ? error.message : "An error occurred");
        setIsLoading(false);
      }
    };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    // if (password !== repeatPassword) {
    //   setError("Passwords do not match");
    //   setIsLoading(false);
    //   return;
    // }

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/protected`,
        },
      });
      if (error) throw error;
      router.push("/auth/sign-up-success");
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Sign up</CardTitle>
          <CardDescription>Create a new account</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Social login buttons */}
          <div className="mt-6 flex flex-col gap-3">
            {/* GitHub button */}
            <Button
              onClick={() => handleSocialSignUp("github")}
              disabled={isLoading}
              className="w-full bg-black text-white hover:bg-black/90 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Github className="w-5 h-5" />
              Continue with GitHub
            </Button>

            {/* Google button */}
            <Button
              onClick={() => handleSocialSignUp("google")}
              disabled={isLoading}
              className="w-full border border-gray-300 bg-white text-black hover:bg-gray-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              {/* Google SVG logo */}
              <svg
                className="w-5 h-5"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 48 48"
              >
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.94 0 7.08 1.62 9.22 3l6.9-6.9C36.64 2.88 30.72 0 24 0 14.63 0 6.48 5.34 2.56 13.09l8.04 6.24C12.25 13.4 17.67 9.5 24 9.5z"
                />
                <path
                  fill="#4285F4"
                  d="M46.5 24.5c0-1.52-.14-2.98-.41-4.39H24v8.3h12.72c-.55 2.87-2.2 5.31-4.67 6.94l7.32 5.69c4.28-3.95 6.73-9.76 6.73-16.54z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.6 28.7c-.45-1.34-.7-2.77-.7-4.2s.25-2.86.7-4.2l-8.04-6.24C1.39 17.64 0 20.67 0 24s1.39 6.36 3.56 8.94l8.04-6.24z"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.48 0 11.92-2.14 15.89-5.81l-7.32-5.69c-2.05 1.37-4.67 2.18-7.57 2.18-6.33 0-11.75-3.9-13.4-9.24l-8.04 6.24C6.48 42.66 14.63 48 24 48z"
                />
              </svg>
              Continue with Google
            </Button>
          </div>
          <br/><br/>
          <form onSubmit={handleSignUp}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                </div>
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              {/* <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="repeat-password">Repeat Password</Label>
                </div>
                <Input
                  id="repeat-password"
                  type="password"
                  required
                  value={repeatPassword}
                  onChange={(e) => setRepeatPassword(e.target.value)}
                />
              </div> */}
              {error && <p className="text-sm text-red-500">{error}</p>}
              <Button type="submit" className="w-full cursor-pointer" disabled={isLoading}>
                {isLoading ? "Creating an account..." : "Sign up"}
              </Button>
            </div>
            <div className="mt-4 text-center text-sm">
              Already have an account?{" "}
              <Link href="/auth/login" className="underline underline-offset-4">
                Login
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

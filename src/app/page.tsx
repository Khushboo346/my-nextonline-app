"use client";
import React, { useState, useEffect } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const router = useRouter();
  const { data: session, status } = useSession();
  useEffect(() => {
    if (status === "authenticated" && session?.user) {
      if (session.user.isNewUser) {
        router.push("/pages/connectform");
      } else {
        router.push("/pages/Home"); 
      }
    }
  }, [session, status]);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setError("");

    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    if (res?.error) setError(res.error);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-400 to-purple-600 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-2xl bg-white/60 backdrop-blur-xl border border-white/30 rounded-2xl">
          <CardHeader className="text-center text-3xl font-bold">
            Login
          </CardHeader>

          <CardContent>
            {error && (
              <p className="text-red-500 text-center font-medium">{error}</p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 mt-3">
              <Input
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <Button className="w-full" type="submit">
                Login
              </Button>

              <Button
                onClick={() => signIn("google")}
                className="w-full bg-red-600 text-white"
              >
                Login with Google
              </Button>

              <Button
                onClick={() => signIn("github")}
                className="w-full bg-black text-white"
              >
                Login with GitHub
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

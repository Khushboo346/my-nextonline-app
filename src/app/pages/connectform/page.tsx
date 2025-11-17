"use client";
import React, { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast, Toaster } from "react-hot-toast";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function ConnectForm() {
  const { data: session } = useSession();
  const router = useRouter();

  const [form, setForm] = useState({
    name: session?.user?.name || "",
    email: session?.user?.email || "",
    skill: "",
    location: "",
    experience: "",
    jobPreference: "",
    image: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleImageUpload = (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () =>
      setForm({ ...form, image: reader.result?.toString() || "" });

    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (res.ok) {
      toast.success("Profile Created Successfully!");
      setTimeout(() => router.push("/pages/Home"));
    } else {
      toast.error(data.error);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 to-purple-700 flex items-center justify-center p-4">
      <Toaster />

      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-xl"
      >
        <Card className="shadow-2xl backdrop-blur-xl bg-white/60 border border-white/30 rounded-2xl">
          <CardHeader className="text-center text-3xl font-bold">
            Create Connection
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name"
                required
              />

              <Input
                name="email"
                value={form.email}
                readOnly
                className="bg-gray-200 text-gray-500"
              />

              <Input
                name="skill"
                placeholder="Your Skills"
                value={form.skill}
                onChange={handleChange}
                required
              />

              <Input
                name="location"
                placeholder="Location"
                value={form.location}
                onChange={handleChange}
              />

              <Input
                name="experience"
                placeholder="Experience"
                value={form.experience}
                onChange={handleChange}
              />
              <select
                name="jobPreference"
                value={form.jobPreference}
                onChange={handleChange}
                className="w-full p-2 rounded-md border bg-blue"
                required
              >
                <option value="">Select Job Preference</option>
                <option value="remote">Remote</option>
                 <option value="full-time">Full-Time</option>
                  <option value="part-time">Part-Time</option>
                <option value="onsite">On-site</option>
                <option value="hybrid">Hybrid</option>
              </select>
              <div>
                <input type="file" accept="image/*" onChange={handleImageUpload} />
                {form.image && (
                  <motion.img
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    src={form.image}
                    className="w-24 h-24 rounded-full mt-3 shadow-lg object-cover"
                  />
                )}
              </div>
              <Button className="w-full" disabled={loading}>
                {loading ? "Submitting..." : "Submit"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

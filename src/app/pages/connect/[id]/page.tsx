"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type ProfileType = {
  id: string;
  name: string;
  email: string;
  skill: string;
  experience: string;
  location: string;
  jobPreference: string;
  image: string;
};

export default function ConnectPage() {
  const { id } = useParams();
  const router = useRouter();
  const [profile, setProfile] = useState<ProfileType | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchUser() {
      if (!id) return;
      try {
        const res = await fetch(`/api/profile/${id}`);
        if (!res.ok) throw new Error("Failed to fetch profile");
        const data = await res.json();
        setProfile(data);
      } catch (err: any) {
        console.error(err);
        setError(err.message);
      }
    }
    fetchUser();
  }, [id]);

  const handleConnect = async () => {
    if (!profile) return;
    setLoading(true);
    try {
      const res = await fetch("/api/connection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: profile.name,
          email: profile.email,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        alert("Connected Successfully!");
        router.push("/pages/Home");
      } else {
        alert("Error: " + data.error);
      }
    } catch (err: any) {
      console.error(err);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  if (error) return <p className="text-center p-10 text-red-500">{error}</p>;
  if (!profile) return <p className="text-center p-10 text-gray-400">Loading...</p>;

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow-lg rounded-xl mt-6">
      <img
        src={profile.image || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
        alt={profile.name}
        className="w-32 h-32 mx-auto rounded-full mb-4 object-cover"
      />
      <h2 className="text-2xl font-bold text-center mb-2">{profile.name}</h2>
      <p className="text-center text-gray-600">Email: {profile.email}</p>
      <p className="text-center text-gray-600">Skill: {profile.skill}</p>
      <p className="text-center text-gray-600">Experience: {profile.experience}</p>
      <p className="text-center text-gray-600">Location: {profile.location}</p>
      <p className="text-center text-gray-600">Job Preference: {profile.jobPreference}</p>

      <button
        onClick={handleConnect}
        disabled={loading}
        className={`w-full mt-4 py-2 rounded-lg text-white ${
          loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {loading ? "Connecting..." : "Connect"}
      </button>
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Profile = {
  id: string;
  name: string;
  email: string;
  skill: string;
  location?: string;
  experience?: string;
  jobPreference?: string;
  image?: string;
};

export default function ConnectionPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const router = useRouter();

  useEffect(() => {
    async function fetchProfiles() {
      try {
        const res = await fetch("/api/profile");
        const data = await res.json();
        setProfiles(data);
      } catch (err) {
        console.error(err);
        setProfiles([]);
      }
    }
    fetchProfiles();
  }, []);

  return (
    <div className="p-6 min-h-screen bg-white">
      <h2 className="text-3xl font-bold text-center mb-6 text-white">
        Connections
      </h2>

      {profiles.length === 0 ? (
        <p className="text-center text-gray-400">No profiles found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {profiles.map((profile) => (
            <div
              key={profile.id}
              onClick={() => router.push(`/pages/connect/${profile.id}`)}
              className="cursor-pointer bg-white/60 backdrop-blur-lg p-4 rounded-xl shadow-lg text-center hover:scale-105 transition-all"
            >
              <img
                src={
                  profile.image ||
                  "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                }
                alt={profile.name}
                className="w-24 h-24 mx-auto rounded-full object-cover border border-white/40"
              />

              <h3 className="text-lg font-semibold mt-2 text-white">
                {profile.name}
              </h3>

              <p className="text-sm text-gray-700">{profile.skill}</p>
              <p className="text-sm text-gray-700">{profile.jobPreference}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

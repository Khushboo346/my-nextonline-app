"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditProfilePage() {
  const { id } = useParams();
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    skill: "",
    location: "",
    experience: "",
    jobPreference: "",
    image: "",
  });

  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!id) return;

    async function loadProfile() {
      try {
        const res = await fetch(`/api/profile/${id}`);
        const data = await res.json();

        setFormData({
          name: data.name || "",
          email: data.email || "",
          skill: data.skill || "",
          location: data.location || "",
          experience: data.experience || "",
          jobPreference: data.jobPreference || "",
          image: data.image || "",
        });

        setLoading(false);
      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    }
    loadProfile();
  }, [id]);

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleUpdate = async () => {
    try {
      const res = await fetch(`/api/profile/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("Profile updated successfully!");
        router.push("/pages/connectform"); 
      } else {
        alert("Failed to update profile");
      }
    } catch (err) {
      console.log(err);
      alert("Error updating profile");
    }
  };

  if (loading) {
    return <p className="text-center text-gray-400">Loading profile...</p>;
  }

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow mt-6">
      <h2 className="text-2xl font-bold mb-4 text-center">Edit Profile</h2>

      <div className="space-y-3">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          type="text"
          name="skill"
          placeholder="Skill"
          value={formData.skill}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          type="text"
          name="experience"
          placeholder="Experience"
          value={formData.experience}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          type="text"
          name="jobPreference"
          placeholder="Job Preference"
          value={formData.jobPreference}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <button
          onClick={handleUpdate}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white p-2 rounded"
        >
          Update Profile
        </button>
      </div>
    </div>
  );
}

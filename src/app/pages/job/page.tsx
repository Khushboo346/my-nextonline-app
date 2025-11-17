"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const jobs = [
  {
    id: 1,
    title: "Frontend Dev.",
    company: "Tech Solution",
    location: "Delhi",
    salary: "₹50,000 - ₹70,000",
    description: "We are looking for a skilled Frontend Developer...",
  },
  {
    id: 2,
    title: "Backend Dev.",
    company: "Innovate Labs",
    location: "Mumbai",
    salary: "₹60,000 - ₹80,000",
    description: "Looking for a Backend Developer with Node.js experience...",
  },
  {
    id: 3,
    title: "Fullstack Dev.",
    company: "WebWorks",
    location: "Bangalore",
    salary: "₹70,000 - ₹1,00,000",
    description: "Fullstack Developer needed with React & Node.js skills...",
  },
  {
    id: 4,
    title: "Web Dev.",
    company: "WebWorks",
    location: "Bangalore",
    salary: "₹70,000 - ₹1,00,000",
    description: "Frontend or Fullstack Developer needed with React & Node.js...",
  },
   {
    id: 5,
    title: "Mobile Dev.",
    company: "App Creators",
    location: "Hyderabad",
    salary: "₹80,000 - ₹1,20,000",
    description:
      "Seeking a Mobile Developer proficient in React Native to build cross-platform mobile applications with great user experience.",
  },
  {
    id: 6,
    title: "DevOps Engineer",
    company: "CloudNet",
    location: "Pune",
    salary: "₹90,000 - ₹1,50,000",
    description:
      "Looking for a DevOps Engineer with experience in AWS, Docker, and CI/CD pipelines to streamline our development and deployment processes.",
  },
  {
    id: 7,
    title: "UI/UX Designer",
    company: "DesignPro",
    location: "Chennai",
    salary: "₹60,000 - ₹90,000",
    description:
      "We need a creative UI/UX Designer to design user-friendly interfaces and enhance user experience across our web and mobile applications.",
  },
  {
    id: 8,
    title: "Data Scientist",
    company: "Data Insights",
    location: "Gurgaon",
    salary: "₹1,00,000 - ₹1,80,000",
    description:
      "Seeking a Data Scientist skilled in Python, R, and machine learning techniques to analyze large datasets and derive actionable insights.",
  },
];

export default function jobpage() {
  return (
    <div className="max-w-5xl mx-auto mt-10 px-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Latest Jobs</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="border p-5 rounded-xl shadow hover:shadow-lg transition-all"
          >
            <h2 className="text-xl font-bold">{job.title}</h2>
            <p className="text-gray-600">{job.company} — {job.location}</p>
            <p className="text-green-600 font-medium">{job.salary}</p>
            <p className="mt-2 text-sm text-gray-700">
              {job.description.substring(0, 70)}...
            </p>
           <Button className="mt-3 bg-blue-600 text-white" asChild>
           <Link href={`/pages/jobdetail/${job.id}`}>View Details</Link>
          </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
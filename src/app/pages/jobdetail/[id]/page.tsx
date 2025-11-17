"use client";
import React from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const jobs = [
  {
    id: 1,
    title: "Frontend Dev.",
    company: "Tech Solution",
    location: "Delhi",
    salary: "₹50,000 - ₹70,000",
    description:
      "We are looking for a skilled Frontend Developer who can build responsive, high-performing web applications using React, TailwindCSS, and modern JavaScript frameworks.",
  },
  {
    id: 2,
    title: "Backend Dev.",
    company: "Innovate Labs",
    location: "Mumbai",
    salary: "₹60,000 - ₹80,000",
    description:
      "Looking for a Backend Developer with Node.js, Express.js, and MongoDB experience. Must understand RESTful APIs and server-side logic.",
  },
  {
    id: 3,
    title: "Fullstack Dev.",
    company: "WebWorks",
    location: "Bangalore",
    salary: "₹70,000 - ₹1,00,000",
    description:
      "Fullstack Developer needed with strong React & Node.js experience. Should be comfortable working across frontend and backend.",
  },
  {
    id: 4,
    title: "Web Dev.",
    company: "WebWorks",
    location: "Bangalore",
    salary: "₹70,000 - ₹1,00,000",
    description:
      "Frontend or Fullstack Developer needed with React & Node.js skills. Experience with Next.js is a plus.",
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

export default function jobdetailpage() {
  const params = useParams();
  const id = Number(params.id);

  const job = jobs.find((j) => j.id === id);

  if (!job) {
    return <p className="text-center mt-10 text-red-500">Job not found</p>;
  }

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 border rounded-xl shadow">
      <h1 className="text-3xl font-bold mb-3">{job.title}</h1>
      <p className="text-gray-700 text-lg">
        <span className="font-semibold">{job.company}</span> — {job.location}
      </p>
      <p className="text-green-600 text-lg mt-1">{job.salary}</p>
      <p className="mt-5 text-gray-700 leading-relaxed">{job.description}</p>

      <div className="flex gap-4 mt-8">
        <Button asChild className="bg-blue-600 text-white">
          <Link href="/pages/job">⬅ Back to Jobs</Link>
        </Button>
        <Button asChild className="bg-green-600 text-white">
          <Link href="/container/form">Apply Now</Link>
        </Button>
      </div>
    </div>
  );
}
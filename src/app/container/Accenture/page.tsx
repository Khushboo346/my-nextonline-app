"use client";
import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
 interface Job {
  id: string;
  title: string;
  company: string;
  rating: string;
  reviews: string;
  exp: string;
  salary: string;
  location: string;
  posted: string;
  tags: string[];
  logo: string;
  description: string;
}
const jobs: Job[] = [
  {
    id: "080925014490",
    title: "Dark Store accountent",
    company: "Accenture",
    rating: "3.7",
    reviews: "4891 Reviews",
    exp: "2-5 Yrs",
    salary: "3-4.5 Lacs PA",
    location: "Warangal",
    posted: "2 weeks ago",
    tags: ["Inventory Management","Inventory Control","GRN","Store Operations","Stock Management","Retail Operations","Shrinkage Control","FIFO"],
    logo: "https://img.naukimg.com/logo_images/groups/v1/10476.gif",
    description: "Graduate / 3-5 years of retail management experience Provide recommendations...",
  },
  {
    id: "150925007329",
    title: "Dark Store Manager",
    company: "Accenture",
    rating: "3.7",
    reviews: "4891 Reviews",
    exp: "2-5 Yrs",
    salary: "3-5.5 Lacs PA",
    location: "Noida, Ghaziabad, Greater Noida",
    posted: "1 week ago",
    tags: ["Inventory Management","Inventory Control","GRN","Store Operations","Stock Management","Retail Operations","Shrinkage Control","FIFO"],
    logo: "https://img.naukimg.com/logo_images/groups/v1/10476.gif",
    description: "Graduate / 3-5 years of retail management experience Provide recommendations...",
  },
  {
    id: "150925007330",
    title: "Logistics Coordinator",
    company: "Accenture",
    rating: "3.7",
    reviews: "4891 Reviews",
    exp: "1-3 Yrs",
    salary: "2.5-4 Lacs PA",
    location: "Bangalore",
    posted: "3 days ago",
    tags: ["Logistics Management","Supply Chain","Coordination","Vendor Management","Inventory Control","Order Fulfillment"],
    logo: "https://img.naukimg.com/logo_images/groups/v1/10476.gif",
    description: "Bachelor's degree in Business, Logistics, or related field 1-3 years of experience in logistics coordination...",
  },
  {
    id: "150925007331",
    title: "Customer Service Executive",
    company: "Accenture",
    rating: "3.7",
    reviews: "4891 Reviews",
    exp: "0-2 Yrs",
    salary: "2-3 Lacs PA", 
    location: "Mumbai",
    posted: "5 days ago",
    tags: ["Customer Support","Communication Skills","Problem Solving","CRM Software","Order Processing","Feedback Handling"],
    logo: "https://img.naukimg.com/logo_images/groups/v1/10476.gif",
    description: "High school diploma or equivalent Excellent communication and interpersonal skills...",
  },
  {
    id: "150925007332",
    title: "Warehouse Supervisor",
    company: "Accenture",
    rating: "3.7",
    reviews: "4891 Reviews",
    exp: "3-6 Yrs",
    salary: "4-6 Lacs PA",
    location: "Chennai",
    posted: "1 week ago",
    tags: ["Warehouse Management","Team Leadership","Inventory Control","Safety Compliance","Logistics Coordination","Order Fulfillment"],
    logo: "https://img.naukimg.com/logo_images/groups/v1/10476.gif",
    description: "Bachelor's degree in Logistics, Supply Chain, or related field 3-6 years of experience in warehouse supervision...",
  }, 
];

export default function Accenturepage() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
      const [showForm, setShowForm] = useState(false);
      const router = useRouter();
  
  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center">
      <div className="flex flex-col items-center mb-10">
        <div className="w-20 h-20 relative mb-4">
          <Image
            src="https://img.naukimg.com/logo_images/groups/v1/10476.gif"
            alt="Accenture Logo"
            fill
            style={{ objectFit: "contain" }}
          />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-indigo-600 text-center">
         Accenture Portal Jobs
        </h1>
      </div>
      <div className="w-full max-w-6xl flex flex-wrap justify-center gap-6">
        {jobs.map((job) => (
          <a
           key={job.id}
            onClick={() => setSelectedJob(job)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col w-80 bg-white rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-300 cursor-pointer p-5"
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="w-12 h-12 relative">
                <Image
                  src={job.logo}
                  alt={job.company}
                  fill
                  style={{ objectFit: "contain" }}
                />
              </div>
              <div className="flex flex-col">
                <p className="font-semibold text-lg">{job.title}</p>
                <p className="text-sm text-gray-500">{job.company}</p>
              </div>
            </div>

            <div className="flex justify-between text-sm text-gray-500 mb-3">
              <span>{job.exp}</span>
              <span>{job.salary}</span>
              <span>{job.location}</span>
            </div>

            <p className="text-gray-700 mb-3 line-clamp-3">{job.description}</p>

            <div className="flex flex-wrap gap-2 mb-3">
              {job.tags.map((tag, i) => (
                <span
                  key={i}
                  className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex justify-between items-center text-sm text-gray-400">
              <span>{job.posted}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedJob(job);
                  setShowForm(true);
                 router.push(`/container/form?title=${encodeURIComponent(job.title)}&company=${encodeURIComponent(job.company)}`);
                }}
                className="text-indigo-600 font-medium hover:underline"
              >
                Apply on job
              </button>
            </div>
          </a>
        ))}
      </div>
      {selectedJob && !showForm && (
                    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-20">
                      <div className="bg-white rounded-xl p-6 w-11/12 max-w-lg shadow-xl relative">
                        <button
                          onClick={() => setSelectedJob(null)}
                          className="absolute top-3 right-3 text-gray-500 hover:text-black"
                        >
                        </button>
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-14 h-14 relative">
                            <Image src={selectedJob?.logo || ""} alt={selectedJob?.company || ""} fill style={{ objectFit: "contain" }} />
                          </div>
                          <div>
                            <h2 className="text-xl font-bold">{selectedJob?.title}</h2>
                            <p className="text-gray-500">{selectedJob?.company}</p>
                          </div>
                        </div>
            
                        <p className="text-gray-700 mb-4">{selectedJob?.description}</p>
                        <p><strong>Experience:</strong> {selectedJob?.exp}</p>
                        <p><strong>Salary:</strong> {selectedJob?.salary}</p>
                        <p><strong>Location:</strong> {selectedJob?.location}</p>
            
                        <div className="mt-4 flex flex-wrap gap-2">
                          {selectedJob?.tags.map((tag, i) => (
                            <span key={i} className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full">
                              {tag}
                            </span>
                          ))}
                        </div>
      
                      <button
                        onClick={() => {
                          setShowForm(true);
                          if (selectedJob) {
                            router.push(`/container/form?title=${encodeURIComponent(selectedJob.title)}&company=${encodeURIComponent(selectedJob.company)}`);
                          }
                        }}
                        className="mt-6 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
                      >
                        Apply for this job
                      </button>
                      </div>
                    </div>
                  )}
    </div>
  );
}

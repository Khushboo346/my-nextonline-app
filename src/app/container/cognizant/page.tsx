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
    company: "Cognizant",
    rating: "3.7",
    reviews: "4891 Reviews",
    exp: "2-5 Yrs",
    salary: "3-4.5 Lacs PA",
    location: "Warangal",
    posted: "2 weeks ago",
    tags: ["Inventory Management","Inventory Control","GRN","Store Operations","Stock Management","Retail Operations","Shrinkage Control","FIFO"],
    logo: "data:image/png;base64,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",
    description: "Graduate / 3-5 years of retail management experience Provide recommendations...",
  },
  {
    id: "150925007329",
    title: "Dark Store Manager",
    company: "Cognizant",
    rating: "3.7",
    reviews: "4891 Reviews",
    exp: "2-5 Yrs",
    salary: "3-5.5 Lacs PA",
    location: "Noida, Ghaziabad, Greater Noida",
    posted: "1 week ago",
    tags: ["Inventory Management","Inventory Control","GRN","Store Operations","Stock Management","Retail Operations","Shrinkage Control","FIFO"],
    logo: "data:image/png;base64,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",
    description: "Graduate / 3-5 years of retail management experience Provide recommendations...",
  },
  {
    id: "150925007330",
    title: "Logistics Coordinator",
    company: "Cognizant",
    rating: "3.7",
    reviews: "4891 Reviews",
    exp: "1-3 Yrs",
    salary: "2.5-4 Lacs PA",
    location: "Bangalore",
    posted: "3 days ago",
    tags: ["Logistics Management","Supply Chain","Coordination","Vendor Management","Inventory Control","Order Fulfillment"],
    logo: "data:image/png;base64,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",
    description: "Bachelor's degree in Business, Logistics, or related field 1-3 years of experience in logistics coordination...",
  },
  {
    id: "150925007331",
    title: "Customer Service Executive",
    company: "Cognizant",
    rating: "3.7",
    reviews: "4891 Reviews",
    exp: "0-2 Yrs",
    salary: "2-3 Lacs PA", 
    location: "Mumbai",
    posted: "5 days ago",
    tags: ["Customer Support","Communication Skills","Problem Solving","CRM Software","Order Processing","Feedback Handling"],
    logo: "data:image/png;base64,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",
    description: "High school diploma or equivalent Excellent communication and interpersonal skills...",
  },
  {
    id: "150925007332",
    title: "Warehouse Supervisor",
    company: "Cognizant",
    rating: "3.7",
    reviews: "4891 Reviews",
    exp: "3-6 Yrs",
    salary: "4-6 Lacs PA",
    location: "Chennai",
    posted: "1 week ago",
    tags: ["Warehouse Management","Team Leadership","Inventory Control","Safety Compliance","Logistics Coordination","Order Fulfillment"],
    logo: "data:image/png;base64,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",
    description: "Bachelor's degree in Logistics, Supply Chain, or related field 3-6 years of experience in warehouse supervision...",
  }, 
];

export default function cognizantpage() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
      const [showForm, setShowForm] = useState(false);
      const router = useRouter();
  
  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center">
      <div className="flex flex-col items-center mb-10">
        <div className="w-20 h-20 relative mb-4">
          <Image
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARMAAAC3CAMAAAAGjUrGAAAAk1BMVEX///8AM6EAH5wAL6AAKZ4ALZ8AIJy9w98AJp4AMaAAG5u5v90AK58ALqBygb8AGZuMl8gsSqmttdfY3OzAxuBTZ7QfQaYAEpp6h8EAFJoADZkAAJjm6fNSZrTg4/Da3u3w8vhldrrN0uc0T6pAWK5db7eqstZGXa+BjsWRnMubpM+EkcairNP3+PwUO6QmRadic7l4rBOtAAAIF0lEQVR4nO2a6ZqiOhCG2U0Cigo9CKIi7vvc/9WdrBC016fjnNNn6v2FBorko5JUFVgWAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8DdzSYe/16PRbHBe/Ntd+Y+QvhQOivqu63tBjo+XJ92mnDNK01YXHHaYGDOajOLIbsEoOxqz3WFdxHFc7AxbHUyp1TyiR2E6NvQ494Vrd8HBzfTD5Mx8ajx6MWx14lGr7i86/+tjUhsxuQvsR/q5OTdsebImVi85G7G4RkoHN/I8HytXKZ4gyrM1sSojBn8jtYgUt+Vk8hKopQUTMzfQmQWe5wUzw1Y1TYwwzoUCKDpX4p96FgtfiVbG7qIYLhlDw1YNa3IhYvz5RPszzPif0fQZS8oT2JvVZChmTtZdmpIC2zjbaNtauZ1sNsvDK4t6epqtVpvDnB6GPUpIhazZQY+dHA7Wq90kVCfXHBpJJL1HwiZY7O13I2pz0dik1lN+DntKY26zJy32eumGrVL4Ss8ITeyWwk2Ce28exyhKtXGvi8CLIg8Rcuru/0dEkO+6ESp2pVUQx3GKE93JcnqQbazUc7w+DQOdWGp+zQkhxZKGFIXzQHEQJ51yx+M2s/XcmrKW6dayMDe+t7ZE2CSIK73JHMcX6x87MbS+TY/w/Wb00LDT5tJllvXbcC4ety3za6C2KTsqapv9QEO1vQyORbOJxb/5BSMWCHkD6e53IB4o1gg1Nv3izP04oPf8xS89TPJ2Y9zT05d6sGk7BjQZ8K7F78Y5pde5Lc4auZJMj/WwCHOYJi/CmZHWSk6f0ySc4s5/dkcTbOvXZdtnaHIVN3rvlCq4D3LjvRQrx/YjjSbMa3DkKReblp/RJJm+YrLVRNqUPcLZxbwml4IZ8vbvnXOTsxU5TiDvX4g7r1RLnGVx4/CtJtRyvBmsC6GKN9E10dcTNSqmSeRqNhvdWk3oWcFmsJIOGhytTR4E4gY4CAID60kZqzu+ydERPfEOaT1+EZs0Jqwl5BfTJOCUXC7zA1F9bjUJluy8SmiHka5JkjbUAykKHdBRzL8IHReXS7JXc1PTRMzBOXdw211Z6XYcvjBR8DUcj7fzb2uS8GE56TuniPjNGYhfNeJ9CdgOseKPJ7pVouky8u80iVS8KnwoKzVNNKS2drFVZyJ1Yem6d5qoa6tMXMN/GI3ZPtZkHNidUZRcI0zz8pLPO+w2p14i3NUkVvGGCIJI/aom40JKQsdd8/702/hZLlmtJkUlW8Q6kvN4xKgmczF33pmEm0i5veTMRaJJc8gPnJ42uqCjCfZUQ+oo6R81OQtJMF8JDly8TCv0Dbt7sdvItQ1a2Y1qIjwQnd4+A6mQo4E7SrAV/ceBfnLW0aTflI4S8qYmRylJwX2VP3xXT7PKvKNJe6l4JDHPPszmOzzkesea2Jg6k2vni4Hz0MbvpP3rvtKEja0tCbytyTHTJRG2vc4j4j1sNWlio57zLE02kZwJ98zFfBKORPR2/izp9s016S4N3NpXNDkoSWTQyJdtdNBtXv+4JmJ18B8LpC/FivXzkj34CY/b6XQTftIphazdr2kyFHUKnKk4WvhJJ1z6835SielM7it249juZ7tE5oivrCdnuZ4Q/ap2PfmUJnuxCePWTZd8cHr2Nb9bT/6AJnLy2EWv82/NkzefJrB8dO0O0qz3dN/hndL3rG3wJU0mQhI3buOsI7qfyif0CU14oqBFBd9krqID/eXFWOazeajG2cYn3HGwo1wMo6Z2cAnwVzQZECGJo5U8RHzi3truiQXnA03kFm5KE2sgk9fgplwl2ana44xtPPyYSFESkX7x3XvNA7P+VY6puoq045OaLEXOgN1K742okHtrKfRCZlEfaCIDo3dCii9iy5zCdchmeDws3VgmcC53gaGsAPgs39nIfCdjLalYId1sUldVMsz1fOdDTaSX2Ghba5mPdRZKRWSYVFU9UPWXDzQR4biNos3SzNudMla1ABwhhLy2ZCPmOVaZqkNUXiyrZjv50yN5Trp58YearFQJAbX5cb6TxQt2N2bzMS9+XRPLwXIAmYH6CWPeiKLjZnKlmxf3VRKR7rIFpHsh/oIm6779ANvY7+/2qbmjnLmbanyL6tfji0B0bZa+bjWN9mPTqEl8vfueAU2seqrfzfW7OeAbmlh937AmVOcCdR6PV+hxU3kjbT+9qbZDVSOnuc7LFr4KZr6hibXAbY0XRQvyKU2qK+kb1sSqToQgPiTsek4xuHslsLVjFPHvMIrf3aZzFMu6/UslYk6mCa/b5010XE8DVgOj/f1F6EFO594oDh6I5QUHQjzf7UfBdHCxxKVbuhfErG7f5oCioQlltqsiJkbq9hr1cBcVWRGPBuErnyvUh83qthuMq8eW02y02hzZgsw3IpautO93OFXIoWqOtwzqMGn4Ck0K0dvvbqslfzEpWjrvdzilaND7s0jNvN+541sfb1QiDjfzZv/ncoq1HyKhJO9VMv//bAPkNZuQiu2LZ3339RNIr2zTCV6kBpV46fFK3eEvQr4ejMg+LctkKDZDO/6rp85iqmI1EjexvW/+m5Ufxd2rXa5P9pRPA38QvcLvSuI+4xu4H0a5irUYHTvX77+a/B/Av9ahwX0/QnH0t0drDeV4Mlvd1sujmXIOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHyZfwBYBZaaIzZfwwAAAABJRU5ErkJggg=="
            alt="Cognizant Logo"
            fill
            style={{ objectFit: "contain" }}
          />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-indigo-600 text-center">
         Cognizant Portal Jobs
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

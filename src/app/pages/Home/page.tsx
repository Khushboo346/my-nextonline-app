
"use client"
import Link from "next/link"
import Image from "next/image"
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button"
import { useParams } from "next/navigation";
import { signOut,useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const jobs = [
  {
    id: 1,
    title: "Frontend Dev.",
    company: "Tech Solution",
    location: "Delhi",
    salary: "₹50,000 - ₹70,000",
    description: "We are looking for a skilled Frontend Developer..."
  },
  {
    id: 3,
    title: "Fullstack Dev.",
    company: "WebWorks",
    location: "Bangalore",
    salary: "₹70,000 - ₹1,00,000",
    description: "Fullstack Developer needed with React & Node.js skills..."
  },
  {
    id: 4,
    title: "Web Dev.",
    company: "WebWorks",
    location: "Bangalore",
    salary: "₹70,000 - ₹1,00,000",
    description: "Frontend or Fullstack Developer needed with React & Node.js..."
  },
]
type ProfileType = {
  id: string;
  name: string;
  email: string; 
  skill: string;
  jobPreference: string;
  image: string;
};

function JobCard({ job }: { job: any }) {
  return (
             <div className="border p-5 rounded-xl shadow-md bg-white transition-all duration-300 
               hover:shadow-xl hover:-translate-y-1 min-w-[280px] w-[300px] flex-shrink-0">
      <h2 className="text-xl font-bold text-gray-800">{job.title}</h2>
      <p className="text-gray-600">{job.company} — {job.location}</p>
      <p className="text-green-600 font-medium">{job.salary}</p>
      <p className="mt-2 text-sm text-gray-700">{job.description.substring(0, 70)}...</p>
      <Button className="mt-4 bg-blue-600 text-white hover:bg-blue-700 transition-colors" asChild>
        <Link href={`/pages/jobdetail/${job.id}`}>View Details</Link>
      </Button>
    </div>
  );
}

export default function Page() {
  const { data: session } = useSession();
  const router = useRouter();
  const params = useParams();
    const id = Number(params.id);

    const [users, setUsers] = useState<ProfileType[]>([]);


  useEffect(() => {
    const fetchConnections = async () => {
      try {
        const res = await fetch("/api/profile");
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setUsers(data.slice(0, 4)); 
      } catch (error) {
        console.error("Error fetching connections:", error);
      }
    };
    fetchConnections();
  }, []);

  const handleCardClick = (userId: string) => {
    router.push(`/pages/connect/${userId}`);
  };
  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" }); 
  };
  
  return (
    <>
     <nav className="relative bg-gray-400"> 
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8"> 
      <div className="relative flex h-16 items-center justify-between">
      <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
     <div className="flex shrink-0 items-center"> 
    <img src="data:image/png;base64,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" alt="Your Company" className="h-10 w-auto " />
     </div> 
     <div className="hidden sm:ml-6 sm:block"> 
      <div className="flex space-x-4"> 
    <Link href="/pages/home" aria-current="page" className="rounded-md hover:bg-white/5 px-3 py-2 text-sm hover:text-white font-medium text-dark">Home</Link> 
    <Link href="/pages/about" className="rounded-md px-3 py-2 text-sm font-medium text-dark-300 hover:bg-white/5 hover:text-white">About</Link>
     <Link href="/pages/connection" className="rounded-md px-3 py-2 text-sm font-medium text-dark-300 hover:bg-white/5 hover:text-white">connection</Link>
     <Link href="/pages/apply" className="rounded-md px-3 py-2 text-sm font-medium text-dark-300 hover:bg-white/5 hover:text-white">Apply</Link> 
     <Link href="/pages/job" className="rounded-md px-3 py-2 text-sm font-medium text-dark-300 hover:bg-white/5 hover:text-white">Job</Link> 
     <Link href="/pages/company" className="rounded-md px-3 py-2 text-sm font-medium text-dark-300 hover:bg-white/5 hover:text-white">Company</Link>
     </div> </div> </div> 
     <div className=" flex flex-wrap items-center gap-4 md:flex-row">  
     <h1 className="text-2xl font-bold">{session?.user?.name}</h1>
      <Button  onClick={handleLogout}className="bg-red-500 hover:bg-red-600 text-white mt-2"> Logout</Button>
        <Button className="">
      <Link href="/pages/signup">Sign Up</Link></Button> 
      </div> </div> </div> </nav>
    <section className="max-w-6xl mx-auto mt-10 px-4">
      <h1 className="text-2xl font-bold mb-5 text-center">Latest Jobs</h1>

      <div className="flex gap-4 justify-around py-2 ">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </section>
   <section className="max-w-5xl mx-auto mt-12 px-4 mb-8 text-center">
        <div>
          <div className="flex items-center justify-center gap-2 mb-6">
            <Image 
              alt="naukri filter icon" 
              width={24} 
              height={24} 
              src="https://static.naukimg.com/s/9/121/_next/static/media/belly-filter-company.4c699b11.svg"
            />
            <span className="font-medium">Apply jobs by</span>
            <span className="font-bold text-blue-600">Top Companies</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <Link href="/container/infoedge">
          <Card className="flex items-center gap-3 p-4 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer">
            <div className="flex flex-col items-center">
              <Image alt="Info Edge" width={40} height={40} src="https://img.naukimg.com/logo_images/groups/v1/124792.gif" />
              <p className="font-semibold mt-2">Info Edge</p>
              <p className="text-sm text-gray-600">79 Jobs</p>
            </div>
          </Card>
        </Link>
             <Link href="/container/Accenture">
          <Card className="flex items-center gap-3 p-4 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer">
            <div className="flex flex-col items-center">
              <Image alt="Accenture" width={40} height={40} src="https://img.naukimg.com/logo_images/groups/v1/10476.gif" />
              <p className="font-semibold mt-2">Accenture</p>
              <p className="text-sm text-gray-600">36 Jobs</p>
            </div>
          </Card>
        </Link>
             <Link href="/container/jll">
          <Card className="flex items-center gap-3 p-4 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer">
            <div className="flex flex-col items-center">
              <Image alt="JLL" width={40} height={40} src="https://img.naukimg.com/logo_images/groups/v1/4808609.gif" />
              <p className="font-semibold mt-2">JLL</p>
              <p className="text-sm text-gray-600">30 Jobs</p>
            </div>
          </Card>
        </Link>
             <Link href="/container/swiggy">
          <Card className="flex items-center gap-3 p-4 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer">
            <div className="flex flex-col items-center">
              <Image alt="Swiggy" width={40} height={40} src="https://img.naukimg.com/logo_images/groups/v1/1285014.gif" />
              <p className="font-semibold mt-2">Swiggy</p>
              <p className="text-sm text-gray-600">21 Jobs</p>
            </div>
          </Card>
        </Link>
          </div>
        </div>
      </section>
       <section className="py-8">
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Connections
        </h2>
        {users.length === 0 ? (
          <p className="text-center text-gray-500">No connections found yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {users.map((user) => (
              <div
                key={user.id}
                onClick={() => handleCardClick(user.id)}
                className="bg-white p-5 rounded-2xl shadow-md text-center hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer border border-gray-100"
              >
                <img
                  src={user.image || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
                  alt={user.name}
                  className="w-24 h-24 mx-auto rounded-full object-cover border-2 border-blue-500"
                />
                <h3 className="text-lg font-semibold mt-3 text-gray-800">{user.name}</h3>
                <p className="text-sm text-gray-600 mt-1">{user.skill}</p>
                <p className="text-sm text-gray-500">{user.jobPreference}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
    <section className="relative w-full h-[70vh] flex items-center justify-center overflow-hidden rounded-2xl shadow-lg">
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDmPUKNjteSTyVSWwSk8UYjVb-Fg37q6HKsw&s"
        alt="Top Companies"
        className="absolute inset-0 w-full h-full object-cover brightness-75"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/30" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 text-center"
      >
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6 drop-shadow-md">
          Discover Top Companies
        </h1>
        <Link href="/pages/company">
          <Button
            className="bg-white text-black font-semibold px-8 py-6 text-lg rounded-full shadow-md hover:scale-105 hover:bg-gradient-to-r from-blue-500 to-purple-600 hover:text-white transition-all duration-500"
          >
            Top Companies
          </Button>
        </Link>
      </motion.div>
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1 }}
        animate={{ scale: 1.05 }}
        transition={{
          repeat: Infinity,
          repeatType: "reverse",
          duration: 8,
          ease: "easeInOut",
        }}
      />
    </section>
    <section className="relative bg-gradient-to-b from-gray-800 to-gray-900 text-gray-300 py-12 mt-20">
       <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.05),transparent)] pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        <div>
          <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">FindJob</h2>
          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            FindJob is your trusted online platform for discovering top career opportunities.
            We connect job seekers and employers to make hiring simple, fast, and transparent.
          </p>
          <Link
            href="/pages/about"
            className="inline-block text-sm font-medium text-white hover:text-blue-400 transition"
          >
            Learn More →
          </Link>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/pages/Home" className="hover:text-blue-400 transition">Home</Link></li>
            <li><Link href="pages/about" className="hover:text-blue-400 transition">About</Link></li>
            <li><Link href="pages/job" className="hover:text-blue-400 transition">Jobs</Link></li>
            <li><Link href="pages/connection" className="hover:text-blue-400 transition">Connection</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">For Employers</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/employer" className="hover:text-blue-400 transition">Post a Job</Link></li>
            <li><Link href="/login" className="hover:text-blue-400 transition">Employer Login</Link></li>
            <li><Link href="/pricing" className="hover:text-blue-400 transition">Pricing Plans</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
          <p className="text-gray-400 text-sm mb-4 leading-relaxed">
            📧 support@findjob.com <br />
            🌍 www.findjob.com
          </p>
          <div className="flex space-x-4 mt-3">
            <Link href="#" className="hover:text-blue-400 transition">
              <Facebook size={20} />
            </Link>
            <Link href="#" className="hover:text-blue-400 transition">
              <Twitter size={20} />
            </Link>
            <Link href="#" className="hover:text-blue-400 transition">
              <Linkedin size={20} />
            </Link>
            <Link href="#" className="hover:text-blue-400 transition">
              <Instagram size={20} />
            </Link>
          </div>
        </div>
      </div>
      <Separator className="my-10 bg-gray-700" />
      <div className="text-center text-gray-500 text-sm tracking-wide">
        © {new Date().getFullYear()} <span className="text-white font-medium">FindJob Portal</span>. All Rights Reserved. |
        <Link href="/privacy" className="hover:text-blue-400 ml-1 transition">Privacy Policy</Link>
      </div>
    </section>
    </>
  )
}


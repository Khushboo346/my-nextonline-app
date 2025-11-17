"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";

export default function applypage() {
  const companies = [
    {
      name: "Info Edge",
      jobs: "79 Jobs",
      img: "https://img.naukimg.com/logo_images/groups/v1/124792.gif",
      link: "/container/infoedge",
    },
    {
      name: "Accenture",
      jobs: "36 Jobs",
      img: "https://img.naukimg.com/logo_images/groups/v1/10476.gif",
      link: "/container/Accenture",
    },
    {
      name: "Jones Lang LaSalle (JLL)",
      jobs: "30 Jobs",
      img: "https://img.naukimg.com/logo_images/groups/v1/4808609.gif",
      link: "/container/jll",
    },
    {
      name: "Swiggy",
      jobs: "21 Jobs",
      img: "https://img.naukimg.com/logo_images/groups/v1/1285014.gif",
      link: "/container/swiggy",
    },
    {
      name: "TCS",
      jobs: "25 Jobs",
      img: "data:image/png;base64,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",
      link: "/container/tcs",
    },
    {
      name: "IBM",
      jobs: "28 Jobs",
      img: "https://img.naukimg.com/logo_images/groups/v1/10586.gif",
      link: "/container/ibm",
    },
    {
      name: "Cognizant",
      jobs: "33 Jobs",
      img: "data:image/png;base64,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",
      link: "/container/cognizant",
    },
    {
      name: "Wipro",
      jobs: "27 Jobs",
      img: "https://img.naukimg.com/logo_images/groups/v1/123456.gif",
      link: "/container/wipro",
    },
  ];

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 py-12">
      <h2 className="text-center text-3xl font-bold text-indigo-600 mb-8">
        Filter Jobs by Top Companies
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 px-6 md:px-12">
        {companies.map((company, index) => (
          <Link href={company.link} key={index}>
            <Card className="flex flex-col items-center p-5 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer">
              <div className="w-16 h-16 relative">
                <Image
                  src={company.img}
                  alt={company.name}
                  fill
                  className="object-contain"
                />
              </div>
              <p className="font-semibold mt-3 text-gray-800">{company.name}</p>
              <p className="text-sm text-gray-500">{company.jobs}</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AboutPage() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-16 px-6 md:px-20">
      <motion.div
        className="max-w-5xl mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl font-bold text-gray-800 mb-6">
          About <span className="text-blue-600">FindJob</span>
        </h1>
        <p className="text-gray-600 text-lg mb-10 leading-relaxed">
          Welcome to <strong>FindJob</strong> — your trusted online platform for
          discovering career opportunities that match your skills and passion.
          We make job searching simple, smart, and fast by connecting talented
          job seekers with top employers across industries.
        </p>
      </motion.div>
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Card className="shadow-lg rounded-2xl border-blue-100">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold text-blue-600 mb-4">
                Our Mission
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Our mission is to bridge the gap between job seekers and
                employers through a transparent, reliable, and efficient hiring
                process. We strive to empower every individual to find the
                career they truly deserve.
              </p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Card className="shadow-lg rounded-2xl border-blue-100">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold text-blue-600 mb-4">
                Our Vision
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We envision a world where everyone has equal access to career
                opportunities, and every company can find the right talent with
                ease. FindJob is built to make job hunting smarter and more
                human.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
      <motion.div
        className="max-w-5xl mx-auto mt-16 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">
          What We Offer
        </h2>
        <ul className="text-gray-600 text-left max-w-2xl mx-auto list-disc list-inside space-y-3">
          <li>Free access to thousands of verified job listings</li>
          <li>Easy resume upload and personalized profile creation</li>
          <li>Instant notifications for matching job opportunities</li>
          <li>Direct communication between candidates and employers</li>
          <li>Support for both job seekers and recruiters</li>
        </ul>
      </motion.div>
      <motion.div
        className="max-w-5xl mx-auto text-center mt-16"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Ready to Start Your Career Journey?
        </h2>
        <p className="text-gray-600 mb-6">
          Join thousands of professionals who found their dream job on FindJob.
        </p>
        <Button asChild className="bg-blue-600 text-white hover:bg-blue-700 transition-all">
         <Link href="/pages/job">Explore Jobs</Link>
         </Button>
      </motion.div>
      <footer className="text-center text-gray-500 mt-20 text-sm">
        © {new Date().getFullYear()} FindJob Portal. All rights reserved.
      </footer>
    </section>
  );
}

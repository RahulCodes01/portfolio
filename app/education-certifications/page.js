"use client";

import { GraduationCap, Award } from "lucide-react";

export default function EducationPage() {
  return (
    <section className="min-h-screen w-full bg-gradient-to-br from-gray-50 via-white to-gray-100 py-24 px-6">
      <div className="max-w-5xl mx-auto space-y-20">
        {/* PAGE HEADER */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold text-gray-900">
            Education &{" "}
            <span className="bg-gradient-to-r from-gray-700 via-gray-900 to-black text-transparent bg-clip-text">
              Certifications
            </span>
          </h1>
          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            A journey of continuous learning, technology mastery, and
            professional development.
          </p>
        </div>

        {/* EDUCATION SECTION */}
        <div>
          <h2 className="text-3xl font-semibold text-gray-900 flex items-center gap-3 mb-8">
            <GraduationCap className="w-8 h-8 text-gray-800" /> Education
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* B.Tech */}
            <div className="p-6 rounded-2xl bg-white/70 backdrop-blur-xl border border-gray-200 shadow-sm hover:shadow-xl transition-all">
              <h3 className="text-xl font-bold text-gray-900">
                B.Tech – CSE & IT
              </h3>
              <p className="text-gray-600 mt-1">AKGEC • 2021–2025</p>
              <p className="text-gray-800 font-semibold mt-2 text-lg">
                CGPA: 7.6
              </p>
              <p className="mt-3 text-gray-700 text-sm leading-relaxed">
                Coursework: Web Development, DBMS, DSA, Algorithms.
              </p>
            </div>

            {/* 12th */}
            <div className="p-6 rounded-2xl bg-white/70 backdrop-blur-xl border border-gray-200 shadow-sm hover:shadow-xl transition-all">
              <h3 className="text-xl font-bold text-gray-900">
                Higher Secondary
              </h3>
              <p className="text-gray-600 mt-1">GHSS Garh Dhamma • 2021</p>
              <p className="text-gray-800 font-semibold mt-3 text-lg">89.6%</p>
            </div>

            {/* 10th */}
            <div className="p-6 rounded-2xl bg-white/70 backdrop-blur-xl border border-gray-200 shadow-sm hover:shadow-xl transition-all">
              <h3 className="text-xl font-bold text-gray-900">Secondary</h3>
              <p className="text-gray-600 mt-1">GHSS Garh Dhamma • 2019</p>
              <p className="text-gray-800 font-semibold mt-3 text-lg">84.2%</p>
            </div>
          </div>
        </div>

        {/* CERTIFICATIONS SECTION */}
        <div>
          <h2 className="text-3xl font-semibold text-gray-900 flex items-center gap-3 mb-8">
            <Award className="w-8 h-8 text-gray-800" /> Certifications
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "Blockchain & Applications — Great Learning",
              "Prompt Engineering — Great Learning",
              "Python Programming — Great Learning",
              "Cloud Fundamentals — Skill Camp",
            ].map((cert, index) => (
              <div
                key={index}
                className="p-5 rounded-xl bg-white/70 backdrop-blur-lg border border-gray-200 shadow-sm hover:shadow-lg transition-all flex items-center gap-4"
              >
                <Award className="w-6 h-6 text-gray-700" />
                <span className="text-gray-800 font-medium">{cert}</span>
              </div>
            ))}
          </div>
        </div>

        {/* BACK BUTTON */}
        <div className="text-center pt-10">
          <a
            href="/"
            className="px-8 py-3.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 shadow-lg transition-all"
          >
            ← Back to Home
          </a>
        </div>
      </div>
    </section>
  );
}

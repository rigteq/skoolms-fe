"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Landmark,
  Users,
  UserCheck,
  BookOpen,
  ClipboardCheck,
  Bell,
  BarChart3,
  ShieldAlert,
  Lock,
  Globe,
  LayoutDashboard
} from "lucide-react";

export default function ExploreFeaturesPage() {
  const categories = [
    {
      title: "School Management",
      icon: <Landmark className="h-6 w-6 text-blue-500" />,
      features: ["School Creation & Setup", "School Administration & Settings"]
    },
    {
      title: "Student Management",
      icon: <Users className="h-6 w-6 text-green-500" />,
      features: ["Student Registration Flow", "Student Records Database", "Student Academic Tracking"]
    },
    {
      title: "Teacher Management",
      icon: <UserCheck className="h-6 w-6 text-orange-500" />,
      features: ["Teacher Profile Creation", "Subject & Class Assignment"]
    },
    {
      title: "Class Management",
      icon: <BookOpen className="h-6 w-6 text-purple-500" />,
      features: ["Class Creation & Years", "Class Allocation & Teachers"]
    },
    {
      title: "Attendance Management",
      icon: <ClipboardCheck className="h-6 w-6 text-teal-500" />,
      features: ["Daily Student Attendance Logs", "Teacher Duty Verification", "Attendance Analytics"]
    },
    {
      title: "Notifications System",
      icon: <Bell className="h-6 w-6 text-yellow-500" />,
      features: ["Centralized Toast Notifications", "System Alert Triggers"]
    },
    {
      title: "Reports & Analytics",
      icon: <BarChart3 className="h-6 w-6 text-indigo-500" />,
      features: ["Student Performance Insights", "Interactive Report Charts"]
    },
    {
      title: "Role Based Access (RBAC)",
      icon: <ShieldAlert className="h-6 w-6 text-red-500" />,
      features: ["Super Admin Security Gate", "School Admin Control Panel", "Teacher & Student Dashboards"]
    },
    {
      title: "Security Features",
      icon: <Lock className="h-6 w-6 text-pink-500" />,
      features: ["Stateless JWT Session Verification", "Password Salt & Cryptographic Hashing"]
    },
    {
      title: "Multi School Support",
      icon: <Globe className="h-6 w-6 text-cyan-500" />,
      features: ["Multi-Tenant Architecture Isolation", "Isolated Databases & Schools Subsystems"]
    },
    {
      title: "Dashboard Features",
      icon: <LayoutDashboard className="h-6 w-6 text-emerald-500" />,
      features: ["Global Statistics Count Counters", "Quick Action Link Integrations"]
    }
  ];

  return (
    <div className="min-h-screen bg-[#f3f7fb] py-12 px-6 font-sans relative">
      {/* Decorative Blob Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#e1edf7] rounded-full mix-blend-multiply filter blur-3xl opacity-70 pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[-10%] w-[400px] h-[400px] bg-[#d7e8f4] rounded-full mix-blend-multiply filter blur-3xl opacity-70 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-slate-200/80 shadow-sm">
          <Image src="/skoolms.png" alt="skoolms.in" width={160} height={40} className="object-contain w-auto h-auto" priority />
          
          <Link
            href="/"
            className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Login
          </Link>
        </div>

        {/* Hero Section */}
        <div className="text-center py-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight">
            Explore Platform Features
          </h1>
          <p className="text-slate-500 text-sm mt-3 max-w-2xl mx-auto leading-relaxed">
            Discover the comprehensive suite of automation modules that run SkoolMS. From multi-tenant school onboarding to role-based access gates and academic tracking.
          </p>
        </div>

        {/* Grid Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-slate-300 transition-all group flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="p-3 bg-slate-50 rounded-xl w-fit group-hover:scale-105 transition-transform border border-slate-100 shadow-inner">
                  {cat.icon}
                </div>
                <h3 className="font-extrabold text-base text-slate-800 tracking-tight">{cat.title}</h3>
                
                <ul className="space-y-2 mt-4">
                  {cat.features.map((feat, fIdx) => (
                    <li key={fIdx} className="text-xs text-slate-600 font-medium flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#4CAF50] rounded-full flex-shrink-0"></span>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Footer info */}
        <div className="text-center text-slate-400 text-[10px] font-bold tracking-wider uppercase pt-6">
          SkoolMS Platform Services &copy; 2026. All rights reserved.
        </div>
      </div>
    </div>
  );
}

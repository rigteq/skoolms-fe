"use client";
import React, { useEffect, useState } from "react";
import Sidebar from "./_components/Sidebar";
import Header from "./_components/Header";
import { useRouter } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("userData");
    if (!token || !userData) {
      router.push("/");
      return;
    }
    try {
      const user = JSON.parse(userData);
      if (user.role?.toLowerCase() !== "admin") {
        router.push("/");
        return;
      }
      setAuthorized(true);
    } catch (e) {
      router.push("/");
    }
  }, [router]);

  if (!authorized) {
    return null;
  }

  return (
    <div className="flex h-screen bg-[#F3F7FA] font-sans overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex flex-shrink-0">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
            onClick={() => setMobileSidebarOpen(false)}
          />
          {/* Sidebar container */}
          <div className="relative flex w-64 max-w-xs flex-1 flex-col bg-white">
            <div className="absolute right-2 top-2 p-1.5 text-slate-500 hover:text-slate-900 z-10" onClick={() => setMobileSidebarOpen(false)}>
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <Sidebar closeMobileSidebar={() => setMobileSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Shared Header */}
        <Header onMenuClick={() => setMobileSidebarOpen(true)} />

        {/* Dynamic Content */}
        <div className="flex-1 overflow-auto bg-[#F3F7FA] p-4 md:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}

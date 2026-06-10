"use client";
import React, { useEffect, useState } from "react";
import Sidebar from "./_components/Sidebar";
import Header from "./_components/Header";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";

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
    } catch {
      router.push("/");
    }
  }, [router]);

  useEffect(() => {
    if (mobileSidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileSidebarOpen]);

  if (!authorized) return null;

  return (
    <div className="flex h-screen bg-[#F3F7FA] font-sans overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex flex-shrink-0">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-300 ${mobileSidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        style={{ backgroundColor: "rgba(15,23,42,0.5)", backdropFilter: "blur(2px)" }}
        onClick={() => setMobileSidebarOpen(false)}
      />

      {/* Mobile Sidebar Drawer */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-[280px] max-w-[85vw] bg-white shadow-2xl lg:hidden flex flex-col transition-transform duration-300 ease-in-out ${mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <button
          onClick={() => setMobileSidebarOpen(false)}
          className="absolute right-3 top-3 p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg z-10 cursor-pointer transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
        <Sidebar closeMobileSidebar={() => setMobileSidebarOpen(false)} />
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header onMenuClick={() => setMobileSidebarOpen(true)} />
        <div className="flex-1 overflow-auto bg-[#F3F7FA] p-4 md:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}

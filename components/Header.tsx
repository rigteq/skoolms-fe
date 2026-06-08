"use client";
import React, { useState, useEffect, useRef } from "react";
import { Search, Bell, X } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Header() {

  const [searchQuery, setSearchQuery] = useState("");
  const [allData, setAllData] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const router = useRouter();
  const [search, setSearch] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfile(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (!query) {
      setShowResults(false);
      return;
    }

    setShowResults(true);

    if (allData.length === 0 && !isSearching) {
      setIsSearching(true);
      try {
        const token = localStorage.getItem("token");

        const [studentsRes, teachersRes] = await Promise.all([
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/students`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/teachers`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        let students = [];
        if (studentsRes.ok) students = await studentsRes.json();
        if (students.data) students = students.data;

        let teachers = [];
        if (teachersRes.ok) teachers = await teachersRes.json();
        if (teachers.data) teachers = teachers.data;
        else if (teachers.teachers) teachers = teachers.teachers;

        const combined = [
          ...(Array.isArray(students)
            ? students.map((s) => ({ ...s, type: "Student" }))
            : []),
          ...(Array.isArray(teachers)
            ? teachers.map((t) => ({ ...t, type: "Teacher" }))
            : []),
        ];

        setAllData(combined);
      } catch (err) {
        console.error(err);
      } finally {
        setIsSearching(false);
      }
    }
  };

  const filteredResults = allData.filter((item) =>
    item.full_name?.toLowerCase().includes(searchQuery.toLowerCase())
  );


  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/");
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-10 sticky top-0">
      {/* Search */}
      <div className="flex items-center w-96 relative group">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 group-focus-within:text-[#4CAF50] transition-colors" />
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearch}
          onFocus={() => {
            if (searchQuery) setShowResults(true);
          }}
          placeholder="Search student, teacher..."
          className="w-full pl-10 pr-4 py-2 bg-slate-100 rounded-full text-sm focus:bg-white focus:border-[#4CAF50] focus:ring-2 focus:ring-[#4CAF50]/20 outline-none transition-all"
        />
      </div>

      {/* Right Side */}
      <div className="flex items-center space-x-6">
        {/* Notification */}
        <button
          onClick={() => {
            setShowToast(true);
            setTimeout(() => setShowToast(false), 3000);
          }}
          className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="cursor-pointer px-4 py-1.5 rounded-full bg-gradient-to-tr from-[#4CAF50] to-[#2E7D32] text-white flex items-center justify-center font-bold text-sm shadow-md hover:shadow-lg transition-all"
          >
            SuperAdmin
          </button>

          {showProfile && (
            <div className="absolute right-0 mt-3 w-48 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-20 overflow-hidden">
              <button
                onClick={() => {
                  setShowProfile(false);
                  router.push("/superadmin/profile");
                }}
                className="block w-full text-left px-5 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors font-medium"
              >
                My Profile
              </button>
              <div className="border-t border-slate-100 my-1"></div>
              <button
                onClick={handleLogout}
                className="block w-full text-left px-5 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors font-semibold"
              >
                Sign Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-8 right-8 z-[60] bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-right duration-500 border border-slate-800">
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center flex-shrink-0">
            <Bell className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <p className="font-bold text-sm leading-tight text-white">Notifications</p>
            <p className="text-slate-400 text-xs mt-0.5">No new notifications</p>
          </div>
          <button
            onClick={() => setShowToast(false)}
            className="text-slate-500 hover:text-white transition-colors ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}

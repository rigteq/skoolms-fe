"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  BookOpen,
  GraduationCap,
  UserPlus,
  ClipboardCheck,
  FileText,
  Calendar,
  DollarSign,
  BarChart3,
  Settings,
  Menu,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", href: "/superadmin", icon: LayoutDashboard },
  { name: "Schools", href: "/superadmin/schools", icon: Users },
  { name: "Admins", href: "/superadmin/admins", icon: ShieldCheck },
  { name: "Teachers", href: "/superadmin/teachers", icon: Users },
  { name: "Classes", href: "/superadmin/classes", icon: BookOpen },
  { name: "Students", href: "/superadmin/students", icon: GraduationCap },
  { name: "Admissions", href: "/superadmin/admissions", icon: UserPlus },
  { name: "Attendance", href: "/superadmin/attendance", icon: ClipboardCheck },
  { name: "Exams", href: "/superadmin/exams", icon: FileText },
  { name: "Timetable", href: "/superadmin/timetable", icon: Calendar },
  { name: "Fees", href: "/superadmin/fees", icon: DollarSign },
  { name: "Reports", href: "/superadmin/reports", icon: BarChart3 },
  { name: "Settings", href: "/superadmin/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const isActive = (href: string) => {
    if (pathname === href) return true;
    if (href !== "/superadmin" && pathname.startsWith(href)) return true;
    return false;
  };
  return (
    <aside
      className={`${
        collapsed ? "w-20" : "w-64"
      } bg-white border-r border-slate-200 flex flex-col h-screen overflow-hidden transition-all duration-300`}
    >
      {/* Top Section */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-100">
        {!collapsed && (
          <Image
            src="/skoolms.png"
            alt="Logo"
            width={110}
            height={30}
            className="object-contain"
            priority
          />
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-md hover:bg-slate-100 transition"
        >
          <Menu className="w-5 h-5 text-slate-600" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const active = isActive(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center ${
                collapsed ? "justify-center px-0" : "px-4"
              } py-3 rounded-lg font-medium transition-all duration-200 ${
                active
                  ? "bg-[#4CAF50]/10 text-[#4CAF50] shadow-sm ring-1 ring-[#4CAF50]/10"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Icon
                className={`w-5 h-5 ${
                  collapsed ? "" : "mr-3"
                } transition-colors ${
                  active ? "text-[#4CAF50]" : "text-slate-400"
                }`}
              />

              {!collapsed && item.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  Landmark,
  User,
  Mail,
  Lock,
  Phone,
  Calendar,
  MapPin,
  Eye,
  EyeOff,
  Loader2,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Form Fields State
  const [schoolName, setSchoolName] = useState("");
  const [schoolEmail, setSchoolEmail] = useState("");
  const [adminName, setAdminName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [currentAddress, setCurrentAddress] = useState("");
  const [permanentAddress, setPermanentAddress] = useState("");
  const [sameAddress, setSameAddress] = useState(false);

  const handleSameAddressToggle = (checked: boolean) => {
    setSameAddress(checked);
    if (checked) {
      setPermanentAddress(currentAddress);
    } else {
      setPermanentAddress("");
    }
  };

  const handleCurrentAddressChange = (val: string) => {
    setCurrentAddress(val);
    if (sameAddress) {
      setPermanentAddress(val);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validations
    if (!schoolName.trim()) {
      toast.error("Please enter your school name.");
      return;
    }
    if (!adminName.trim()) {
      toast.error("Please enter the administrator name.");
      return;
    }
    if (!adminEmail.trim()) {
      toast.error("Please enter the administrator email.");
      return;
    }
    if (!password || password.length < 8) {
      toast.error("Password must be at least 8 characters long.");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: adminName,
        email: adminEmail,
        password,
        dob: dob || undefined,
        phone: phone || undefined,
        current_address: currentAddress || undefined,
        permanent_address: permanentAddress || undefined,
        role_name: "Admin", // Automatically Admin of their own school
        school_name: schoolName,
        school_email: schoolEmail || adminEmail, // Default to admin email if not provided
      };

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        toast.success("School registered and Admin account created successfully!");
        
        // Log user in automatically using /login
        const loginResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: adminEmail, password }),
        });

        if (loginResponse.ok) {
          const loginData = await loginResponse.json();
          localStorage.setItem("token", loginData.token);
          localStorage.setItem("userData", JSON.stringify(loginData.user || loginData));
          router.push("/admin");
        } else {
          router.push("/");
        }
      } else {
        throw new Error(data.error || data.message || "Signup failed");
      }
    } catch (err: any) {
      toast.error(err.message || "An unexpected error occurred during signup.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full relative flex flex-col justify-center items-center bg-[#f3f7fb] py-12 px-4 font-sans">
      {/* Decorative Blob Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#e1edf7] rounded-full mix-blend-multiply filter blur-3xl opacity-70 pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[-10%] w-[400px] h-[400px] bg-[#d7e8f4] rounded-full mix-blend-multiply filter blur-3xl opacity-70 pointer-events-none"></div>

      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8 relative z-20 border border-slate-100/80">
        <div className="flex flex-col items-center mb-8">
          <Image src="/skoolms.png" alt="skoolms.in" width={180} height={45} className="object-contain w-auto h-auto" priority />
          <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight mt-4">Register Your Institution</h2>
          <p className="text-slate-500 text-xs mt-1 text-center max-w-md">
            Initialize your school management environment. Setup your school and primary administrator login in a single step.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* SECTION 1: School Details */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#3b71ca] flex items-center gap-1.5 pb-2 border-b border-slate-100">
              <Landmark className="h-4 w-4" /> 1. School Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="school-name" className="text-xs font-semibold text-slate-700 ml-1">School Name *</label>
                <input
                  type="text"
                  id="school-name"
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent transition-all placeholder:text-slate-400 text-xs shadow-sm hover:border-slate-300"
                  placeholder="Ex. Alpha International School"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="school-email" className="text-xs font-semibold text-slate-700 ml-1">School Email Address</label>
                <input
                  type="email"
                  id="school-email"
                  value={schoolEmail}
                  onChange={(e) => setSchoolEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent transition-all placeholder:text-slate-400 text-xs shadow-sm hover:border-slate-300"
                  placeholder="Ex. office@alphaschool.com"
                />
              </div>
            </div>
          </div>

          {/* SECTION 2: Admin Details */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#3b71ca] flex items-center gap-1.5 pb-2 border-b border-slate-100">
              <User className="h-4 w-4" /> 2. Administrative Account
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="admin-name" className="text-xs font-semibold text-slate-700 ml-1">Admin Full Name *</label>
                <input
                  type="text"
                  id="admin-name"
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent transition-all placeholder:text-slate-400 text-xs shadow-sm hover:border-slate-300"
                  placeholder="Ex. Sarah Jenkins"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="admin-email" className="text-xs font-semibold text-slate-700 ml-1">Admin Email *</label>
                <input
                  type="email"
                  id="admin-email"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent transition-all placeholder:text-slate-400 text-xs shadow-sm hover:border-slate-300"
                  placeholder="Ex. sarah.admin@alphaschool.com"
                  required
                />
              </div>

              <div className="space-y-1.5 relative">
                <label htmlFor="admin-pass" className="text-xs font-semibold text-slate-700 ml-1">Password *</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="admin-pass"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-2.5 pr-11 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent transition-all placeholder:text-slate-400 text-xs shadow-sm hover:border-slate-300"
                    placeholder="Min. 8 characters"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors focus:outline-none cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="admin-phone" className="text-xs font-semibold text-slate-700 ml-1">Phone Number</label>
                <input
                  type="tel"
                  id="admin-phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent transition-all placeholder:text-slate-400 text-xs shadow-sm hover:border-slate-300"
                  placeholder="Ex. +1 (555) 019-2834"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="admin-dob" className="text-xs font-semibold text-slate-700 ml-1">Date of Birth</label>
                <input
                  type="date"
                  id="admin-dob"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent transition-all text-xs shadow-sm hover:border-slate-300 text-slate-600"
                />
              </div>
            </div>
          </div>

          {/* SECTION 3: Address Info */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#3b71ca] flex items-center gap-1.5 pb-2 border-b border-slate-100">
              <MapPin className="h-4 w-4" /> 3. Address Information
            </h3>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="current-address" className="text-xs font-semibold text-slate-700 ml-1">Current Address</label>
                <textarea
                  id="current-address"
                  rows={2}
                  value={currentAddress}
                  onChange={(e) => handleCurrentAddressChange(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent transition-all placeholder:text-slate-400 text-xs shadow-sm hover:border-slate-300"
                  placeholder="Street Address, City, State, ZIP"
                />
              </div>

              <div className="flex items-center ml-1">
                <input
                  type="checkbox"
                  id="same-address"
                  checked={sameAddress}
                  onChange={(e) => handleSameAddressToggle(e.target.checked)}
                  className="w-4 h-4 rounded text-[#4CAF50] bg-slate-100 border-slate-300 focus:ring-[#4CAF50] focus:ring-opacity-25"
                />
                <label htmlFor="same-address" className="ml-2 text-xs font-semibold text-slate-600 cursor-pointer">
                  Permanent address is same as current address
                </label>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="permanent-address" className="text-xs font-semibold text-slate-700 ml-1">Permanent Address</label>
                <textarea
                  id="permanent-address"
                  rows={2}
                  disabled={sameAddress}
                  value={permanentAddress}
                  onChange={(e) => setPermanentAddress(e.target.value)}
                  className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent transition-all placeholder:text-slate-400 text-xs shadow-sm ${
                    sameAddress ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed" : "bg-slate-50 border-slate-200 hover:border-slate-300"
                  }`}
                  placeholder="Street Address, City, State, ZIP"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:flex-1 py-3.5 bg-gradient-to-r from-[#50b155] to-[#4caf50] hover:to-[#43a047] text-white font-bold text-xs rounded-xl shadow-lg shadow-green-500/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-green-500/35 flex justify-center items-center gap-2 cursor-pointer disabled:opacity-75"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Initializing Sandbox Environment...
                </>
              ) : (
                <>
                  Complete SaaS Onboarding <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-3.5 text-center bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all"
            >
              Cancel
            </Link>
          </div>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center text-xs text-slate-500">
          Already have an account?{" "}
          <Link href="/" className="font-bold text-[#3b71ca] hover:underline hover:text-[#2a5298] transition-colors">
            Login here
          </Link>
        </div>
      </div>
    </div>
  );
}

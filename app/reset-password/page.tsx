"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import toast from "react-hot-toast";
import { Key, CheckCircle, ArrowLeft, Eye, EyeOff, Loader2 } from "lucide-react";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  if (!email) {
    return (
      <div className="text-center py-6">
        <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-red-100 animate-pulse">
          <Key className="h-8 w-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-800">Missing Email Parameter</h2>
        <p className="text-slate-500 text-sm mt-2 max-w-sm mx-auto leading-relaxed">
          The email address for the password reset request is missing. Please request a reset from the login page.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md transition-all"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Login
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      toast.error("Please fill in all password fields.");
      return;
    }

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess(true);
        toast.success("Password reset successful!");
        setTimeout(() => {
          router.push("/");
        }, 3000);
      } else {
        throw new Error(data.message || "Failed to reset password.");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-6 animate-fade-in">
        <div className="w-16 h-16 bg-green-50 text-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-green-100 shadow-sm">
          <CheckCircle className="h-8 w-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-800">Password Reset Completed</h2>
        <p className="text-slate-500 text-sm mt-2 max-w-sm mx-auto leading-relaxed">
          Your account credentials have been updated successfully. Redirecting you to the login page shortly...
        </p>
        <div className="mt-6 flex justify-center">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold">
            <Loader2 className="h-4 w-4 animate-spin text-green-500" /> Auto-redirecting
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mb-6">
        <div className="w-12 h-12 rounded-xl bg-[#3b71ca]/5 text-[#3b71ca] flex items-center justify-center mb-4 border border-[#3b71ca]/10">
          <Key className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">Set New Password</h2>
        <p className="text-slate-500 text-xs mt-1.5 leading-relaxed">
          Provide a strong, secure password of at least 8 characters for <span className="font-semibold text-slate-700">{email}</span>.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Password */}
        <div className="space-y-1.5 relative">
          <label htmlFor="pass" className="text-xs font-semibold text-slate-700 ml-1">New Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="pass"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 pr-11 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all placeholder:text-slate-400 text-xs shadow-sm hover:border-slate-300"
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

        {/* Confirm Password */}
        <div className="space-y-1.5 relative">
          <label htmlFor="confirm-pass" className="text-xs font-semibold text-slate-700 ml-1">Confirm Password</label>
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              id="confirm-pass"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-2.5 pr-11 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all placeholder:text-slate-400 text-xs shadow-sm hover:border-slate-300"
              placeholder="Verify password"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors focus:outline-none cursor-pointer"
            >
              {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-gradient-to-r from-[#50b155] to-[#4caf50] hover:to-[#43a047] text-white font-bold text-xs rounded-xl shadow-lg shadow-green-500/20 transition-all hover:shadow-xl hover:shadow-green-500/35 flex justify-center items-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Updating Password...
            </>
          ) : "Update Password"}
        </button>

        <div className="text-center pt-2">
          <Link
            href="/"
            className="text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors inline-flex items-center gap-1"
          >
            Cancel & Return to Login
          </Link>
        </div>
      </form>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen w-full relative flex flex-col justify-center items-center bg-[#f3f7fb] p-4 font-sans">
      {/* Decorative Blob Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#e1edf7] rounded-full mix-blend-multiply filter blur-3xl opacity-70 pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[-10%] w-[400px] h-[400px] bg-[#d7e8f4] rounded-full mix-blend-multiply filter blur-3xl opacity-70 pointer-events-none"></div>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 relative z-20 border border-slate-100/80">
        <div className="flex justify-center mb-6">
          <Image src="/skoolms.png" alt="skoolms.in" width={180} height={45} className="object-contain w-auto h-auto" priority />
        </div>

        <Suspense fallback={
          <div className="text-center py-10 flex flex-col items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-green-500 mb-2" />
            <span className="text-xs text-slate-500 font-semibold">Loading Reset Request...</span>
          </div>
        }>
          <ResetPasswordForm />
        </Suspense>
      </div>
    </div>
  );
}

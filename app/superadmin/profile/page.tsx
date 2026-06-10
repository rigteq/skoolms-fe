"use client";

import { useEffect, useState } from "react";
import { User, Mail, Shield, Calendar, Clock, Loader2, Edit, Save, X, Phone, MapPin } from "lucide-react";
import toast from "react-hot-toast";

export default function SuperadminProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  
  // Edit Form Fields State
  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState("");
  const [currentAddress, setCurrentAddress] = useState("");
  const [permanentAddress, setPermanentAddress] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("No authorization token found");
      }

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Failed to load profile details");
      }

      const data = await res.json();
      if (data.success) {
        setProfile(data.user);
        setFullName(data.user.full_name || "");
        setDob(data.user.dob ? data.user.dob.substring(0, 10) : "");
        setPhone(data.user.phone || "");
        setCurrentAddress(data.user.current_address || "");
        setPermanentAddress(data.user.permanent_address || "");
      } else {
        throw new Error(data.message || "Failed to fetch profile");
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Error fetching profile information.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleSave = async () => {
    setSubmitting(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/me`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          full_name: fullName,
          dob: dob || null,
          phone: phone || null,
          current_address: currentAddress || null,
          permanent_address: permanentAddress || null,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || data.error || "Failed to update profile");
      }

      toast.success("Profile updated successfully!");
      setIsEditing(false);
      fetchProfile();
    } catch (err: any) {
      toast.error(err.message || "Failed to update profile");
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-[#4CAF50]" />
        <p className="text-slate-500 font-semibold text-sm">Retrieving profile...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="p-8 text-center">
        <p className="text-red-500 font-bold">Failed to load profile information.</p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-4xl mx-auto space-y-6 md:space-y-8">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">My Profile</h1>
          <p className="text-slate-500 text-sm mt-1 font-medium">
            View and manage your account details and security settings.
          </p>
        </div>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-950 text-white rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors shadow-sm cursor-pointer w-full sm:w-auto justify-center sm:justify-start"
          >
            <Edit className="w-4 h-4" /> Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(false)}
              className="flex items-center gap-2 px-4 py-2 border border-slate-200 text-slate-700 bg-white rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" /> Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={submitting}
              className="flex items-center gap-2 px-4 py-2 bg-[#4CAF50] text-white rounded-xl text-sm font-semibold hover:bg-green-600 transition-colors shadow-sm disabled:opacity-50 cursor-pointer"
            >
              {submitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              Save Changes
            </button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-slate-150 shadow-sm overflow-hidden">
        {/* Banner */}
        <div className="h-32 bg-gradient-to-r from-[#4CAF50] to-[#2E7D32]"></div>

        {/* Profile Card Header */}
        <div className="px-8 pb-8 relative">
          <div className="absolute -top-16 left-8 w-24 h-24 rounded-2xl bg-gradient-to-tr from-[#4CAF50] to-[#2E7D32] border-4 border-white shadow flex items-center justify-center text-white">
            <User className="w-12 h-12" />
          </div>

          <div className="pt-12">
            <h2 className="text-2xl font-black text-slate-800">{profile.full_name || "N/A"}</h2>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="px-2.5 py-0.5 text-xs font-bold bg-[#4CAF50]/15 text-[#4CAF50] rounded-full border border-[#4CAF50]/10 flex items-center gap-1">
                <Shield className="w-3 h-3" />
                {profile.role_name}
              </span>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 pt-8 border-t border-slate-100">
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" /> Full Name
                </span>
                {isEditing ? (
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-1 w-full px-3 py-2 border rounded-xl text-sm focus:outline-none focus:border-[#4CAF50]"
                  />
                ) : (
                  <p className="text-sm font-semibold text-slate-700 mt-1">{profile.full_name || "N/A"}</p>
                )}
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" /> Email Address
                </span>
                <p className="text-sm font-semibold text-slate-500 mt-1">{profile.email || "N/A"}</p>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" /> Phone Number
                </span>
                {isEditing ? (
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1 w-full px-3 py-2 border rounded-xl text-sm focus:outline-none focus:border-[#4CAF50]"
                  />
                ) : (
                  <p className="text-sm font-semibold text-slate-700 mt-1">{profile.phone || "N/A"}</p>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> Date of Birth
                </span>
                {isEditing ? (
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="mt-1 w-full px-3 py-2 border rounded-xl text-sm focus:outline-none focus:border-[#4CAF50]"
                  />
                ) : (
                  <p className="text-sm font-semibold text-slate-700 mt-1">{formatDate(profile.dob)}</p>
                )}
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> Current Address
                </span>
                {isEditing ? (
                  <textarea
                    value={currentAddress}
                    onChange={(e) => setCurrentAddress(e.target.value)}
                    className="mt-1 w-full px-3 py-2 border rounded-xl text-sm focus:outline-none focus:border-[#4CAF50] min-h-[60px]"
                  />
                ) : (
                  <p className="text-sm font-semibold text-slate-700 mt-1">{profile.current_address || "N/A"}</p>
                )}
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> Permanent Address
                </span>
                {isEditing ? (
                  <textarea
                    value={permanentAddress}
                    onChange={(e) => setPermanentAddress(e.target.value)}
                    className="mt-1 w-full px-3 py-2 border rounded-xl text-sm focus:outline-none focus:border-[#4CAF50] min-h-[60px]"
                  />
                ) : (
                  <p className="text-sm font-semibold text-slate-700 mt-1">{profile.permanent_address || "N/A"}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

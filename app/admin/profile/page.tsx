"use client";

import { useEffect, useState } from "react";
import { User, Mail, Shield, Calendar, Clock, Landmark, Phone, MapPin, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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

    fetchProfile();
  }, []);

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-[#3b71ca]" />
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
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Account Profile</h1>
        <p className="text-slate-500 text-sm mt-1 font-medium">
          Manage and view your school administrator profiles and institutional credentials.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-150 shadow-sm overflow-hidden">
        {/* Banner */}
        <div className="h-32 bg-gradient-to-r from-[#3b71ca] to-[#2a5298]"></div>

        {/* Profile Details Section */}
        <div className="px-8 pb-8 relative">
          <div className="absolute -top-16 left-8 w-24 h-24 rounded-2xl bg-gradient-to-tr from-[#3b71ca] to-[#2a5298] border-4 border-white shadow flex items-center justify-center text-white">
            <User className="w-12 h-12" />
          </div>

          <div className="pt-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="text-2xl font-black text-slate-800">{profile.full_name || "N/A"}</h2>
              <div className="flex items-center gap-2 mt-1.5">
                <span className="px-2.5 py-0.5 text-xs font-bold bg-[#3b71ca]/15 text-[#3b71ca] rounded-full border border-[#3b71ca]/10 flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  {profile.role_name}
                </span>
                {profile.school_name && (
                  <span className="px-2.5 py-0.5 text-xs font-bold bg-slate-100 text-slate-600 rounded-full border border-slate-200 flex items-center gap-1">
                    <Landmark className="w-3 h-3" />
                    {profile.school_name}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 pt-8 border-t border-slate-100">
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" /> Full Name
                </span>
                <p className="text-sm font-semibold text-slate-700 mt-1">{profile.full_name || "N/A"}</p>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" /> Email Address
                </span>
                <p className="text-sm font-semibold text-slate-700 mt-1">{profile.email || "N/A"}</p>
              </div>

              {profile.phone && (
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" /> Contact Phone
                  </span>
                  <p className="text-sm font-semibold text-slate-700 mt-1">{profile.phone}</p>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> Date Created
                </span>
                <p className="text-sm font-semibold text-slate-700 mt-1">{formatDate(profile.created_at)}</p>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> Last Updated
                </span>
                <p className="text-sm font-semibold text-slate-700 mt-1">{formatDate(profile.updated_at)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* School Information Card */}
      {profile.school_name && (
        <div className="bg-white rounded-2xl border border-slate-150 shadow-sm p-8 space-y-6">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2 pb-3 border-b">
            <Landmark className="w-4 h-4 text-[#3b71ca]" /> School Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Landmark className="w-3.5 h-3.5" /> School Name
                </span>
                <p className="text-sm font-semibold text-slate-700 mt-1">{profile.school_name || "N/A"}</p>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" /> School Email
                </span>
                <p className="text-sm font-semibold text-slate-700 mt-1">{profile.school_email || "N/A"}</p>
              </div>
            </div>

            <div className="space-y-6">
              {profile.school_phone && (
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" /> School Phone
                  </span>
                  <p className="text-sm font-semibold text-slate-700 mt-1">{profile.school_phone}</p>
                </div>
              )}

              {profile.school_address && (
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> School Address
                  </span>
                  <p className="text-sm font-semibold text-slate-700 mt-1 leading-relaxed">{profile.school_address}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { Plus } from "lucide-react";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

type ClassType = {
  id: string;
  class_name: string;
};

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
};

export default function AddStudentModal({ isOpen, onClose, onSuccess }: Props) {
  const [classes, setClasses] = useState<ClassType[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const [addFormData, setAddFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    dob: "",
    parent_name: "",
    parent_phone: "",
    current_address: "",
    permanent_address: "",
    class_id: "",
  });

  const fetchClasses = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/classes`,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      if (!res.ok) throw new Error();

      const data = await res.json();
      setClasses(data?.data || []);
    } catch {
      setClasses([]);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchClasses();
    }
  }, [isOpen]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setAddFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Authentication failed. Please login again.");
      return;
    }

    setIsProcessing(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/students`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(addFormData),
        },
      );

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          data?.message || data?.error || "Failed to create student",
        );
      }

      toast.success("Student created successfully");

      setAddFormData({
        full_name: "",
        email: "",
        phone: "",
        dob: "",
        parent_name: "",
        parent_phone: "",
        current_address: "",
        permanent_address: "",
        class_id: "",
      });

      onClose();

      // Optional parent refresh
      if (onSuccess) {
        onSuccess();
      }
    } catch (error: any) {
      toast.error(error?.message || "Something went wrong. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity"
        onClick={onClose}
      ></div>

      <div className="relative bg-white w-full sm:max-w-3xl rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col max-h-[90vh] border border-slate-100">
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 shrink-0">
          <div>
            <h2 className="text-xl font-bold text-slate-800 tracking-tight">
              Add New Student
            </h2>
            <p className="text-slate-500 text-xs mt-0.5 font-medium tracking-tight">
              Register a new student
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-white rounded-xl transition-all border border-transparent hover:border-slate-200 shadow-sm"
          >
            <Plus className="w-5 h-5 rotate-45" />
          </button>
        </div>

        <form
          className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-8 custom-scrollbar"
          onSubmit={handleAddStudent}
        >
          {/* Basic Information */}
          <section>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1.5 h-6 bg-[#3b71ca] rounded-full shadow-[0_0_8px_rgba(59,113,202,0.4)]"></div>
              <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest">
                Basic Information
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-tight">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  required
                  type="text"
                  name="full_name"
                  value={addFormData.full_name}
                  onChange={handleChange}
                  placeholder="e.g. Michael Scott"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:ring-4 focus:ring-[#3b71ca]/10 focus:border-[#3b71ca] outline-none transition-all placeholder:text-slate-400 font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-tight">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  name="email"
                  value={addFormData.email}
                  onChange={handleChange}
                  placeholder="e.g. michael@student.edu"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:ring-4 focus:ring-[#3b71ca]/10 focus:border-[#3b71ca] outline-none transition-all placeholder:text-slate-400 font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-tight">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  required
                  name="phone"
                  value={addFormData.phone}
                  onChange={handleChange}
                  type="tel"
                  placeholder="e.g. +1 234-567-890"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:ring-4 focus:ring-[#3b71ca]/10 focus:border-[#3b71ca] outline-none transition-all placeholder:text-slate-400 font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-tight">
                  Date of Birth
                </label>
                <input
                  type="date"
                  name="dob"
                  value={addFormData.dob}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:ring-4 focus:ring-[#3b71ca]/10 focus:border-[#3b71ca] outline-none transition-all text-slate-700 font-bold cursor-pointer"
                />
              </div>
            </div>
          </section>

          {/* Academic & Parent Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <section>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1.5 h-6 bg-[#3b71ca] rounded-full shadow-[0_0_8px_rgba(59,113,202,0.4)]"></div>
                <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest">
                  Academic
                </h3>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-tight">
                  Assigned Class <span className="text-red-500">*</span>
                </label>
                <select
                  name="class_id"
                  value={addFormData.class_id}
                  onChange={handleChange}
                  className="w-full sm:w-auto px-4 py-2.5 border border-slate-200 text-slate-600 rounded-xl bg-white text-sm font-bold outline-none focus:border-[#3b71ca] cursor-pointer"
                >
                  <option value="">Select Class</option>

                  {classes.map((cls) => (
                    <option key={cls.id} value={cls.id}>
                      {cls.class_name}
                    </option>
                  ))}
                </select>
              </div>
            </section>
            <section>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1.5 h-6 bg-[#3b71ca] rounded-full shadow-[0_0_8px_rgba(59,113,202,0.4)]"></div>
                <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest">
                  Parent Info
                </h3>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-tight">
                    Parent Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    required
                    type="text"
                    name="parent_name"
                    value={addFormData.parent_name}
                    onChange={handleChange}
                    placeholder="e.g. Robert Scott"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:ring-4 focus:ring-[#3b71ca]/10 focus:border-[#3b71ca] outline-none transition-all placeholder:text-slate-400 font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-tight">
                    Parent Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    required
                    type="tel"
                    name="parent_phone"
                    value={addFormData.parent_phone}
                    onChange={handleChange}
                    placeholder="e.g. +1 987-654-321"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:ring-4 focus:ring-[#3b71ca]/10 focus:border-[#3b71ca] outline-none transition-all placeholder:text-slate-400 font-medium"
                  />
                </div>
              </div>
            </section>
          </div>

          {/* Address Details */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-6 bg-[#3b71ca] rounded-full shadow-[0_0_8px_rgba(59,113,202,0.4)]"></div>
                <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest">
                  Address Details
                </h3>
              </div>
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-slate-300 text-[#3b71ca] focus:ring-[#3b71ca]/20 cursor-pointer"
                />
                <span className="text-[10px] font-extrabold text-slate-500 group-hover:text-slate-700 transition-colors uppercase tracking-tight">
                  Same as Current
                </span>
              </label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-tight">
                  Current Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  name="current_address"
                  value={addFormData.current_address}
                  onChange={handleChange}
                  placeholder="Full street address..."
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:ring-4 focus:ring-[#3b71ca]/10 focus:border-[#3b71ca] outline-none transition-all resize-none font-medium placeholder:text-slate-400"
                ></textarea>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-tight">
                  Permanent Address
                </label>
                <textarea
                  rows={3}
                  name="permanent_address"
                  value={addFormData.permanent_address}
                  onChange={handleChange}
                  placeholder="Full street address..."
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:ring-4 focus:ring-[#3b71ca]/10 focus:border-[#3b71ca] outline-none transition-all resize-none font-medium placeholder:text-slate-400"
                ></textarea>
              </div>
            </div>
          </section>

          <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row sm:justify-end gap-3 shrink-0 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 text-slate-500 font-bold text-sm hover:bg-slate-50 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isProcessing}
              className="px-10 py-3 bg-[#3b71ca] text-white font-bold text-sm rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isProcessing && (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white animate-spin rounded-full"></div>
              )}
              {isProcessing ? "Creating" : "Add Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

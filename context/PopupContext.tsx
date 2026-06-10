"use client";

import React, { createContext, useContext, useState } from "react";

type PopupType = "success" | "error" | "info";

interface PopupContextType {
  showPopup: (type: PopupType, message: string, title?: string) => void;
  hidePopup: () => void;
}

const PopupContext = createContext<PopupContextType | undefined>(undefined);

export const usePopup = () => {
  const context = useContext(PopupContext);
  if (!context) {
    throw new Error("usePopup must be used within a PopupProvider");
  }
  return context;
};

export const PopupProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [type, setType] = useState<PopupType>("info");
  const [message, setMessage] = useState("");
  const [title, setTitle] = useState("");

  const showPopup = (type: PopupType, message: string, title?: string) => {
    setType(type);
    setMessage(message);
    setTitle(title || (type === "success" ? "Success" : type === "error" ? "Error" : "Info"));
    setIsOpen(true);
  };

  const hidePopup = () => {
    setIsOpen(false);
  };

  return (
    <PopupContext.Provider value={{ showPopup, hidePopup }}>
      {children}
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm transition-opacity duration-300">
          <div className="w-full max-w-md transform rounded-2xl bg-white p-6 shadow-2xl transition-all duration-300 border border-gray-100 mx-4">
            <div className="flex items-center space-x-3">
              {type === "success" ? (
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              ) : type === "error" ? (
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              )}
              <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
            </div>
            <div className="mt-4">
              <p className="text-sm text-gray-500 leading-relaxed">{message}</p>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={hidePopup}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-200 shadow-sm outline-none bg-gray-950 text-white hover:bg-gray-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </PopupContext.Provider>
  );
};

"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const GetAppContext = createContext({
  isGetAppOpen: false,
  activePlatform: "android",
  openGetApp: () => {},
  closeGetApp: () => {},
  setActivePlatform: () => {},
});

export function GetAppProvider({ children }) {
  const [isGetAppOpen, setIsGetAppOpen] = useState(false);
  const [activePlatform, setActivePlatform] = useState("android");

  const openGetApp = (platform) => {
    if (platform === "android" || platform === "ios") {
      setActivePlatform(platform);
    }
    setIsGetAppOpen(true);
  };

  const closeGetApp = () => {
    setIsGetAppOpen(false);
  };

  // Close on ESC key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isGetAppOpen) {
        closeGetApp();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isGetAppOpen]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isGetAppOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isGetAppOpen]);

  return (
    <GetAppContext.Provider
      value={{
        isGetAppOpen,
        activePlatform,
        openGetApp,
        closeGetApp,
        setActivePlatform,
      }}
    >
      {children}
    </GetAppContext.Provider>
  );
}

export function useGetApp() {
  const context = useContext(GetAppContext);
  if (!context) {
    throw new Error("useGetApp must be used within a GetAppProvider");
  }
  return context;
}

"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

const GetAppContext = createContext(null);

export function GetAppProvider({ children }) {
  const [isGetAppOpen, setIsGetAppOpen] = useState(false);
  const [activePlatform, setActivePlatform] = useState("android");

  const openGetApp = useCallback((platform) => {
    if (platform === "android" || platform === "ios") {
      setActivePlatform(platform);
    }
    setIsGetAppOpen(true);
  }, []);

  const closeGetApp = useCallback(() => {
    setIsGetAppOpen(false);
  }, []);

  const handleSetActivePlatform = useCallback((platform) => {
    if (platform === "android" || platform === "ios") {
      setActivePlatform(platform);
    }
  }, []);

  // Dismiss modal on Escape key
  useEffect(() => {
    if (!isGetAppOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeGetApp();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isGetAppOpen, closeGetApp]);

  // Prevent background scrolling while modal is open
  useEffect(() => {
    document.body.style.overflow = isGetAppOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isGetAppOpen]);

  const value = useMemo(
    () => ({
      isGetAppOpen,
      activePlatform,
      openGetApp,
      closeGetApp,
      setActivePlatform: handleSetActivePlatform,
    }),
    [
      isGetAppOpen,
      activePlatform,
      openGetApp,
      closeGetApp,
      handleSetActivePlatform,
    ],
  );

  return (
    <GetAppContext.Provider value={value}>{children}</GetAppContext.Provider>
  );
}

export function useGetApp() {
  const context = useContext(GetAppContext);
  if (!context) {
    throw new Error("useGetApp must be used within a GetAppProvider");
  }
  return context;
}

import { createContext, useContext, useState, ReactNode } from "react";

export interface LoadingConfig {
  open: boolean;
  message?: string;
  variant?: "default" | "white";
}

interface LoadingContextValue {
  showLoading: (message?: string, variant?: "default" | "white") => void;
  hideLoading: () => void;
}

const LoadingContext = createContext<LoadingContextValue | undefined>(undefined);

export function useLoading() {
  const ctx = useContext(LoadingContext);
  if (!ctx) throw new Error("useLoading must be used within LoadingProvider");
  return ctx;
}

export function LoadingProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState<LoadingConfig>({ open: false });

  const showLoading = (message?: string, variant?: "default" | "white") => {
    setLoading({ open: true, message, variant });
  };
  const hideLoading = () => setLoading({ open: false });

  const LoadingOverlay = require("../components/common/LoadingOverlay/LoadingOverlay").default;
  return (
    <LoadingContext.Provider value={{ showLoading, hideLoading }}>
      {children}
      <LoadingOverlay loading={loading} variant={loading.variant || "default"} />
    </LoadingContext.Provider>
  );
}

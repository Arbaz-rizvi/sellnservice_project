"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { usePathname } from "next/navigation";

interface LoginModalContextType {
  isOpen: boolean;
  redirectUrl: string | null;
  openModal: (redirectUrl?: string) => void;
  closeModal: () => void;
}

const LoginModalContext = createContext<LoginModalContextType | undefined>(undefined);

export function LoginModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null);
  const pathname = usePathname();

  // Close modal when route changes
  useEffect(() => {
    if (isOpen) {
      setIsOpen(false);
      setRedirectUrl(null);
    }
  }, [pathname]);

  const openModal = (url?: string) => {
    if (url) {
      setRedirectUrl(url);
    }
    setIsOpen(true);
  };
  
  const closeModal = () => {
    setIsOpen(false);
    setRedirectUrl(null);
  };

  return (
    <LoginModalContext.Provider value={{ isOpen, redirectUrl, openModal, closeModal }}>
      {children}
    </LoginModalContext.Provider>
  );
}

export function useLoginModal() {
  const context = useContext(LoginModalContext);
  if (context === undefined) {
    throw new Error("useLoginModal must be used within a LoginModalProvider");
  }
  return context;
}

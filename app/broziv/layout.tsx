"use client";

import { useAuth } from "../context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function BrozivLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    if (!loading) {
      // 1. Let people see the login page
      if (pathname === "/broziv/login") {
        setIsAuthorized(true);
        return;
      }

      // 2. THE UPGRADE: Specifically check for the boss's email
      const adminEmail = "typify11@gmail.com"; // <-- YOUR OFFICIAL ADMIN EMAIL

      if (user && user.email === adminEmail) {
        // They are the boss, let them in
        setIsAuthorized(true);
      } else {
        // They are a customer (or logged out), kick them to the login screen
        router.push("/broziv/login");
      }
    }
  }, [user, loading, pathname, router]);

  if (loading || !isAuthorized) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-[#ff6600] font-black text-xl animate-pulse uppercase tracking-widest">
          Verifying Clearance...
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
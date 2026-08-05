"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Logo from "./logo";

export default function Footer() {
  const pathname = usePathname();

  // If we are in the secret admin panel, do not render the public footer!
  if (pathname && pathname.includes("/typetech-hq")) {
    return null;
  }

  return (
    // THE FIX: Added print:hidden right here to stop the second page from printing!
    <footer className="print:hidden bg-slate-900 py-12 text-slate-300 mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
        <Logo 
          className="h-8 w-auto mb-4" 
          boltColor="#ff6600" 
          typeColor="#ffffff" 
          techColor="#ff6600" 
        />
        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} TYPETECH. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
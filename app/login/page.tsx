"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "../lib/supabase"; // Ensure this path is correct

export default function LoginPage() {
  const router = useRouter();
  
  // Standard Login State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isEmailLoading, setIsEmailLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  // 2FA (MFA) State
  const [show2FA, setShow2FA] = useState(false);
  const [verifyCode, setVerifyCode] = useState("");
  const [factorId, setFactorId] = useState("");
  const [challengeId, setChallengeId] = useState("");

  // --- 1. Step One: Check Email & Password ---
  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsEmailLoading(true);

    const { error: signInError } = await supabase.auth.signInWithPassword({ 
      email, 
      password 
    });

    if (signInError) {
      setError(signInError.message);
      setIsEmailLoading(false);
      return;
    }

    // Explicitly check the user's Authentication Assurance Level (AAL)
    const { data: mfaData, error: mfaError } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();

    if (mfaError) {
      setError(mfaError.message);
      setIsEmailLoading(false);
      return;
    }

    // If they are currently Level 1, but their account requires Level 2 (2FA)
    if (mfaData.nextLevel === 'aal2' && mfaData.currentLevel === 'aal1') {
      const factors = await supabase.auth.mfa.listFactors();
      const totpFactor = factors.data?.totp[0];

      if (totpFactor) {
        // Prepare Supabase to receive the 6-digit code
        const challenge = await supabase.auth.mfa.challenge({ factorId: totpFactor.id });
        
        if (challenge.error) {
          setError("Failed to connect to 2FA server.");
          setIsEmailLoading(false);
          return;
        }

        // Save the IDs and swap the UI to the 2FA screen
        setFactorId(totpFactor.id);
        setChallengeId(challenge.data.id);
        setShow2FA(true);
        setIsEmailLoading(false);
      } else {
        setError("2FA is required but no device is linked.");
        setIsEmailLoading(false);
      }
    } else {
      // Normal login success (Account doesn't have 2FA enabled)
      router.push("/"); 
    }
  };

  // --- 2. Step Two: Verify the 6-Digit Code ---
  const handleVerify2FA = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsEmailLoading(true);

    const verify = await supabase.auth.mfa.verify({
      factorId,
      challengeId,
      code: verifyCode
    });

    if (verify.error) {
      setError("Invalid 2FA code. Please check your app and try again.");
      setIsEmailLoading(false);
    } else {
      // Success! The session is now fully established.
      router.push("/");
    }
  };

  // --- 3. Google Login ---
  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${typeof window !== 'undefined' ? window.location.origin : ''}/` },
    });

    if (error) {
      setError(error.message);
      setIsGoogleLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-zinc-100 p-8">
        
        {/* === THE 2FA CHALLENGE UI === */}
        {show2FA ? (
          <>
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-[#ff6600]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h1 className="text-2xl font-black text-zinc-900 uppercase tracking-tight mb-2">
                Two-Factor Auth
              </h1>
              <p className="text-zinc-500 font-medium text-sm">
                Open your authenticator app and enter the 6-digit code for TYPETECH.
              </p>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 text-center border border-red-100">
                {error}
              </div>
            )}

            <form onSubmit={handleVerify2FA} className="space-y-5">
              <div>
                <input
                  type="text"
                  maxLength={6}
                  value={verifyCode}
                  onChange={(e) => setVerifyCode(e.target.value.replace(/\D/g, ''))}
                  className="w-full px-4 py-4 rounded-xl border-2 border-zinc-200 focus:border-[#ff6600] focus:ring-4 focus:ring-[#ff6600]/10 outline-none transition-all text-center text-3xl tracking-[0.5em] font-mono font-bold text-zinc-900"
                  placeholder="000000"
                  required
                  autoFocus
                />
              </div>

              <button
                type="submit"
                disabled={isEmailLoading || verifyCode.length !== 6}
                className="w-full bg-zinc-900 hover:bg-black text-white font-bold py-4 rounded-xl uppercase tracking-wide transition-colors shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isEmailLoading ? "Verifying..." : "Verify Identity"}
              </button>
              
              <button
                type="button"
                onClick={() => {
                  setShow2FA(false);
                  supabase.auth.signOut(); // Ensure they are fully signed out if they cancel
                }}
                className="w-full text-zinc-500 hover:text-zinc-800 font-medium text-sm mt-4 transition-colors"
              >
                Cancel and return to login
              </button>
            </form>
          </>
        ) : (
          /* === THE STANDARD LOGIN UI === */
          <>
            <div className="text-center mb-8">
              <h1 className="text-3xl font-black text-zinc-900 uppercase tracking-tight mb-2">
                Welcome Back
              </h1>
              <p className="text-zinc-500 font-medium">
                Sign in to securely access your account.
              </p>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 text-center border border-red-100">
                {error}
              </div>
            )}

            <form onSubmit={handleEmailLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-zinc-700 mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:border-[#ff6600] focus:ring-2 focus:ring-[#ff6600]/20 outline-none transition-all"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-sm font-bold text-zinc-700">Password</label>
                  <Link href="/forgot-password" className="text-sm text-[#ff6600] hover:underline font-medium">
                    Forgot password?
                  </Link>
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:border-[#ff6600] focus:ring-2 focus:ring-[#ff6600]/20 outline-none transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isEmailLoading || isGoogleLoading}
                className="w-full bg-[#ff6600] hover:bg-[#e55a00] text-white font-bold py-3.5 rounded-xl uppercase tracking-wide transition-colors shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isEmailLoading ? "Logging in..." : "Log In"}
              </button>
            </form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-zinc-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-zinc-400 font-medium">Or</span>
              </div>
            </div>

            <button
              onClick={handleGoogleLogin}
              disabled={isGoogleLoading || isEmailLoading}
              className="w-full flex items-center justify-center gap-3 bg-white border-2 border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 text-zinc-800 font-bold py-3.5 rounded-xl text-lg transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGoogleLoading ? (
                "Connecting..."
              ) : (
                <>
                  <svg className="w-6 h-6" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                  </svg>
                  Continue with Google
                </>
              )}
            </button>

            <div className="mt-8 text-center text-zinc-600 text-sm border-t border-zinc-100 pt-6">
              Don't have an account?{" "}
              <Link href="/register" className="text-[#ff6600] font-bold hover:underline">
                Create one here
              </Link>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
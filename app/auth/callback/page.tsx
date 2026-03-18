"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AuthCallback() {
  const router = useRouter();
  const [status, setStatus] = useState("Finishing sign in…");

  useEffect(() => {
    // The shared Supabase client (implicit flow) auto-detects the session
    // from URL hash fragments on initialisation. We just need to listen for
    // the resulting auth-state change and redirect accordingly.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") {
        // Redirect to forgot-password page in reset mode so user can set new password
        setStatus("Recovery link detected — redirecting to reset password…");
        router.replace("/forgot-password?reset=true");
      } else if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED") {
        setStatus("Signed in — redirecting…");
        router.replace("/summary");
      }
    });

    // Fallback: if no event fires within 5s, check session manually
    const timer = setTimeout(async () => {
      const { data } = await supabase.auth.getSession();
      if (data?.session) {
        // Check if this is a recovery session
        const hash = window.location.hash;
        if (hash.includes("type=recovery")) {
          router.replace("/forgot-password?reset=true");
        } else {
          router.replace("/summary");
        }
      } else {
        setStatus("Could not complete sign in. Please try again.");
      }
    }, 5000);

    return () => {
      subscription.unsubscribe();
      clearTimeout(timer);
    };
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="text-center space-y-3">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-muted-foreground">{status}</p>
      </div>
    </div>
  );
}

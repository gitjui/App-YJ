"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AuthHandler() {
  const router = useRouter();

  useEffect(() => {
    // Listen for auth state changes globally.
    // The shared supabase client already has detectSessionInUrl: true,
    // so if the current URL contains an access_token hash the client
    // will pick it up automatically and fire one of these events.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") {
        router.replace("/forgot-password?reset=true");
      } else if (event === "SIGNED_IN") {
        // Only redirect if user is on a public auth page
        const path = window.location.pathname;
        if (
          path === "/" ||
          path === "/auth/callback" ||
          path.startsWith("/login") ||
          path.startsWith("/signup") ||
          path.startsWith("/verification")
        ) {
          router.replace("/summary");
        }
      }
    });

    return () => subscription.unsubscribe();
  }, [router]);

  return null;
}

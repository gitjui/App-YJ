import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

interface SignupPayload {
  gender: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  ageRange?: string;
  city: string;
  workArea: string;
  company: string;
  jobTitle: string;
  workEmail: string;
  linkedinUrl: string;
  yearsExperience: string;
  careerGoals: string[];
  relationshipGoal: string;
  aboutMe: string;
  agreeTerms: boolean;
  captchaToken?: string;
}

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const SIGNUP_RATE_LIMIT_MAX = Number(process.env.SIGNUP_RATE_LIMIT_MAX ?? 10);
const SIGNUP_RATE_LIMIT_WINDOW_MS = Number(
  process.env.SIGNUP_RATE_LIMIT_WINDOW_MS ?? 15 * 60 * 1000
);

const rateLimitStore: Map<string, RateLimitEntry> =
  (globalThis as { __signupRateLimitStore?: Map<string, RateLimitEntry> })
    .__signupRateLimitStore ?? new Map<string, RateLimitEntry>();

(globalThis as { __signupRateLimitStore?: Map<string, RateLimitEntry> }).__signupRateLimitStore =
  rateLimitStore;

const getClientIp = (request: Request) => {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  return request.headers.get("x-real-ip")?.trim() ?? "unknown";
};

const isRateLimited = (identifier: string) => {
  const now = Date.now();
  const existing = rateLimitStore.get(identifier);

  if (!existing || now > existing.resetAt) {
    rateLimitStore.set(identifier, {
      count: 1,
      resetAt: now + SIGNUP_RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }

  existing.count += 1;
  rateLimitStore.set(identifier, existing);

  return existing.count > SIGNUP_RATE_LIMIT_MAX;
};

const verifyTurnstile = async (token: string, remoteIp: string) => {
  const turnstileSecretKey = process.env.TURNSTILE_SECRET_KEY;

  if (!turnstileSecretKey) {
    return true;
  }

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        secret: turnstileSecretKey,
        response: token,
        remoteip: remoteIp,
      }),
    }
  );

  if (!response.ok) {
    return false;
  }

  const data = (await response.json()) as { success?: boolean };
  return Boolean(data.success);
};

const requiredFields: Array<keyof SignupPayload> = [
  "firstName",
  "email",
];

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SignupPayload;
    const clientIp = getClientIp(request);

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { error: "Too many signup attempts. Please try again later." },
        { status: 429 }
      );
    }

    for (const field of requiredFields) {
      const value = body[field];
      if (!value || (typeof value === "string" && !value.trim())) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    if (!body.agreeTerms) {
      return NextResponse.json(
        { error: "You must agree to terms before signup." },
        { status: 400 }
      );
    }

    if (process.env.TURNSTILE_SECRET_KEY) {
      if (!body.captchaToken) {
        return NextResponse.json(
          { error: "Captcha required. Please verify and try again." },
          { status: 400 }
        );
      }

      const isCaptchaValid = await verifyTurnstile(body.captchaToken, clientIp);
      if (!isCaptchaValid) {
        return NextResponse.json(
          { error: "Captcha verification failed. Please try again." },
          { status: 400 }
        );
      }
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const supabasePublishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    const supabaseKey = supabaseServiceRoleKey ?? supabasePublishableKey;

    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json(
        { error: "Supabase is not configured. Add environment variables." },
        { status: 500 }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    // allow flexible minimal payloads; map new simple fields into existing schema
    const [firstName, ...lastParts] = (body.firstName || "").trim().split(/\s+/);
    const lastName = lastParts.join(" ");

    // collect extra preference fields into about_me as JSON for now
    const extra = {
      age: (body as any).age ?? null,
      linkedin: (body as any).linkedinUrl ?? (body as any).linkedin ?? null,
      preference_companion: (body as any).preferenceCompanion ?? null,
      career_goals: (body as any).careerGoals ?? (body.careerGoals ?? []),
      location: (body as any).location ?? body.city ?? "hyderabad",
      partner_age_pref: (body as any).partnerAgePref ?? null,
      user_height: (body as any).userHeight ?? null,
      partner_height: (body as any).partnerHeight ?? null,
    };

    const { error } = await supabase.from("user_signups").insert({
      gender: body.gender ?? "",
      first_name: firstName || body.firstName,
      last_name: lastName,
      email: body.email,
      phone: body.phone || "",
      date_of_birth: body.dateOfBirth || '1995-01-01',
      city: extra.location || "hyderabad",
      work_area: body.workArea || "",
      company: body.company || "",
      job_title: body.jobTitle || "",
      work_email: body.workEmail || body.email,
      linkedin_url: extra.linkedin || "",
      years_experience: body.yearsExperience ?? "",
      career_goals: extra.career_goals || [],
      relationship_goal: body.relationshipGoal || "",
      about_me: JSON.stringify(extra),
      agree_terms: Boolean(body.agreeTerms),
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid payload. Please try again." },
      { status: 400 }
    );
  }
}

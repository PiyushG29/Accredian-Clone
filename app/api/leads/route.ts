import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "../../../lib/supabase/server";

export const runtime = "nodejs";

type LeadPayload = {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  domain?: string;
  candidates?: string;
  mode?: string;
  location?: string;
};

function normalizeText(value: string | undefined) {
  return (value || "").trim();
}

function validateLead(payload: LeadPayload) {
  const lead = {
    name: normalizeText(payload.name),
    email: normalizeText(payload.email),
    phone: normalizeText(payload.phone),
    company: normalizeText(payload.company),
    domain: normalizeText(payload.domain),
    candidates: normalizeText(payload.candidates),
    mode: normalizeText(payload.mode),
    location: normalizeText(payload.location)
  };

  if (Object.values(lead).some((value) => value.length === 0)) {
    return { error: "Please fill in all required fields." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return { error: "Please enter a valid email address." };
  }

  if (!/^[\d+\-\s()]{7,20}$/.test(lead.phone)) {
    return { error: "Please enter a valid phone number." };
  }

  const candidates = Number(lead.candidates);

  if (!Number.isInteger(candidates) || candidates < 1) {
    return { error: "Number of candidates must be at least 1." };
  }

  return {
    data: {
      ...lead,
      candidates
    }
  };
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as LeadPayload;
    const validation = validateLead(payload);

    if ("error" in validation) {
      return NextResponse.json({ message: validation.error }, { status: 400 });
    }

    const supabase = createSupabaseServerClient();
    const { error } = await supabase.from("leads").insert({
      name: validation.data.name,
      email: validation.data.email,
      phone: validation.data.phone,
      company: validation.data.company,
      domain: validation.data.domain,
      candidates: validation.data.candidates,
      mode: validation.data.mode,
      location: validation.data.location
    });

    if (error) {
      throw error;
    }

    return NextResponse.json({ message: "Lead saved successfully." }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error && error.message.startsWith("Missing required environment variable:")
        ? "Server is missing Supabase configuration. Add the required environment variables before submitting leads."
        : "We could not save your enquiry right now. Please try again.";

    return NextResponse.json(
      { message },
      { status: 500 }
    );
  }
}

import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { isTrack, type Track } from "@/lib/tracks";

export type Viewer = {
  userId: string | null;
  isAdmin: boolean;
  displayName: string | null;
  track: Track | null;
};

const guest: Viewer = { userId: null, isAdmin: false, displayName: null, track: null };

export const getViewer = cache(async (): Promise<Viewer> => {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getClaims();
    if (error || !data?.claims?.sub) return guest;

    const userId = data.claims.sub;
    const role = data.claims.app_metadata?.role;
    const isAdmin = role === "admin";

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("display_name, track")
      .eq("id", userId)
      .maybeSingle();

    if (profileError) {
      const { data: fallback } = await supabase
        .from("profiles")
        .select("display_name")
        .eq("id", userId)
        .maybeSingle();

      return { userId, isAdmin, displayName: fallback?.display_name ?? null, track: null };
    }

    const track = typeof profile?.track === "string" && isTrack(profile.track) ? profile.track : null;

    return {
      userId,
      isAdmin,
      displayName: profile?.display_name ?? null,
      track,
    };
  } catch {
    return guest;
  }
});

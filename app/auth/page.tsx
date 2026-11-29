import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { signIn, signUp } from "@/lib/actions";
import { getViewer } from "@/lib/auth";
import { safeNext } from "@/lib/format";
import { tracks } from "@/lib/tracks";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>;
}): Promise<Metadata> {
  const params = await searchParams;
  return { title: params.mode === "up" ? "Sign up" : "Sign in" };
}

export default async function AuthPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string; next?: string; error?: string; notice?: string }>;
}) {
  const params = await searchParams;
  const viewer = await getViewer();
  const next = safeNext(params.next);
  if (viewer.userId) redirect(next);

  const signUpMode = params.mode === "up";

  return (
    <main className="mx-auto max-w-sm">
      <h1 className="font-serif text-[1.75rem] font-bold tracking-[-0.03em] text-ink">
        {signUpMode ? "Sign up" : "Sign in"}
      </h1>
      <p className="mt-2 text-[0.95rem] leading-7 text-body">
        {signUpMode
          ? "Name, email, and the exam you’re studying for."
          : "Use the email on your account."}
      </p>

      {params.error ? (
        <p className="alert mt-5 text-[0.95rem]" role="alert">{params.error}</p>
      ) : null}
      {params.notice === "confirm" ? (
        <p className="mt-5 text-[0.95rem] leading-7 text-accent">
          Check your email, then sign in.
        </p>
      ) : null}

      <form action={signUpMode ? signUp : signIn} className="mt-8 space-y-5">
        <input type="hidden" name="next" value={next} />
        {signUpMode ? (
          <label className="block">
            <span className="font-sans text-sm text-muted">Name</span>
            <input name="display_name" required minLength={2} maxLength={40} className="field" autoComplete="name" />
          </label>
        ) : null}
        <label className="block">
          <span className="font-sans text-sm text-muted">Email</span>
          <input name="email" type="email" required className="field" autoComplete="email" />
        </label>
        {signUpMode ? (
          <fieldset className="space-y-2">
            <legend className="font-sans text-sm text-muted">Exam</legend>
            {tracks.map((track) => (
              <label key={track.id} className="flex items-baseline gap-3">
                <input
                  type="radio"
                  name="track"
                  value={track.id}
                  required
                  defaultChecked={track.id === "hsc"}
                  className="accent-accent"
                />
                <span className="text-ink">{track.label}</span>
                <span className="text-sm text-muted">{track.hint}</span>
              </label>
            ))}
          </fieldset>
        ) : null}
        <label className="block">
          <span className="font-sans text-sm text-muted">Password</span>
          <input
            name="password"
            type="password"
            required
            minLength={8}
            maxLength={64}
            className="field"
            autoComplete={signUpMode ? "new-password" : "current-password"}
          />
        </label>
        <button type="submit" className="btn">
          {signUpMode ? "Sign up" : "Sign in"}
        </button>
      </form>

      <p className="mt-6 text-sm">
        {signUpMode ? (
          <Link href={`/auth?mode=in&next=${encodeURIComponent(next)}`} className="text-accent no-underline hover:underline">
            Already have an account
          </Link>
        ) : (
          <Link href={`/auth?mode=up&next=${encodeURIComponent(next)}`} className="text-accent no-underline hover:underline">
            Sign up
          </Link>
        )}
      </p>
    </main>
  );
}

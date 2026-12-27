 "use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!supabase) { setError("Supabase is not configured. Add the project URL and publishable/anon key to the environment variables."); return; }
    setBusy(true);
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (authError) { setError(authError.message); return; }
    router.push("/dashboard");
  }

  return <main className="auth-wrap">
    <Link href="/" className="back-link">← Back to school homepage</Link>
    <form className="auth-card" onSubmit={submit}>
      <div className="crest large">JM</div>
      <div className="eyebrow">SHREE JANATA MA VI</div>
      <h1>Portal login</h1>
      <p>Sign in using the account provided by your school administrator.</p>
      <label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="username" /></label>
      <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required autoComplete="current-password" /></label>
      {error && <div className="error">{error}</div>}
      <button className="button full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      <small className="muted">Parents, students and teachers should use their individually created school accounts.</small>
    </form>
  </main>;
}

 "use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Profile = { full_name: string; role: string };

export default function DashboardPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [message, setMessage] = useState("Loading your school dashboard…");
  const router = useRouter();

  useEffect(() => {
    let active = true;
    async function load() {
      if (!supabase) { setMessage("Supabase is not configured. Add the environment variables in Vercel."); return; }
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.replace("/login"); return; }
      const { data, error } = await supabase.from("profiles").select("full_name, role").eq("id", user.id).single();
      if (!active) return;
      if (error) { setMessage("Your login works, but your school profile could not be loaded. Ask the administrator to check your profile and database permissions."); return; }
      setProfile(data);
      setMessage("");
    }
    load();
    return () => { active = false; };
  }, [router]);

  async function signOut() {
    await supabase?.auth.signOut();
    router.replace("/login");
  }

  return <main>
    <header className="topbar">
      <div className="brand"><div className="crest">JM</div><div><strong>SHREE JANATA MA VI</strong><small>SCHOOL PORTAL</small></div></div>
      <button className="button button-light" onClick={signOut}>Sign out</button>
    </header>
    <section className="dashboard">
      <div className="eyebrow">SCHOOL MANAGEMENT PORTAL</div>
      <h1>Dashboard</h1>
      {profile ? <p>Welcome, <strong>{profile.full_name}</strong> · <span className="role">{profile.role}</span></p> : <p>{message}</p>}
      {profile && <div className="dashboard-grid">
        <article className="dash-card"><span>01</span><h2>Classes</h2><p>Grade 10A, 10B and 10C are ready for setup.</p></article>
        <article className="dash-card"><span>02</span><h2>Homework</h2><p>Assignment management will be enabled in the next development stage.</p></article>
        <article className="dash-card"><span>03</span><h2>Marksheets</h2><p>Examination and result entry will be added next.</p></article>
        <article className="dash-card"><span>04</span><h2>Attendance</h2><p>Daily attendance management is planned.</p></article>
        <article className="dash-card"><span>05</span><h2>Classroom log</h2><p>Teachers will be able to record classroom activities.</p></article>
        <article className="dash-card"><span>06</span><h2>Parent communication</h2><p>Private parent–teacher messaging will be added after permission testing.</p></article>
      </div>}
      <Link href="/" className="back-link">View school homepage</Link>
    </section>
  </main>;
}

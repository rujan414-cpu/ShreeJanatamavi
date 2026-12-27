import Link from "next/link";

const features = [
  ["Homework", "Assignments, deadlines and completion status"],
  ["Marksheets", "Examination marks and student results"],
  ["Attendance", "Daily attendance and absence updates"],
  ["Classroom activities", "Lessons covered and classroom updates"],
  ["Parent communication", "Messages and important notices"],
  ["Notifications", "Timely updates for parents and students"],
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <div className="brand"><div className="crest">JM</div><div><strong>SHREE JANATA MA VI</strong><small>KHUDUNABARI, NEPAL</small></div></div>
        <Link className="button button-light" href="/login">Portal Login</Link>
      </header>
      <section className="hero">
        <div className="eyebrow">SCHOOL MANAGEMENT & PARENT COMMUNICATION</div>
        <h1>Learning together.<br/><span>Growing together.</span></h1>
        <p>A connected school community for teachers, students and parents.</p>
        <Link className="button" href="/login">Access School Portal <span aria-hidden>→</span></Link>
        <div className="class-pills"><span>Grade 10A</span><span>Grade 10B</span><span>Grade 10C</span><span>More classes can be added</span></div>
      </section>
      <section className="section">
        <div className="section-heading"><div className="eyebrow">OUR SCHOOL PORTAL</div><h2>Everything important, in one place.</h2><p>School information and communication, organized for the whole school community.</p></div>
        <div className="feature-grid">{features.map(([title, desc], i) => <article className="feature" key={title}><div className="feature-number">0{i+1}</div><h3>{title}</h3><p>{desc}</p></article>)}</div>
      </section>
      <footer>© {new Date().getFullYear()} Shree Janata Ma Vi, Khudunabari. School portal.</footer>
    </main>
  );
}

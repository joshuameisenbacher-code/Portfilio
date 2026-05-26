import Link from "next/link";

export function Header() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/">
        Joshua Meisenbacher
      </Link>
      <nav aria-label="Primary navigation">
        <a href="/#work">Work</a>
        <a href="/#thinking">About</a>
        <a href="/resume.pdf">Resume</a>
        <a href="mailto:joshua.meisenbacher@gmail.com">Contact</a>
      </nav>
    </header>
  );
}

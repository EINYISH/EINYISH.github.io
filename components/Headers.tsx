import Link from "next/link";

export default function Header() {
  return (
    <header>
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <div className="text-3xl">Hoon's Blog</div>
        <div className="text-lg flex gap-10">
          <Link href="/">Home</Link>
          <Link href="/skills">Skills</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </header>
  );
}

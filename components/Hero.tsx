import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-100 via-white to-slate-50">
      <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
        <p className="mb-4 inline-block rounded-full bg-sky-100 px-3 py-1 text-sm font-medium text-sky-700">
          Developer Portfolio &amp; Blog
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
          안녕하세요,
          <br />
          개발자 <span className="text-sky-500">Hoon</span>입니다.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
          만들고, 배우고, 기록합니다. 작은 것부터 꾸준히 쌓아 가는 개발 이야기에
          오신 것을 환영합니다.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="rounded-lg bg-sky-500 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-sky-600"
          >
            프로젝트 보기
          </Link>
          <Link
            href="/blog"
            className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-slate-700 transition hover:border-sky-300 hover:text-sky-600"
          >
            블로그 읽기
          </Link>
        </div>
      </div>
    </section>
  );
}

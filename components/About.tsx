const SKILLS = ["TypeScript", "React", "Next.js", "Tailwind CSS", "Git"];

export default function About() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900">About</h2>
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="leading-8 text-slate-600">
          {/* TODO: 본인 소개로 바꿔 주세요 */}
          사용자 경험을 생각하며 웹 서비스를 만드는 개발자입니다. 배운 것을
          직접 만들어 보고, 그 과정을 글로 정리하는 것을 좋아합니다.
        </p>
        <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-slate-400">
          Skills
        </h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {SKILLS.map((skill) => (
            <li
              key={skill}
              className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

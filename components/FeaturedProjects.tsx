import Link from "next/link";

// TODO: 실제 프로젝트 정보로 바꿔 주세요
const PROJECTS = [
  {
    title: "Personal Blog",
    description: "Next.js와 Tailwind CSS로 만든 개인 블로그 겸 포트폴리오입니다.",
    tags: ["Next.js", "Tailwind CSS"],
  },
  {
    title: "프로젝트 이름",
    description: "프로젝트에 대한 한두 문장 설명을 적어 주세요.",
    tags: ["React", "TypeScript"],
  },
  {
    title: "프로젝트 이름",
    description: "프로젝트에 대한 한두 문장 설명을 적어 주세요.",
    tags: ["Git"],
  },
];

export default function FeaturedProjects() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-24">
      <div className="flex items-end justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Featured Projects
        </h2>
        <Link
          href="/projects"
          className="text-sm font-medium text-sky-600 hover:text-sky-700"
        >
          전체 보기 →
        </Link>
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, i) => (
          <article
            key={i}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <h3 className="text-lg font-semibold text-slate-900">
              {project.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
              {project.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md bg-sky-50 px-2 py-1 text-xs font-medium text-sky-700"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

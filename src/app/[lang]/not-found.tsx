import Link from "next/link";
import { en } from "@/i18n/en";
import { ta } from "@/i18n/ta";

export default function NotFound() {
  return (
    <section className="wrap page-head min-h-[60vh]">
      <h1 className="display page-title">{en.notFound.title}</h1>
      <p className="page-lead">{en.notFound.text}</p>
      <p className="page-lead" lang="ta">{ta.notFound.text}</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link href="/en" className="btn">{en.notFound.back}</Link>
        <Link href="/ta" className="btn btn-quiet" lang="ta">{ta.notFound.back}</Link>
      </div>
    </section>
  );
}

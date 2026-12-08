import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { work } from "@/lib/work";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{slug: string}> };
export const dynamicParams = false;
export function generateStaticParams() { return work.map(({id}) => ({slug:id})); }

async function findProject({params}: Props) {
  const {slug} = await params;
  return work.find(item => item.id === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const p = await findProject(props);
  return {
    title: p.title,
    ...pageMetadata(`/projects/${p.id}`, `${p.title} | Rajvi Zala`, p.summary, `/${p.image}.webp`),
  };
}

export default async function ProjectPage(props: Props) {
  const p = await findProject(props);
  const next = work[(work.indexOf(p)+1)%work.length];
  return <article className="wrap case">
    <Link className="text-link" href="/#projects"><ArrowLeft size={16}/> All work</Link>
    <div className="case-head">
      <div>
        <p className="eyebrow">{p.category}</p>
        <h1>{p.title}</h1>
        <p className="summary">{p.summary}</p>
        <a className="pill primary" href={p.source}>{"sourceLabel" in p ? p.sourceLabel : "View on GitHub"} <ArrowUpRight size={17}/></a>
      </div>
      <Image src={`/${p.image}.webp`} alt="" width={1200} height={800} unoptimized priority/>
    </div>
    <div className="case-body">
      <aside><h2 className="eyebrow">Technologies</h2><ul>{p.tech.map(t => <li key={t}>{t}</li>)}</ul></aside>
      <div>{p.story.map(([heading, copy]) => <section key={heading}><h2>{heading}</h2><p>{copy}</p></section>)}</div>
    </div>
    <Link className="next-project" href={`/projects/${next.id}`}><span className="eyebrow">Next project</span><span>{next.title} <ArrowRight/></span></Link>
  </article>;
}

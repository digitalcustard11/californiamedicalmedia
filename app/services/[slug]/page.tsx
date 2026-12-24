import {notFound} from "next/navigation";
import Gallery from "@/components/Gallery";
import {PageHero,Process,CTA} from "@/components/Blocks";
import {services} from "@/data/site";
import {projects} from "@/data/portfolio";
import {meta} from "@/data/meta";
type P={params:Promise<{slug:string}>};
export const dynamicParams=false;
export const generateStaticParams=()=>services.map(({slug})=>({slug}));
const get=async(p:P)=>{const {slug}=await p.params;return services.find(s=>s.slug===slug)??notFound()};
export async function generateMetadata(p:P){const s=await get(p);return meta(s.title,s.intro,`/services/${s.slug}`)}
export default async function Page(p:P){const s=await get(p);return <><PageHero title={s.title} text={s.intro} image={s.image}/><section className="wrap"><h2>Benefits</h2><ul className="grid3">{s.benefits.map(b=><li className="card" key={b}>{b}</li>)}</ul></section><section className="wrap"><h2>Examples and related projects</h2><Gallery items={projects.filter(x=>x.service===s.slug)}/></section><Process/><CTA/></>}

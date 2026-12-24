import Link from "next/link";
import {services,site} from "@/data/site";
export default function Footer(){return <footer className="bg-navy text-white"><div className="wrap grid3">
<div><p className="font-bold">{site.name}</p><p className="mt-2 text-sm">{site.legal}</p><p className="mt-2 text-sm break-all"><a href={`mailto:${site.email}`}>{site.email}</a></p></div>
<div className="flex flex-col gap-2">{[["About","/about"],["Portfolio","/portfolio"],["Contact","/contact"],["Privacy Policy","/privacy"],["Terms","/terms"]].map(([t,h])=><Link key={h} href={h}>{t}</Link>)}</div>
<div className="flex flex-col gap-2">{services.map(s=><Link key={s.slug} href={`/services/${s.slug}`}>{s.title}</Link>)}</div>
<p className="text-sm">© {new Date().getFullYear()} {site.name}. Irvine, California.</p></div></footer>}

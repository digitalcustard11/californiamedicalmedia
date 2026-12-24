import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import {Services,Process,CTA} from "@/components/Blocks";
import {projects} from "@/data/portfolio";
import {meta} from "@/data/meta";
export const metadata=meta("3D Medical Animation Studio","Medical animations and renderings for device companies.","/");
export default function Home(){return <><Hero/>
<section className="wrap"><h2>Featured animations</h2><Gallery items={projects.filter(p=>p.video)}/></section><Services/>
<section className="wrap"><h2>Why choose California Medical Media</h2><div className="grid3">{["Focused on medical and technical subjects","Review points before final rendering","Visuals planned around your audience"].map(t=><p className="card" key={t}>{t}</p>)}</div></section><Process/>
<section className="wrap"><h2>Featured 3D renderings</h2><Gallery items={projects.filter(p=>!p.video)}/></section>
<section className="wrap"><h2>Industries and expertise</h2><p>Medical devices, surgical technology, life sciences and scientific education.</p></section><CTA/></>}

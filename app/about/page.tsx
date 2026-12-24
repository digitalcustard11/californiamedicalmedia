import {PageHero,Process,CTA} from "@/components/Blocks";
import {site} from "@/data/site";
import {meta} from "@/data/meta";
export const metadata=meta("About Us","About California Medical Media in Irvine.","/about");
export default function About(){return <><PageHero title="About us" text={site.legal} image="/images/heart-moa.jpg"/><section className="wrap grid3">{[["Expertise","Medical animation, product visualization and scientific illustration."],["Our approach","We start with your audience and message, then agree the storyboard before production."],["Why work with us","Complex technology is shown clearly, with review points along the way."]].map(([h,t])=><div className="card" key={h}><h3>{h}</h3><p className="mt-2">{t}</p></div>)}</section><Process/><CTA/></>}

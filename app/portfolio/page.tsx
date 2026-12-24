import Gallery from "@/components/Gallery";
import {PageHero,CTA} from "@/components/Blocks";
import {projects} from "@/data/portfolio";
import {meta} from "@/data/meta";
export const metadata=meta("Portfolio","Sample medical animation and rendering gallery.","/portfolio");
export default function Page(){return <><PageHero title="Portfolio" text="Explore our sample 3D medical animations, device renderings, and anatomical visualizations." image="/images/device-stent.jpg"/><section className="wrap"><Gallery filter items={projects}/></section><CTA/></>}

import {services,site} from "@/data/site";
export default function sitemap(){return ["","/about","/portfolio","/contact","/privacy","/terms",...services.map(s=>`/services/${s.slug}`)].map(p=>({url:site.url+p}))}

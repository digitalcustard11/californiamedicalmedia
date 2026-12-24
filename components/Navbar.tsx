"use client";
import Link from "next/link";
import {useState} from "react";
import {usePathname} from "next/navigation";
import {Menu,X} from "lucide-react";
import {services,site} from "@/data/site";
export default function Navbar(){
const [open,setOpen]=useState(false);const [sub,setSub]=useState(false);
const path=usePathname();const [last,setLast]=useState(path);
if(path!==last){setLast(path);setOpen(false);setSub(false)}
return <header className="sticky top-0 z-20 border-b border-sky bg-white">
<nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 p-4">
<Link href="/" className="font-bold text-navy">{site.name}</Link>
<button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
<div className={`${open?"flex":"hidden"} w-full flex-col items-start gap-4 lg:flex lg:w-auto lg:flex-row lg:items-center`}>
<Link href="/">Home</Link><Link href="/about">About</Link>
<div className="relative"><button aria-expanded={sub} onClick={()=>setSub(!sub)}>Services ▾</button>
{sub&&<div className="flex w-64 flex-col gap-3 rounded-xl bg-sky p-4 lg:absolute lg:top-9">{services.map(s=><Link key={s.slug} href={`/services/${s.slug}`} onClick={()=>{setSub(false);setOpen(false)}}>{s.title}</Link>)}</div>}</div>
<Link href="/portfolio">Portfolio</Link><Link href="/contact">Contact</Link><a className="btn" href={site.booking}>Book a Meeting</a>
</div></nav></header>}

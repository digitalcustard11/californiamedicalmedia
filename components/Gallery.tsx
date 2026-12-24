"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Project } from "@/data/portfolio";
export default function Gallery({ items, filter = false }: { items: Project[]; filter?: boolean }) {
    const [cat, setCat] = useState("All"); const [sel, setSel] = useState<Project | null>(null); const ref = useRef<HTMLDialogElement>(null);
    return <>{filter && <div className="mb-6 flex flex-wrap gap-2">{["All", ...new Set(items.map(i => i.category))].map(c => <button key={c} aria-pressed={c === cat} onClick={() => setCat(c)} className={c === cat ? "btn" : "btn alt"}>{c}</button>)}</div>}
        <div className="grid3">{items.filter(i => cat === "All" || i.category === cat).map(i => <button key={i.title} className="overflow-hidden rounded-2xl bg-sky text-left transition hover:shadow-xl" onClick={() => { setSel(i); ref.current?.showModal() }}>
            <Image src={i.image} alt={i.title} width={800} height={600} className="aspect-[4/3] w-full object-cover" /><span className="block p-4"><b>{i.title}</b><br />{i.video ? "Play sample video" : "View larger"}</span></button>)}</div>
        <dialog ref={ref} onClose={() => setSel(null)} className="m-auto w-[min(92vw,56rem)] rounded-2xl p-4 backdrop:bg-ink/80">
            {sel && <>{sel.video ? <video className="aspect-video w-full bg-black" src={sel.video} controls autoPlay playsInline preload="metadata" /> : <Image src={sel.image} alt={sel.title} width={800} height={600} className="w-full" />}<h3 className="mt-3">{sel.title}</h3><p>{sel.text}</p></>}
            <button className="btn mt-3" onClick={() => ref.current?.close()}>Close</button></dialog></>
}

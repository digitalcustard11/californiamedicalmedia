"use client";
import {services,site} from "@/data/site";
export default function ContactForm(){
const cls="mt-1 w-full rounded-lg border border-royal/40 p-3";
return <form className="grid gap-4" onSubmit={e=>{e.preventDefault();const d=[...new FormData(e.currentTarget)];location.href=`mailto:${site.email}?subject=Project inquiry&body=${encodeURIComponent(d.map(([k,v])=>`${k}: ${v}`).join("\n"))}`}}>
{["Name","Email","Company","Phone (optional)"].map(f=><label key={f}>{f}<input name={f} type={f==="Email"?"email":"text"} required={!f.startsWith("Phone")} className={cls}/></label>)}
<label>Service interested in<select name="Service" className={cls}>{services.map(s=><option key={s.slug}>{s.title}</option>)}</select></label>
<label>Message<textarea name="Message" required rows={5} className={cls}/></label>
<button className="btn">Open in email app</button></form>}

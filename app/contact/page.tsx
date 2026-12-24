import ContactForm from "@/components/ContactForm";
import {PageHero} from "@/components/Blocks";
import {site} from "@/data/site";
import {meta} from "@/data/meta";
export const metadata=meta("Contact Us","Contact California Medical Media in Irvine, California.","/contact");
export default function Page(){return <><PageHero title="Contact us" text="Irvine, California"/><section className="wrap grid gap-10 md:grid-cols-2"><ContactForm/><div><p className="break-all"><a href={`mailto:${site.email}`}>{site.email}</a></p>{site.booking.startsWith("http")?<a className="btn mt-4" href={site.booking}>Book a Meeting</a>:<a className="btn mt-4" href={`mailto:${site.email}?subject=Meeting request`}>Book a Meeting by email</a>}</div></section></>}

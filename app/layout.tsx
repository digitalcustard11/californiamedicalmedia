import "./globals.css";
import type {Metadata} from "next";
import {Manrope} from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {site} from "@/data/site";
const font=Manrope({subsets:["latin"],variable:"--font"});
export const metadata:Metadata={metadataBase:new URL(site.url),title:{default:`3D Medical Animation | ${site.name}`,template:`%s | ${site.name}`},description:"3D medical animation and product rendering in Irvine, California."};
const ld={"@context":"https://schema.org","@type":["Organization","LocalBusiness"],name:site.name,url:site.url,email:site.email,address:{"@type":"PostalAddress",addressLocality:"Irvine",addressRegion:"CA",addressCountry:"US"}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" className={font.variable}><body><Navbar/><main>{children}</main><Footer/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/></body></html>}

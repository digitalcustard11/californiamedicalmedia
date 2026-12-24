"use client";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";

export default function Hero() {
    return (
        <MotionConfig reducedMotion="user">
            <section className="bg-gradient-to-br from-sky to-white">
                <div className="wrap grid items-center gap-10 md:grid-cols-[1fr_1.15fr]">
                    <div>
                        <h1 className="text-4xl text-balance lg:text-5xl">
                            Bringing Medical Innovation to Life Through 3D Animation.
                        </h1>
                        <p className="mt-5 text-lg">
                            We create high-quality 3D medical animations, product visualizations and
                            scientific illustrations that help medical device companies communicate
                            complex innovations.
                        </p>
                        <div className="mt-7 flex flex-wrap gap-3">
                            <Link className="btn" href="/portfolio">Explore Our Work</Link>
                            <Link className="btn alt" href="/contact">Contact Us</Link>
                        </div>
                    </div>

                    <motion.div initial={{ scale: 0.94 }} animate={{ scale: 1 }} transition={{ duration: 1 }}>
                        <video
                            src="/images/p1.mp4"
                            poster="/images/animation-cellular.jpg"
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="metadata"
                            aria-label="3D medical animation showcase"
                            className="aspect-video w-full rounded-[2rem] object-cover shadow-2xl"
                        />
                    </motion.div>
                </div>
            </section>
        </MotionConfig>
    );
}
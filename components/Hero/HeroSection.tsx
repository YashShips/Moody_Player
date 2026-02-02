"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import VinylDisc from "./VinylDisc";
import HeroContent from "./HeroContent";
import Navbar from "./Navbar";
import ScrollCue from "@/components/ScrollCue";

// Register GSAP plugins
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function HeroSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);
    const discRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const navbarRef = useRef<HTMLElement>(null);
    const masterTLRef = useRef<gsap.core.Timeline | null>(null);

    useEffect(() => {
        if (typeof window === "undefined") return;
        if (!sectionRef.current || !discRef.current || !contentRef.current || !navbarRef.current || !bgRef.current) return;

        const section = sectionRef.current;
        const bg = bgRef.current;
        const disc = discRef.current;
        const content = contentRef.current;
        const navbar = navbarRef.current;

        // Get text elements
        const headline = content.querySelector(".hero-headline");
        const subtext = content.querySelector(".hero-subtext");
        const ctaWrapper = content.querySelector(".hero-cta-wrapper");

        // Set initial states
        gsap.set(disc, {
            scale: 0.3,
            x: "60vw",
            y: "80vh",
            opacity: 0,
        });

        gsap.set(bg, {
            background: "var(--void-black)",
        });

        // Create master scroll timeline
        masterTLRef.current = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "+=180%",
                scrub: 1.5,
                pin: true,
                anticipatePin: 1,
            },
        });

        const tl = masterTLRef.current;

        // STATE 0 → STATE 1: Disc Emergence (0% - 55%)
        tl
            // Disc emerges from bottom-right
            .to(
                disc,
                {
                    scale: 1,
                    x: "25vw",
                    y: "0vh",
                    opacity: 1,
                    ease: "power3.out",
                    duration: 1,
                },
                "emergence"
            )
            // Background gradient reveal
            .to(
                bg,
                {
                    background:
                        "radial-gradient(ellipse 120% 100% at 75% 50%, #1a1512 0%, #0a0a0a 50%, #000000 100%)",
                    ease: "power2.inOut",
                    duration: 1,
                },
                "emergence"
            );

        // STATE 2: Arrival - micro-bounce (55% - 70%)
        tl
            .to(
                disc,
                {
                    scale: 1.03,
                    duration: 0.08,
                    ease: "power2.out",
                },
                "arrive"
            )
            .to(
                disc,
                {
                    scale: 1,
                    duration: 0.15,
                    ease: "elastic.out(1, 0.5)",
                    onComplete: () => {
                        // Dispatch event to start idle rotation
                        window.dispatchEvent(new CustomEvent("startDiscRotation"));
                    },
                },
                "arrive+=0.08"
            );

        // STATE 3: Content Reveal (70% - 100%)
        tl
            // Headline
            .to(
                headline,
                {
                    opacity: 1,
                    x: 0,
                    ease: "power2.out",
                    duration: 0.4,
                },
                "content"
            )
            // Subtext
            .to(
                subtext,
                {
                    opacity: 1,
                    x: 0,
                    ease: "power2.out",
                    duration: 0.4,
                },
                "content+=0.1"
            )
            // CTA
            .to(
                ctaWrapper,
                {
                    opacity: 1,
                    x: 0,
                    ease: "power2.out",
                    duration: 0.4,
                },
                "content+=0.2"
            )
            // Navbar fades in LAST
            .to(
                navbar,
                {
                    opacity: 1,
                    y: 0,
                    ease: "power2.out",
                    duration: 0.3,
                },
                "content+=0.35"
            );

        // Cleanup
        return () => {
            masterTLRef.current?.kill();
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, []);

    return (
        <>
            <Navbar ref={navbarRef} />

            <section
                ref={sectionRef}
                className="hero-section relative min-h-screen overflow-hidden"
            >
                {/* Scroll guidance - above bg, below disc */}
                <ScrollCue />

                {/* Background layer */}
                <div
                    ref={bgRef}
                    className="hero-bg absolute inset-0 w-full h-full"
                    style={{ background: "var(--void-black)" }}
                />

                {/* Content container */}
                <div
                    className="relative z-10 min-h-screen flex items-center"
                    style={{ padding: "var(--hero-padding)" }}
                >
                    {/* Hero text content - positioned left center */}
                    <HeroContent ref={contentRef} />
                </div>

                {/* Vinyl disc - positioned right, partially cropped */}
                <VinylDisc
                    ref={discRef}
                    className="right-0 top-1/2"
                    style={{
                        transform: "translateY(-50%)",
                    }}
                />
            </section>

            {/* Scroll space for pinned animation */}
            <div className="h-[200vh]" />
        </>
    );
}

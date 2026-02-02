"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

/**
 * ScrollCue Component
 * 
 * Scroll-guidance overlay with reversible visibility:
 * - Visible at scroll top (0–3%)
 * - Fades out when scrolled down
 * - Fades back in when scrolled back up
 * - Bottom line pulsates with GSAP (pauses when hidden)
 */
export default function ScrollCue() {
    const containerRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);
    const pulseTimelineRef = useRef<gsap.core.Timeline | null>(null);
    const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

    useEffect(() => {
        if (typeof window === "undefined") return;
        if (!containerRef.current || !lineRef.current) return;

        const container = containerRef.current;
        const line = lineRef.current;

        // Force refresh to sync with current scroll position on mount
        ScrollTrigger.refresh();

        // Set initial state based on CURRENT scroll position (fixes reload desync)
        const initialProgress = window.scrollY / (window.innerHeight * 0.1); // ~10vh threshold
        const initialOpacity = Math.max(0, 1 - initialProgress);
        gsap.set(container, { opacity: initialOpacity });

        // Create pulse animation for the bottom line (infinite yoyo)
        pulseTimelineRef.current = gsap.timeline({ repeat: -1, yoyo: true });
        pulseTimelineRef.current.to(line, {
            opacity: 0.3,
            scaleY: 0.85,
            duration: 1.5,
            ease: "sine.inOut",
        });

        // Pause pulse if already scrolled on load
        if (initialOpacity < 0.5) {
            pulseTimelineRef.current.pause();
        }

        // Create scroll-driven visibility trigger (scrub = reversible)
        scrollTriggerRef.current = ScrollTrigger.create({
            trigger: document.body,
            start: "top top",
            end: "+=10%", // ~10vh of scroll to fully hide
            scrub: 0.5,
            onUpdate: (self) => {
                const progress = self.progress;
                const opacity = 1 - progress;

                gsap.set(container, { opacity });

                // Pause/resume pulse based on visibility
                if (pulseTimelineRef.current) {
                    if (opacity < 0.3) {
                        pulseTimelineRef.current.pause();
                    } else if (pulseTimelineRef.current.paused()) {
                        pulseTimelineRef.current.resume();
                    }
                }
            },
        });

        // Cleanup
        return () => {
            pulseTimelineRef.current?.kill();
            scrollTriggerRef.current?.kill();
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-20 flex flex-col items-center justify-center pointer-events-none"
            style={{ opacity: 1 }}
        >
            {/* Text container - centered */}
            <div className="flex flex-col items-center gap-3 mb-24">
                {/* Headline */}
                <p
                    className="font-light tracking-wide"
                    style={{
                        fontSize: "clamp(1.25rem, 2.5vw, 1.5rem)",
                        color: "var(--text-primary)",
                        letterSpacing: "0.08em",
                        opacity: 0.7,
                    }}
                >
                    Let the music unfold
                </p>

                {/* Subtext */}
                <p
                    style={{
                        fontSize: "clamp(0.7rem, 1.2vw, 0.8rem)",
                        color: "var(--text-muted)",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                    }}
                >
                    Scroll to explore
                </p>
            </div>

            {/* Bottom vertical line - pulsating */}
            <div
                ref={lineRef}
                className="absolute"
                style={{
                    bottom: "12%",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "1px",
                    height: "56px",
                    background: "linear-gradient(180deg, rgba(255,255,255,0.4), transparent)",
                    opacity: 0.6,
                    transformOrigin: "top center",
                }}
            />
        </div>
    );
}

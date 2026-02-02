"use client";

import { forwardRef } from "react";

interface HeroContentProps {
    className?: string;
}

const HeroContent = forwardRef<HTMLDivElement, HeroContentProps>(
    ({ className = "" }, ref) => {
        return (
            <div
                ref={ref}
                className={`hero-content relative z-10 flex flex-col gap-6 ${className}`}
                style={{
                    maxWidth: "min(50vw, 600px)",
                }}
            >
                {/* Headline */}
                <h1
                    className="hero-headline opacity-0"
                    style={{ transform: "translateX(-30px)" }}
                >
                    Feel the
                    <br />
                    <span className="text-gradient">Music</span>
                </h1>

                {/* Subtext */}
                <p
                    className="hero-subtext opacity-0"
                    style={{ transform: "translateX(-30px)" }}
                >
                    An immersive experience that adapts to your mood.
                    Let the vinyl spin and the rhythm take over.
                </p>

                {/* CTA Button */}
                <div
                    className="hero-cta-wrapper opacity-0"
                    style={{ transform: "translateX(-30px)" }}
                >
                    <button className="hero-cta">
                        <span>Begin Experience</span>
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        );
    }
);

HeroContent.displayName = "HeroContent";

export default HeroContent;

"use client";

import { useRef, useEffect, forwardRef } from "react";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";

interface VinylDiscProps {
    className?: string;
    style?: React.CSSProperties;
}

const VinylDisc = forwardRef<HTMLDivElement, VinylDiscProps>(
    ({ className = "", style = {} }, ref) => {
        const discInnerRef = useRef<HTMLDivElement>(null);
        const idleRotationRef = useRef<gsap.core.Timeline | null>(null);
        const currentRotation = useRef(0);

        useEffect(() => {
            if (typeof window === "undefined" || !discInnerRef.current) return;

            gsap.registerPlugin(Draggable);

            const discInner = discInnerRef.current;

            // Create idle rotation timeline (separate from scroll)
            idleRotationRef.current = gsap.timeline({ repeat: -1, paused: true });
            idleRotationRef.current.to(discInner, {
                rotation: "+=360",
                duration: 12,
                ease: "none",
            });

            // Create draggable interaction
            const draggable = Draggable.create(discInner, {
                type: "rotation",
                inertia: true,
                onDragStart: () => {
                    // Pause idle rotation when dragging
                    idleRotationRef.current?.pause();
                    currentRotation.current = gsap.getProperty(discInner, "rotation") as number;
                },
                onDrag: function () {
                    currentRotation.current = this.rotation;
                },
                onDragEnd: function () {
                    // Resume idle rotation from current position after momentum settles
                    gsap.delayedCall(0.5, () => {
                        if (idleRotationRef.current) {
                            // Get current rotation after inertia
                            currentRotation.current = gsap.getProperty(discInner, "rotation") as number;
                            gsap.set(discInner, { rotation: currentRotation.current });
                            idleRotationRef.current.play();
                        }
                    });
                },
            })[0];

            return () => {
                idleRotationRef.current?.kill();
                draggable.kill();
            };
        }, []);

        // Expose method to start idle rotation (called by parent when STATE 2 completes)
        useEffect(() => {
            const handleStartRotation = () => {
                idleRotationRef.current?.play();
            };

            // Listen for custom event to start rotation
            window.addEventListener("startDiscRotation", handleStartRotation);
            return () => {
                window.removeEventListener("startDiscRotation", handleStartRotation);
            };
        }, []);

        return (
            <div
                ref={ref}
                className={`vinyl-disc absolute gpu-accelerate ${className}`}
                style={{
                    width: "var(--disc-size)",
                    height: "var(--disc-size)",
                    ...style,
                }}
            >
                {/* Outer disc surface with grooves */}
                <div
                    ref={discInnerRef}
                    className="vinyl-disc__outer absolute inset-0 rounded-full gpu-accelerate"
                    style={{ cursor: "grab" }}
                >
                    {/* Groove texture overlay */}
                    <div className="vinyl-disc__grooves absolute inset-0 rounded-full" />

                    {/* Highlight reflection */}
                    <div className="vinyl-disc__highlight absolute inset-0 rounded-full" />

                    {/* Noise/grain texture */}
                    <div className="vinyl-disc__noise absolute inset-0 rounded-full" />

                    {/* Center label */}
                    <div
                        className="vinyl-disc__label absolute rounded-full flex items-center justify-center"
                        style={{
                            width: "33%",
                            height: "33%",
                            top: "50%",
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                        }}
                    >
                        {/* Label text */}
                        <div className="text-center">
                            <p
                                className="font-medium tracking-widest uppercase"
                                style={{
                                    fontSize: "clamp(0.5rem, 1.5vw, 0.75rem)",
                                    color: "var(--text-muted)",
                                }}
                            >
                                MoodyPlayer
                            </p>
                        </div>

                        {/* Center spindle */}
                        <div
                            className="vinyl-disc__spindle absolute rounded-full"
                            style={{
                                width: "8%",
                                height: "8%",
                                top: "50%",
                                left: "50%",
                                transform: "translate(-50%, -50%)",
                            }}
                        />
                    </div>
                </div>
            </div>
        );
    }
);

VinylDisc.displayName = "VinylDisc";

export default VinylDisc;

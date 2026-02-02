"use client";

import { forwardRef } from "react";

interface NavbarProps {
    className?: string;
}

const Navbar = forwardRef<HTMLElement, NavbarProps>(
    ({ className = "" }, ref) => {
        return (
            <nav
                ref={ref}
                className={`navbar fixed top-0 left-0 right-0 z-50 opacity-0 ${className}`}
                style={{
                    transform: "translateY(-20px)",
                    padding: "var(--hero-padding)",
                }}
            >
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div
                            className="w-8 h-8 rounded-full"
                            style={{
                                background: "radial-gradient(circle, var(--disc-label-accent), var(--disc-label))",
                                boxShadow: "0 2px 10px rgba(0, 0, 0, 0.3)",
                            }}
                        />
                        <span className="font-medium text-lg tracking-tight">
                            MoodyPlayer
                        </span>
                    </div>

                    {/* Nav Links */}
                    <div className="hidden md:flex items-center gap-8">
                        <a
                            href="#"
                            className="text-sm transition-colors hover:text-white"
                            style={{ color: "var(--text-secondary)" }}
                        >
                            Experience
                        </a>
                        <a
                            href="#"
                            className="text-sm transition-colors hover:text-white"
                            style={{ color: "var(--text-secondary)" }}
                        >
                            How It Works
                        </a>
                        <a
                            href="#"
                            className="text-sm transition-colors hover:text-white"
                            style={{ color: "var(--text-secondary)" }}
                        >
                            About
                        </a>
                    </div>

                    {/* CTA */}
                    <button
                        className="px-5 py-2.5 text-sm font-medium rounded-full transition-all hover:scale-105"
                        style={{
                            background: "rgba(255, 255, 255, 0.1)",
                            backdropFilter: "blur(10px)",
                            border: "1px solid rgba(255, 255, 255, 0.1)",
                        }}
                    >
                        Get Started
                    </button>
                </div>
            </nav>
        );
    }
);

Navbar.displayName = "Navbar";

export default Navbar;

"use client";

import { useState } from "react";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className="w-full border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="text-xl font-bold bg-linear-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent hover:from-gray-700 hover:to-gray-500 transition-all duration-300"
                    >
                        TixCampus
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-1">
                        {[
                            { href: "/", label: "Event" },
                            { href: "/organizer", label: "Organizer" },
                            { href: "/dashboard", label: "Dashboard" },
                        ].map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-black rounded-lg hover:bg-gray-100 transition-all duration-200"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    {/* Desktop Button */}
                    <div className="hidden md:block">
                        <Link
                            href="/login"
                            className="inline-flex items-center justify-center px-5 py-2 text-sm font-medium text-white bg-linear-to-r from-gray-900 to-gray-800 rounded-lg hover:from-gray-800 hover:to-gray-700 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                        >
                            Sign In
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                        onClick={() => setOpen(!open)}
                        aria-label="Toggle menu"
                    >
                        {open ? (
                            <FiX className="text-2xl text-gray-700" />
                        ) : (
                            <FiMenu className="text-2xl text-gray-700" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown */}
            {open && (
                <div className="md:hidden border-t bg-white/95 backdrop-blur-md">
                    <div className="px-4 py-3 space-y-1">
                        {[
                            { href: "/", label: "Event" },
                            { href: "/organizer", label: "Organizer" },
                            { href: "/dashboard", label: "Dashboard" },
                        ].map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-black rounded-lg hover:bg-gray-50 transition-all duration-200"
                                onClick={() => setOpen(false)}
                            >
                                {item.label}
                            </Link>
                        ))}

                        <div className="pt-2">
                            <Link
                                href="/login"
                                className="flex items-center justify-center w-full px-4 py-3 text-base font-medium text-white bg-linear-to-r from-gray-900 to-gray-800 rounded-lg hover:from-gray-800 hover:to-gray-700 shadow-md hover:shadow-lg transition-all duration-200"
                                onClick={() => setOpen(false)}
                            >
                                Sign In
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
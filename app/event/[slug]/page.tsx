"use client";

import { usePathname } from "next/navigation";
import EventDetailClient from "./EventDetailClient";
import { events } from "@/data/events";


export default function EventDetailPage() {
    const pathname = usePathname();
    const slug = pathname?.split("/").pop() || "";

    const event = events.find((e) => e.slug === slug);

    if (!event) {
        return (
            <main className="min-h-screen flex flex-col items-center justify-center">
                <h1 className="text-2xl font-bold">Event tidak ditemukan</h1>
            </main>
        );
    }

    return <EventDetailClient event={event} />;
}

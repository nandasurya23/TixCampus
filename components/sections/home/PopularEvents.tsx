import Link from "next/link";
import Image from "next/image";
import { events } from "@/data/events";
import { FiCalendar, FiMapPin, FiTrendingUp, FiArrowRight } from "react-icons/fi";

export default function PopularEvents() {
    const popularEvents = events.slice(0, 3);

    return (
        <section className="px-4 sm:px-6 lg:px-8 py-20 bg-linear-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200 mb-4">
                        <FiTrendingUp className="text-red-500" />
                        <span className="text-sm font-medium text-gray-700">Trending Now</span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                        Event Populer
                    </h2>

                    <p className="text-gray-600">
                        Temukan event-event terpopuler yang sedang ramai dikunjungi
                    </p>
                </div>

                {/* Events Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {popularEvents.map((event, index) => {
                        const minPrice = Math.min(
                            ...event.tickets.map((ticket) => ticket.price)
                        );

                        return (
                            <div
                                key={event.id}
                                className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-gray-200"
                            >
                                {/* Image Banner */}
                                <div className="relative h-48 overflow-hidden">
                                    <Image
                                        src={event.banner}
                                        alt={event.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        loading="eager"
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent"></div>

                                    {/* Popular Badge */}
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-700 shadow-sm flex items-center gap-1">
                                        <FiTrendingUp className="w-3 h-3 text-red-500" />
                                        <span>Populer</span>
                                    </div>

                                    {/* Index Number */}
                                    <div className="absolute top-4 right-4 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center font-bold text-sm text-gray-700 shadow-sm">
                                        {index + 1}
                                    </div>

                                    {/* Event Date on Banner */}
                                    <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-white flex items-center gap-1">
                                        <FiCalendar className="w-3 h-3" />
                                        <span>{event.date}</span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    {/* Title */}
                                    <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-gray-700 transition-colors">
                                        {event.title}
                                    </h3>

                                    {/* Location */}
                                    <div className="flex items-center gap-2 text-gray-500 mb-4">
                                        <FiMapPin className="w-4 h-4 shrink-0" />
                                        <span className="text-sm">{event.location}</span>
                                    </div>

                                    {/* Price */}
                                    <div className="mb-4">
                                        <p className="text-xs text-gray-500 mb-1">Mulai dari</p>
                                        <p className="text-2xl font-bold text-gray-900">
                                            Rp {minPrice.toLocaleString()}
                                        </p>
                                    </div>

                                    {/* Divider */}
                                    <div className="border-t border-gray-100 my-4"></div>

                                    {/* CTA Button */}
                                    <Link
                                        href={`/event/${event.slug}`}
                                        className="group/btn inline-flex items-center justify-between w-full px-4 py-3 bg-linear-to-r from-gray-900 to-gray-800 text-white rounded-xl hover:from-gray-800 hover:to-gray-700 transition-all duration-200 shadow-md hover:shadow-lg"
                                    >
                                        <span className="font-medium">Lihat Detail</span>
                                        <FiArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform duration-200" />
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* View All Button */}
                <div className="text-center mt-12">
                    <Link
                        href="/events"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-200 text-gray-700 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md"
                    >
                        <span className="font-medium">Lihat Semua Event</span>
                        <FiArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
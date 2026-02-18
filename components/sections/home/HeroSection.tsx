import Link from "next/link";
import {
    FiCalendar,
    FiCode,
    FiTrendingUp,
    FiUsers,
    FiDownload,
    FiArrowRight,
    FiCheckCircle,
    FiZap
} from "react-icons/fi";

export default function HeroSection() {
    return (
        <section className="relative overflow-hidden bg-linear-to-b from-white to-gray-50 pt-20 pb-28">
            {/* Background Decoration */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-linear-to-br from-gray-200 to-gray-300 rounded-full opacity-20 blur-3xl"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-linear-to-tr from-gray-300 to-gray-400 rounded-full opacity-20 blur-3xl"></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-4xl mx-auto">
                    {/* Badge with Icon */}
                    <div className="inline-flex items-center bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full px-4 py-1.5 mb-8 shadow-sm">
                        <FiZap className="w-4 h-4 text-yellow-500 mr-2" />
                        <span className="text-sm font-medium text-gray-700">
                            #1 Platform Ticketing untuk Kampus & Komunitas
                        </span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                        <span className="bg-linear-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent">
                            Ticketing Modern untuk
                        </span>
                        <br />
                        <span className="bg-linear-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                            Event Kampus & Komunitas
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Platform all-in-one untuk organizer: jual tiket, QR scanning, dashboard,
                        dan laporan peserta. Gratis selamanya untuk event kampus!
                    </p>

                    {/* CTA Buttons */}
                    <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link
                            href="/organizer/register"
                            className="group relative px-8 py-4 bg-linear-to-r from-gray-900 to-gray-800 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 overflow-hidden inline-flex items-center gap-2"
                        >
                            <span className="relative z-10">Buat Event Gratis</span>
                            <FiArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform duration-200" />
                            <div className="absolute inset-0 bg-linear-to-r from-gray-800 to-gray-700 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                        </Link>

                        <Link
                            href="/explore"
                            className="px-8 py-4 bg-white text-gray-700 rounded-xl font-semibold border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 inline-flex items-center gap-2"
                        >
                            <FiCalendar className="w-5 h-5" />
                            Jelajahi Event
                        </Link>
                    </div>

                    {/* Stats with Icons */}
                    <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
                        {[
                            { label: "Event Terselenggara", value: "500+", icon: FiCalendar },
                            { label: "Tiket Terjual", value: "50K+", icon: FiUsers },
                            { label: "Scan QR Code", value: "100K+", icon: FiCode },
                        ].map((stat) => (
                            <div key={stat.label} className="text-center group">
                                <div className="inline-flex items-center justify-center w-14 h-14 bg-linear-to-br from-gray-100 to-gray-200 rounded-2xl mb-3 group-hover:scale-110 group-hover:shadow-md transition-all duration-200">
                                    <stat.icon className="w-6 h-6 text-gray-700" />
                                </div>
                                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                                <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* Feature Preview with Icons */}
                    <div className="mt-20 relative">
                        <div className="absolute inset-0 flex items-center" aria-hidden="true">
                            <div className="w-full border-t border-gray-200"></div>
                        </div>
                        <div className="relative flex justify-center">
                            <span className="px-4 bg-linear-to-b from-white to-gray-50 text-sm font-medium text-gray-500 inline-flex items-center gap-2">
                                <FiCheckCircle className="w-4 h-4 text-green-500" />
                                Fitur Unggulan
                            </span>
                        </div>

                        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                            {[
                                {
                                    title: "QR Code Scanning",
                                    description: "Scan tiket real-time untuk check-in peserta",
                                    icon: FiCode,
                                    color: "from-blue-500 to-blue-600",
                                },
                                {
                                    title: "Dashboard Real-time",
                                    description: "Pantau penjualan tiket secara langsung",
                                    icon: FiTrendingUp,
                                    color: "from-green-500 to-green-600",
                                },
                                {
                                    title: "Laporan Otomatis",
                                    description: "Export laporan peserta dengan satu klik",
                                    icon: FiDownload,
                                    color: "from-purple-500 to-purple-600",
                                },
                            ].map((feature) => (
                                <div
                                    key={feature.title}
                                    className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-200 group"
                                >
                                    <div className={`w-12 h-12 bg-linear-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                                        <feature.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                                    <p className="text-sm text-gray-600">{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Trusted By with Icons */}
                    <div className="mt-20">
                        <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-6 inline-flex items-center gap-2">
                            <FiUsers className="w-4 h-4" />
                            Dipercaya oleh
                        </p>
                        <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
                            {[
                                { name: "Universitas Indonesia", icon: FiZap },
                                { name: "ITB", icon: FiZap },
                                { name: "UGM", icon: FiZap },
                                { name: "BINUS", icon: FiZap },
                            ].map((company, i) => (
                                <div
                                    key={i}
                                    className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors duration-200"
                                >
                                    <company.icon className="w-5 h-5" />
                                    <span className="text-sm font-medium">{company.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Additional Trust Signal */}
                    <div className="mt-12 flex justify-center items-center gap-2 text-sm text-gray-500">
                        <FiCheckCircle className="w-4 h-4 text-green-500" />
                        <span>Free forever for campus events</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full mx-2"></span>
                        <FiCheckCircle className="w-4 h-4 text-green-500" />
                        <span>No credit card required</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
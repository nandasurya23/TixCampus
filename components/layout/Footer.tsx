import Link from "next/link";
import { FaInstagram, FaTwitter, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-linear-to-b from-gray-50 to-white border-t border-gray-200">
            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid gap-12 md:grid-cols-4 lg:grid-cols-5">

                    <div className="lg:col-span-2">
                        <h2 className="text-2xl font-bold bg-linear-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                            TixCampus
                        </h2>
                        <p className="mt-4 text-gray-600 text-sm leading-relaxed max-w-md">
                            Platform ticketing event kampus & komunitas. Beli tiket cepat, masuk
                            event gampang dengan QR Code. Bergabung dengan ribuan event lainnya.
                        </p>

                        {/* Contact Info */}
                        <div className="mt-6 space-y-3">
                            <div className="flex items-center gap-3 text-gray-600">
                                <FaEnvelope className="text-gray-400" />
                                <span className="text-sm">support@tixcampus.com</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-600">
                                <FaPhone className="text-gray-400" />
                                <span className="text-sm">+62 123 4567 890</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-600">
                                <FaMapMarkerAlt className="text-gray-400" />
                                <span className="text-sm">Jakarta, Indonesia</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links - Produk */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Produk</h3>
                        <ul className="space-y-3">
                            {[
                                { href: "/", label: "Cari Event" },
                                { href: "/checkout", label: "Checkout Tiket" },
                                { href: "/scan", label: "QR Scanner" },
                                { href: "/events", label: "Event Populer" },
                            ].map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-gray-600 hover:text-gray-900 text-sm transition-all duration-200 hover:translate-x-1 inline-block"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* For Organizer */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Organizer</h3>
                        <ul className="space-y-3">
                            {[
                                { href: "/organizer", label: "Buat Event" },
                                { href: "/dashboard", label: "Dashboard" },
                                { href: "/pricing", label: "Harga Paket" },
                                { href: "/organizer/guide", label: "Panduan" },
                            ].map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-gray-600 hover:text-gray-900 text-sm transition-all duration-200 hover:translate-x-1 inline-block"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company & Support */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Perusahaan</h3>
                        <ul className="space-y-3">
                            {[
                                { href: "/about", label: "Tentang Kami" },
                                { href: "/contact", label: "Kontak" },
                                { href: "/support", label: "Support" },
                                { href: "/blog", label: "Blog" },
                                { href: "/careers", label: "Karir" },
                            ].map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-gray-600 hover:text-gray-900 text-sm transition-all duration-200 hover:translate-x-1 inline-block"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Newsletter Section */}
                <div className="mt-16 pt-8 border-t border-gray-200">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="text-center md:text-left">
                            <h4 className="font-semibold text-gray-900">Dapatkan Update Event Terbaru</h4>
                            <p className="text-sm text-gray-600 mt-1">
                                Langganan newsletter untuk info event menarik di kotamu
                            </p>
                        </div>

                        <div className="flex w-full md:w-auto">
                            <input
                                type="email"
                                placeholder="Email kamu"
                                className="flex-1 md:w-64 px-4 py-2 rounded-l-lg border border-gray-300 text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent text-sm"
                            />
                            <button className="px-6 py-2 bg-linear-to-r from-gray-900 to-gray-800 text-white rounded-r-lg hover:from-gray-800 hover:to-gray-700 transition-all duration-200 text-sm font-medium">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-200 bg-gray-50/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        {/* Copyright */}
                        <p className="text-sm text-gray-500 order-2 md:order-1">
                            © {currentYear} TixCampus. All rights reserved.
                        </p>

                        {/* Social Links */}
                        <div className="flex items-center gap-4 order-1 md:order-2">
                            <span className="text-sm text-gray-500 hidden sm:inline">
                                Follow kami:
                            </span>
                            <div className="flex gap-3">
                                {[
                                    { Icon: FaInstagram, href: "#", label: "Instagram" },
                                    { Icon: FaTwitter, href: "#", label: "Twitter" },
                                    { Icon: FaLinkedin, href: "#", label: "LinkedIn" },
                                ].map(({ Icon, href, label }) => (
                                    <Link
                                        key={label}
                                        href={href}
                                        className="text-gray-500 hover:text-gray-900 transition-all duration-200 hover:scale-110"
                                        aria-label={label}
                                    >
                                        <Icon className="text-xl" />
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Legal Links */}
                        <div className="flex gap-6 text-xs text-gray-400 order-3">
                            <Link href="/privacy" className="hover:text-gray-600 transition-colors">
                                Privacy Policy
                            </Link>
                            <Link href="/terms" className="hover:text-gray-600 transition-colors">
                                Terms of Service
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
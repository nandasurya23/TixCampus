"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { toast } from "sonner";
import QRCode from "react-qr-code";
import {
    FiCalendar,
    FiClock,
    FiMapPin,
    FiUser,
    FiMail,
    FiDownload,
    FiSend,
    FiCheckCircle,
    FiAlertCircle,
    FiArrowLeft,
    FiShoppingBag,
    FiCreditCard,
    FiFileText
} from "react-icons/fi";

interface Ticket {
    name: string;
    price: number;
    quota: number;
}

interface Event {
    banner: string;
    title: string;
    date: string;
    time: string;
    location: string;
    description: string;
    highlights: string[];
    tickets: Ticket[];
    organizer: { name: string; email: string };
    terms: string[];
}

export default function EventDetailClient({ event }: { event: Event }) {
    const [selectedTicket, setSelectedTicket] = useState(
        event.tickets[0] || { name: "", price: 0, quota: 0 }
    );
    const [quantity, setQuantity] = useState(1);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [step, setStep] = useState<"form" | "payment" | "success">("form");

    const totalPrice = selectedTicket.price * quantity;

    const handleCheckout = () => {
        if (!name || !email) return toast.error("Nama dan email wajib diisi!");
        if (quantity > selectedTicket.quota)
            return toast.error("Quantity melebihi kuota tiket tersedia!");

        setStep("payment");
        setTimeout(() => {
            setStep("success");
            toast.success("Pembayaran berhasil!");
        }, 2000);
    };

    const handleSendEmail = () => {
        toast.success(`Tiket telah dikirim ke ${email}`);
    };

    const handleDownload = () => {
        const canvas = document.getElementById("qr-ticket") as HTMLCanvasElement;
        if (!canvas) return;
        const url = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = url;
        link.download = `${event.title}-${selectedTicket.name}.png`;
        link.click();
    };

    return (
        <main className="min-h-screen bg-linear-to-b from-white to-gray-50">
            <Navbar />

            {/* Banner with Gradient Overlay */}
            {event.banner && (
                <div className="w-full h-[40vh] md:h-[50vh] relative">
                    <Image
                        src={event.banner}
                        alt={event.title}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/30 to-transparent"></div>

                    {/* Back Button */}
                    <Link
                        href="/"
                        className="absolute top-24 left-4 md:left-8 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition-colors duration-200"
                    >
                        <FiArrowLeft className="w-5 h-5 text-gray-700" />
                    </Link>
                </div>
            )}

            <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 pb-20">
                {step === "form" && (
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Event Info Card */}
                            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                    {event.title}
                                </h1>

                                <div className="flex flex-wrap gap-4 mb-6">
                                    <div className="flex items-center gap-2 text-gray-600 bg-gray-50 px-4 py-2 rounded-full">
                                        <FiCalendar className="w-4 h-4" />
                                        <span className="text-sm">{event.date}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600 bg-gray-50 px-4 py-2 rounded-full">
                                        <FiClock className="w-4 h-4" />
                                        <span className="text-sm">{event.time}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600 bg-gray-50 px-4 py-2 rounded-full">
                                        <FiMapPin className="w-4 h-4" />
                                        <span className="text-sm">{event.location}</span>
                                    </div>
                                </div>

                                <div className="prose max-w-none">
                                    <p className="text-gray-600 leading-relaxed">{event.description}</p>
                                </div>
                            </div>

                            {/* Highlights */}
                            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                    <FiCheckCircle className="w-6 h-6 text-green-500" />
                                    Highlight Event
                                </h2>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {event.highlights.map((h, i) => (
                                        <div key={i} className="flex items-start gap-3">
                                            <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-0.5">
                                                <FiCheckCircle className="w-3 h-3 text-green-600" />
                                            </div>
                                            <span className="text-gray-700">{h}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Organizer */}
                            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">Organizer</h2>
                                <div className="flex items-start gap-4">
                                    <div className="w-16 h-16 bg-linear-to-br from-gray-200 to-gray-300 rounded-2xl flex items-center justify-center">
                                        <FiUser className="w-8 h-8 text-gray-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg text-gray-900">{event.organizer.name}</h3>
                                        <p className="text-gray-500 flex items-center gap-2 mt-1">
                                            <FiMail className="w-4 h-4" />
                                            {event.organizer.email}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Terms */}
                            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                    <FiFileText className="w-6 h-6 text-gray-700" />
                                    Syarat & Ketentuan
                                </h2>
                                <ul className="space-y-3">
                                    {event.terms.map((term, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <FiAlertCircle className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                                            <span className="text-gray-600 text-sm">{term}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Checkout Sidebar */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-24 bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                    <FiShoppingBag className="w-5 h-5" />
                                    Beli Tiket
                                </h2>

                                {/* Ticket Selection */}
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Pilih Tiket
                                        </label>
                                        <select
                                            value={selectedTicket.name}
                                            onChange={(e) =>
                                                setSelectedTicket(
                                                    event.tickets.find((t) => t.name === e.target.value)!
                                                )
                                            }
                                            className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-400 focus:border-transparent transition-all duration-200 bg-white text-gray-700"
                                        >
                                            {event.tickets.map((t) => (
                                                <option key={t.name} value={t.name}>
                                                    {t.name} - Rp {t.price.toLocaleString()} (Sisa: {t.quota})
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Jumlah Tiket
                                        </label>
                                        <input
                                            type="number"
                                            min={1}
                                            max={selectedTicket.quota}
                                            value={quantity}
                                            onChange={(e) => setQuantity(Number(e.target.value))}
                                            className="w-full p-3 border border-gray-200 text-gray-700 rounded-xl focus:ring-2 focus:ring-gray-400 focus:border-transparent transition-all duration-200"
                                            placeholder="Quantity"
                                        />
                                        {selectedTicket.quota < 10 && (
                                            <p className="text-xs text-orange-500 mt-1">
                                                ⚡ Hanya sisa {selectedTicket.quota} tiket!
                                            </p>
                                        )}
                                    </div>

                                    {/* Price Summary */}
                                    <div className="bg-gray-50 rounded-xl p-4">
                                        <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
                                            <span>Harga tiket</span>
                                            <span>Rp {selectedTicket.price.toLocaleString()} x {quantity}</span>
                                        </div>
                                        <div className="flex justify-between items-center font-bold text-lg text-gray-900 pt-2 border-t border-gray-200">
                                            <span>Total</span>
                                            <span>Rp {totalPrice.toLocaleString()}</span>
                                        </div>
                                    </div>

                                    {/* Personal Info */}
                                    <div className="space-y-3 pt-2">
                                        <input
                                            type="text"
                                            placeholder="Nama Lengkap"
                                            className="w-full p-3 border border-gray-200 text-gray-700 rounded-xl focus:ring-2 focus:ring-gray-400 focus:border-transparent transition-all duration-200"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                        />
                                        <input
                                            type="email"
                                            placeholder="Email"
                                            className="w-full p-3 border border-gray-200 text-gray-700 rounded-xl focus:ring-2 focus:ring-gray-400 focus:border-transparent transition-all duration-200"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                    </div>

                                    {/* Checkout Button */}
                                    <button
                                        onClick={handleCheckout}
                                        className="w-full py-4 bg-linear-to-r from-gray-900 to-gray-800 text-white rounded-xl font-semibold hover:from-gray-800 hover:to-gray-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                                    >
                                        <FiCreditCard className="w-5 h-5" />
                                        Bayar Sekarang
                                    </button>

                                    {/* Trust Badge */}
                                    <p className="text-xs text-gray-500 text-center mt-4">
                                        🔒 Pembayaran aman & terenkripsi
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {step === "payment" && (
                    <div className="min-h-[60vh] flex flex-col items-center justify-center">
                        <div className="bg-white rounded-2xl shadow-xl p-12 text-center max-w-md">
                            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-blue-50 flex items-center justify-center animate-pulse">
                                <FiCreditCard className="w-8 h-8 text-blue-500" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-3">
                                Memproses Pembayaran
                            </h2>
                            <p className="text-gray-500">
                                Mohon tunggu sebentar, jangan tutup halaman ini...
                            </p>
                            <div className="mt-8 w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-linear-to-r from-gray-900 to-gray-700 h-2 rounded-full animate-progress"></div>
                            </div>
                        </div>
                    </div>
                )}

                {step === "success" && (
                    <div className="min-h-[60vh] flex items-center justify-center">
                        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl w-full">
                            <div className="text-center mb-8">
                                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                                    <FiCheckCircle className="w-10 h-10 text-green-600" />
                                </div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                                    Pembayaran Berhasil! 🎉
                                </h2>
                                <p className="text-gray-600">
                                    Tiket kamu sudah siap, cek email atau download sekarang
                                </p>
                            </div>

                            {/* Ticket Card */}
                            <div className="bg-linear-to-br from-gray-50 to-white rounded-xl border-2 border-gray-200 p-6 mb-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="font-bold text-xl text-gray-900">{event.title}</h3>
                                        <p className="text-gray-500 text-sm mt-1">{event.date} • {event.time}</p>
                                    </div>
                                    <div className="bg-green-100 px-3 py-1 rounded-full text-xs font-semibold text-green-700">
                                        Active
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div>
                                        <p className="text-xs text-gray-500">Tipe Tiket</p>
                                        <p className="font-medium text-gray-900">{selectedTicket.name}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500">Quantity</p>
                                        <p className="font-medium text-gray-900">{quantity} tiket</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500">Nama</p>
                                        <p className="font-medium text-gray-900">{name}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500">Total</p>
                                        <p className="font-medium text-gray-900">Rp {totalPrice.toLocaleString()}</p>
                                    </div>
                                </div>

                                <div className="border-t border-dashed border-gray-200 pt-4">
                                    <div className="flex justify-center my-2">
                                        <QRCode
                                            id="qr-ticket"
                                            value={`Event: ${event.title}\nTicket: ${selectedTicket.name}\nQty: ${quantity}\nName: ${name}\nEmail: ${email}`}
                                            size={180}
                                            className="p-2 bg-white rounded-lg"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-3">
                                <button
                                    onClick={handleDownload}
                                    className="flex-1 py-3 bg-linear-to-r from-gray-900 to-gray-800 text-white rounded-xl font-semibold hover:from-gray-800 hover:to-gray-700 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                                >
                                    <FiDownload className="w-5 h-5" />
                                    Download Tiket
                                </button>
                                <button
                                    onClick={handleSendEmail}
                                    className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                                >
                                    <FiSend className="w-5 h-5" />
                                    Kirim ke Email
                                </button>
                            </div>

                            {/* Additional Info */}
                            <p className="text-xs text-center text-gray-400 mt-6">
                                Tiket juga sudah dikirim ke {email}. Cek folder spam jika tidak masuk.
                            </p>
                        </div>
                    </div>
                )}
            </section>

            <Footer />

            {/* Add custom animation */}
            <style jsx>{`
        @keyframes progress {
          0% { width: 0%; }
          50% { width: 70%; }
          100% { width: 100%; }
        }
        .animate-progress {
          animation: progress 2s ease-in-out forwards;
        }
      `}</style>
        </main>
    );
}
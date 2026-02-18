"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { events } from "@/data/events";

export default function CheckoutPage({ params }: { params: { id: string } }) {
  const searchParams = useSearchParams();
  const ticketName = searchParams.get("ticket") || "";

  const event = events.find((e) => e.id.toString() === params.id);

  const initialTicket =
    event?.tickets.find((t) => t.name === ticketName) ||
    event?.tickets[0] || { name: "", price: 0, quota: 0 };

  const [selectedTicket, setSelectedTicket] = useState(initialTicket);
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  if (!event) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold">Event tidak ditemukan</h1>
      </main>
    );
  }

  const totalPrice = selectedTicket.price * quantity;

  function handleCheckout() {
    if (!name || !email) {
      toast.error("Nama dan email wajib diisi!");
      return;
    }

    if (quantity > selectedTicket.quota) {
      toast.error("Quantity melebihi kuota tiket tersedia!");
      return;
    }

    toast.success(
      `Checkout berhasil! Total Rp ${totalPrice.toLocaleString()}. Tiket akan dikirim via email.`
    );
  }

  return (
    <main>
      <Navbar />

      <section className="max-w-xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold mb-6">Checkout Tiket</h1>

        {/* Event Info */}
        <div className="mb-8 p-6 border rounded-2xl bg-gray-50">
          <h2 className="text-xl font-semibold">{event.title}</h2>
          <p className="text-gray-600 mt-1">
            {event.date} • {event.time}
          </p>
          <p className="text-gray-600">{event.location}</p>
        </div>

        {/* Ticket Selection */}
        <div className="mb-8 p-6 border rounded-2xl bg-gray-50 space-y-4">
          <h2 className="text-xl font-semibold mb-2">Pilih Ticket</h2>

          <select
            value={selectedTicket.name}
            onChange={(e) =>
              setSelectedTicket(
                event.tickets.find((t) => t.name === e.target.value)!
              )
            }
            className="w-full p-3 border rounded-xl"
          >
            {event.tickets.map((ticket) => (
              <option key={ticket.name} value={ticket.name}>
                {ticket.name} - Rp {ticket.price.toLocaleString()} (Kuota:{" "}
                {ticket.quota})
              </option>
            ))}
          </select>

          {/* Quantity */}
          <input
            type="number"
            min={1}
            max={selectedTicket.quota}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-full p-3 border rounded-xl"
            placeholder="Quantity"
          />

          <p className="text-gray-700 font-semibold">
            Total: Rp {totalPrice.toLocaleString()}
          </p>
        </div>

        {/* Buyer Info */}
        <div className="mb-8 space-y-4">
          <input
            type="text"
            placeholder="Nama Lengkap"
            className="w-full p-3 border rounded-xl"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded-xl"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button
          onClick={handleCheckout}
          className="w-full py-3 rounded-xl bg-black text-white text-lg hover:bg-gray-800 transition"
        >
          Bayar Sekarang
        </button>
      </section>

      <Footer />
    </main>
  );
}


import { FiSearch, FiShoppingCart, FiCamera, FiCheckCircle, FiArrowRight } from "react-icons/fi";

export default function HowItWorks() {
    const steps = [
        {
            title: "Pilih Event",
            description: "Jelajahi berbagai event menarik dari kampus dan komunitas di sekitarmu",
            icon: FiSearch,
            color: "from-blue-500 to-blue-600",
            bgColor: "bg-blue-50",
        },
        {
            title: "Checkout Tiket",
            description: "Pilih jenis tiket, lakukan pembayaran mudah via berbagai metode",
            icon: FiShoppingCart,
            color: "from-green-500 to-green-600",
            bgColor: "bg-green-50",
        },
        {
            title: "Scan QR Masuk",
            description: "Tunjukkan QR code di pintu masuk dan scan untuk check-in instan",
            icon: FiCamera,
            color: "from-purple-500 to-purple-600",
            bgColor: "bg-purple-50",
        },
    ];

    return (
        <section className="px-4 sm:px-6 lg:px-8 py-24 bg-linear-to-b from-white to-gray-50 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-linear-to-br from-gray-100 to-gray-200 rounded-full opacity-30 blur-3xl"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-linear-to-tr from-gray-200 to-gray-300 rounded-full opacity-30 blur-3xl"></div>
            </div>

            <div className="relative max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200 mb-4">
                        <FiCheckCircle className="text-green-500" />
                        <span className="text-sm font-medium text-gray-700">Simple & Mudah</span>
                    </div>

                    {/* Title */}
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                        Cara Kerja
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-gray-800 to-gray-600"> TixCampus</span>
                    </h2>

                    {/* Description */}
                    <p className="text-lg text-gray-600">
                        Hanya 3 langkah mudah untuk menikmati event favoritmu
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid md:grid-cols-3 gap-8 lg:gap-12 relative">
                    {/* Connecting Line (hidden on mobile) */}
                    <div className="hidden md:block absolute top-24 left-1/2 transform -translate-x-1/2 w-2/3 h-0.5 bg-linear-to-r from-transparent via-gray-300 to-transparent"></div>

                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <div key={index} className="relative group">
                                {/* Step Number */}
                                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                                    <div className="w-8 h-8 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center font-bold text-sm text-gray-700 group-hover:border-gray-400 transition-colors duration-300">
                                        {index + 1}
                                    </div>
                                </div>

                                {/* Card */}
                                <div className="pt-8 px-6 pb-8 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden group">
                                    {/* Background Gradient on Hover */}
                                    <div className={`absolute inset-0 bg-linear-to-br ${step.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>

                                    {/* Icon Container */}
                                    <div className={`w-20 h-20 mx-auto ${step.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 relative`}>
                                        <div className={`absolute inset-0 bg-linear-to-br ${step.color} rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
                                        <Icon className={`w-10 h-10 text-gray-700 group-hover:text-gray-900 transition-colors duration-300`} />
                                    </div>

                                    {/* Content */}
                                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors">
                                        {step.title}
                                    </h3>

                                    <p className="text-gray-600 text-sm leading-relaxed mb-6">
                                        {step.description}
                                    </p>

                                    {/* Step Indicator */}
                                    <div className="flex items-center justify-center gap-1 text-xs text-gray-400">
                                        <span>Step {index + 1}</span>
                                        <FiArrowRight className="w-3 h-3" />
                                        <span>of 3</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Additional Info */}
                <div className="mt-16 text-center">
                    <div className="inline-flex flex-wrap items-center justify-center gap-4 px-6 py-3 bg-white rounded-full border border-gray-200 shadow-sm">
                        <span className="text-sm text-gray-600">✨ Mulai dari Rp 0 untuk event kampus</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span className="text-sm text-gray-600">⚡ Proses kurang dari 2 menit</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span className="text-sm text-gray-600">🔒 Aman & Terpercaya</span>
                    </div>
                </div>

                {/* Demo/CTA */}
                <div className="mt-12 text-center">
                    <button className="inline-flex items-center gap-2 px-6 py-3 bg-linear-to-r from-gray-900 to-gray-800 text-white rounded-xl hover:from-gray-800 hover:to-gray-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                        <span className="font-medium">Lihat Demo Cara Kerja</span>
                        <FiArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </section>
    );
}
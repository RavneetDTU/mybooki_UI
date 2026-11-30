import { useState } from "react";
import { Link } from "react-router-dom";
import Navigation from "./Navigation";
import EnhancedVoiceAnimation from "./landingpage/enhanced-voice-animation";
import AnimatedBackground from "./landingpage/animated-background";
import EarlyAccessModal from "./landingpage/early-access-modal";
import BookSetupModal from "./landingpage/book-setup-modal";
import { ComparisonTable } from "./landingpage/comparision-table";
import CustomerReview from "./landingpage/customer-review";
import { useModalStore } from "../lib/store";
import Footer from "./landingpage/footer";
import BookingChannels from "./landingpage/booking-channels";
import HeroDemoLauncher from "./landingpage/hero-demo-launcher";
import PhoneCallPreviewModal from "./landingpage/booking-demo/PhoneCallPreviewModal";
import WebsiteWidgetPreviewModal from "./landingpage/booking-demo/WebsiteWidgetPreviewModal";
import WhatsAppPreviewModal from "./landingpage/booking-demo/WhatsAppPreviewModal";

export default function LandingPage() {
    const { openEarlyAccess, openBookSetup } = useModalStore();
    const [activeDemo, setActiveDemo] = useState(null);

    const closeDemo = () => setActiveDemo(null);
    const captureLead = (openLead) => {
        setActiveDemo(null);
        openLead();
    };

    const features = [
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 sm:w-8 sm:h-8 text-indigo-600">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
            ),
            title: "24/7 Phone Support",
            description: "Never miss a call again with AI that answers instantly",
            gradient: "from-indigo-600/10 to-indigo-500/10",
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-500">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
            ),
            title: "WhatsApp Integration",
            description: "Handle bookings and queries on your customers' favorite platform",
            gradient: "from-emerald-500/10 to-emerald-400/10",
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 sm:w-8 sm:h-8 text-indigo-600">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                </svg>
            ),
            title: "Smart Scheduling",
            description: "Automatic booking management with calendar sync",
            gradient: "from-indigo-600/10 to-emerald-500/10",
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-500">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            ),
            title: "Customer Delight",
            description: "Personalized service that makes customers feel valued",
            gradient: "from-emerald-500/10 to-indigo-600/10",
        },
    ];

    const stats = [
        { number: "90%", label: "Fewer Missed Calls" },
        { number: "3x", label: "More Bookings" },
        { number: "24/7", label: "Availability" },
        { number: "99%", label: "Customer Satisfaction" },
    ];

    return (
        <div className="min-h-screen bg-snow relative overflow-hidden pt-16">
            <AnimatedBackground />
            <div className="relative z-10">
                <Navigation />
            </div>

            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center px-4 py-12 md:py-16">
                <div className="max-w-7xl flex flex-col-reverse md:flex-row gap-8 md:gap-12 lg:gap-16 items-center relative">

                    {/* LEFT SIDE */}
                    <div className="space-y-6 md:space-y-8 animate-fade-in-up order-2 lg:order-1">
                        <div className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 bg-gradient-to-r from-indigo-600/10 to-emerald-500/10 rounded-full border border-indigo-600/20">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="w-3 h-3 sm:w-4 sm:h-4 text-indigo-600 mr-1.5 sm:mr-2"
                            >
                                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                            </svg>
                            <span className="text-xs sm:text-sm font-medium text-graphite">
                                AI-Powered Restaurant Assistant
                            </span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-semibold text-graphite leading-tight">
                            Your AI Front Desk,{" "}
                            <span className="bg-gradient-to-r from-indigo-600 to-emerald-500 bg-clip-text text-transparent">
                                24/7
                            </span>{" "}
                            – Never Miss a Reservation Again
                        </h1>

                        <p className="text-base sm:text-lg lg:text-xl text-graphite/70 leading-relaxed max-w-2xl">
                            AI-powered phone and WhatsApp agents that take bookings, send reminders, and delight your customers with instant, personalized service.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                            <button
                                onClick={openEarlyAccess}
                                className="group inline-flex items-center justify-center cursor-pointer border-2 border-indigo-600 text-indigo-600 px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl font-medium hover:bg-indigo-600 hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl"
                            >
                                Get Early Access
                            </button>

                            <button
                                onClick={openBookSetup}
                                className="group inline-flex items-center justify-center bg-white cursor-pointer text-graphite px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl font-medium border border-gray-200 hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl"
                            >
                                Book Free Setup
                            </button>

                            <Link
                                to="/whatsapp-setup"
                                className="group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap cursor-pointer bg-[#25D366] text-white px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl font-medium hover:bg-[#1ebe5d] transition-all duration-300 shadow-lg hover:shadow-xl"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                                </svg>
                                Connect WhatsApp
                            </Link>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2 sm:pt-4">
                            <div className="flex items-center space-x-2">
                                <div className="flex -space-x-2">
                                    {[...Array(3)].map((_, i) => (
                                        <div
                                            key={i}
                                            className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-indigo-600 to-emerald-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-medium"
                                        >
                                            {String.fromCharCode(65 + i)}
                                        </div>
                                    ))}
                                </div>
                                <span className="text-xs sm:text-sm text-graphite/60">
                                    500+ restaurants trust us
                                </span>
                            </div>
                            <div className="flex items-center space-x-1">
                                {[...Array(5)].map((_, i) => (
                                    <svg
                                        key={i}
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400"
                                    >
                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                    </svg>
                                ))}
                                <span className="text-xs sm:text-sm text-graphite/60 ml-1">
                                    4.9/5 rating
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="h-full flex flex-col items-center justify-center gap-8 md:gap-14 animate-slide-in-right order-1 lg:order-2">
                        <EnhancedVoiceAnimation />

                        <HeroDemoLauncher onOpenDemo={setActiveDemo} />
                        <div className="flex flex-col">
                            <p>Booki AI is ready to take your call! </p>
                            <p>📞 US: +1 503 748 3026 </p>
                            <p>📞 South Africa: +27 87 250 2261</p>
                        </div>
                    </div>
                </div>
            </section>

            <BookingChannels
                onOpenDemo={setActiveDemo}
                onEarlyAccess={openEarlyAccess}
                onBookSetup={openBookSetup}
            />

            {/* Features */}
            <section className="relative py-16 md:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <div key={index} className={`p-6 rounded-2xl bg-gradient-to-br ${feature.gradient}`}>
                            <div className="flex justify-center mb-4">{feature.icon}</div>
                            <h3 className="text-lg font-semibold text-center">{feature.title}</h3>
                            <p className="text-sm text-center text-graphite/70">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Comparison */}
            <section className="relative py-16 md:py-24 bg-gradient-to-br from-snow to-indigo-50">
                <div className="max-w-5xl mx-auto px-4">
                    <ComparisonTable />
                </div>
            </section>

            {/* Stats */}
            <section className="relative py-16 md:py-24 bg-white">
                <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center p-6 rounded-xl bg-gradient-to-br from-indigo-50 to-emerald-50">
                            <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-emerald-500 bg-clip-text text-transparent">
                                {stat.number}
                            </div>
                            <div className="text-sm text-graphite/70">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Reviews */}
            <section className="relative py-16 md:py-24 bg-gradient-to-br from-snow to-indigo-50">
                <div className="max-w-6xl mx-auto px-4">
                    <CustomerReview />
                </div>
            </section>

            {/* Footer */}
            <Footer />

            <EarlyAccessModal />
            <BookSetupModal />

            <PhoneCallPreviewModal
                isOpen={activeDemo === "phone"}
                onClose={closeDemo}
                onEarlyAccess={() => captureLead(openEarlyAccess)}
                onBookSetup={() => captureLead(openBookSetup)}
            />
            <WebsiteWidgetPreviewModal
                isOpen={activeDemo === "widget"}
                onClose={closeDemo}
                onEarlyAccess={() => captureLead(openEarlyAccess)}
                onBookSetup={() => captureLead(openBookSetup)}
            />
            <WhatsAppPreviewModal
                isOpen={activeDemo === "whatsapp"}
                onClose={closeDemo}
                onEarlyAccess={() => captureLead(openEarlyAccess)}
                onBookSetup={() => captureLead(openBookSetup)}
            />
        </div>
    );
}
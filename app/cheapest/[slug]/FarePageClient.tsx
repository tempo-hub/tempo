"use client";

import { ROUTES, VEHICLES, calculateFare, type TaxiRoute } from "@/lib/data";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Shield,
  ChevronRight,
  CheckCircle2,
  Users,
  Calendar,
  ArrowRight,
  Sparkles,
  TrendingDown,
  Zap,
  IndianRupee,
  Headphones,
  Bus,
  ClipboardCheck,
  Smile,
} from "lucide-react";
import { FAQSection } from "@/app/components/sections";
import { VehicleGallery } from "@/app/components/vehicle-gallery";
import Link from "next/link";
import { VehiclePricingTable } from "@/app/components/VehiclePricingTable";
import { RouteServiceSchema } from "@/app/components/schemas";
import { useState } from "react";
import BookingModal from "@/app/components/shared/BookingModal";
import { CityGuideSection } from "@/app/components/sections/CityGuideSection";

// Define proper types
interface RouteType {
  slug: string;
  origin: string;
  destination: string;
  distance: number;
  duration: string;
  faqs: Array<{ question: string; answer: string }>;
}

interface VehicleType {
  type: string;
  name: string;
  seating: string;
  capacity: number;
  perKmRate: number;
  features: string[];
  image: string;
}

interface FarePageClientProps {
  route: TaxiRoute;
  fare: number;
  selectedVehicle: VehicleType;
}

// Helper component for structured data
function StructuredData({ route }: { route: RouteType }) {
  const canonicalUrl = `https://yatratempotraveller.com/cheapest/${route.slug}`;

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://yatratempotraveller.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Tempo Traveller Fare",
        item: "https://yatratempotraveller.com/fares",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${route.origin} to ${route.destination}`,
        item: canonicalUrl,
      },
    ],
  };

  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: route.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const productData = RouteServiceSchema(
    `${route.origin} to ${route.destination}`,
    `cheapest/${route.slug}`,
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productData) }}
      />
    </>
  );
}

// Main Page Component - Cheapest Client Component
export default function FarePageClient({
  route,
  fare,
  selectedVehicle,
}: FarePageClientProps) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const whatsappUrl = `https://wa.me/919151827941?text=${encodeURIComponent(
    `Hi, I want to book a Tempo Traveller through Yatra Tempo Traveller powered by Chikucab. ${route.origin} to ${route.destination} at ₹${fare}`,
  )}`;

  return (
    <>
      <div>
        <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white">
          {/* Structured Data */}
          <StructuredData route={route} />

          {/* Breadcrumbs with Internal Linking */}
          <div className="max-w-7xl mx-auto px-4 pt-4 text-sm">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-muted-foreground">
                <li>
                  <Link
                    href="/"
                    className="hover:text-primary transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <span className="text-primary">/</span>
                </li>
                <li>
                  <Link
                    href={`/cheapest/${route.slug}`}
                    className="text-primary font-medium hover:underline"
                  >
                    Tempo Traveller fare estimate from {route.origin} to{" "}
                    {route.destination}
                  </Link>
                </li>
              </ol>
            </nav>
          </div>

          {/* Hero Section with Price Highlight */}
          <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 pointer-events-none"></div>
            <div className="max-w-7xl mx-auto px-4 py-16 lg:py-24 w-full">
              <div className="max-w-4xl mx-auto text-center">
                {/* Main Heading */}
                <h1 className="text-4xl lg:text-6xl font-black leading-tight mb-4">
                  Tempo Traveller Fare Estimate from {route.origin} to{" "}
                  <span className="text-primary">{route.destination}</span>
                </h1>

                {/* Price Display */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 my-6 border border-green-200 max-w-2xl mx-auto">
                  <div className="flex items-baseline gap-2 justify-center flex-wrap">
                    <span className="text-sm font-semibold text-green-700">
                      Estimated round-trip fare
                    </span>
                    <span className="text-5xl font-black text-green-700">
                      ₹{fare}
                    </span>
                  </div>
                  <p className="text-sm text-green-700 mt-2 flex items-center justify-center gap-1">
                    Estimate only. Confirm all trip charges and inclusions
                    before booking.
                  </p>
                </div>

                {/* Key Info */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 max-w-3xl mx-auto">
                  <div className="flex items-center justify-center gap-2 text-sm">
                    <MapPin
                      className="h-5 w-5 text-primary"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>{route.distance} km</strong> Journey
                    </span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-sm">
                    <Clock
                      className="h-5 w-5 text-primary"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>{route.duration}</strong> Duration
                    </span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-sm">
                    <Shield
                      className="h-5 w-5 text-primary"
                      aria-hidden="true"
                    />
                    <span>Insured Travel</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-sm">
                    <Users
                      className="h-5 w-5 text-primary"
                      aria-hidden="true"
                    />
                    <span>9-26 Seaters</span>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => setIsBookingOpen(true)}
                    className="bg-primary text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all hover:shadow-lg text-lg group"
                    aria-label={`Request a Tempo Traveller fare quote for ${route.origin} to ${route.destination}`}
                  >
                    <Phone
                      className="h-5 w-5 group-hover:animate-pulse"
                      aria-hidden="true"
                    />
                    Request a fare quote
                    <ArrowRight
                      className="h-5 w-5 group-hover:translate-x-1 transition"
                      aria-hidden="true"
                    />
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-2 border-primary text-primary px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary/5 transition-all"
                    aria-label="Request a Tempo Traveller quote"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    Get Free Quote
                  </a>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-3 justify-center mt-6 pt-6 border-t max-w-md mx-auto">
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <CheckCircle2
                      className="h-3 w-3 text-green-600"
                      aria-hidden="true"
                    />
                    Booking terms confirmed before booking
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <CheckCircle2
                      className="h-3 w-3 text-green-600"
                      aria-hidden="true"
                    />
                    Cancellation terms vary
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <CheckCircle2
                      className="h-3 w-3 text-green-600"
                      aria-hidden="true"
                    />
                    Route details available
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Fare estimate information */}
          <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-8">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <p className="text-lg font-bold flex items-center justify-center gap-2 flex-wrap">
                Indicative fare only — request a confirmed quote for your trip
              </p>
            </div>
          </section>

          {/* Fare estimate and booking details */}
          <section
            className="py-16 bg-white"
            aria-labelledby="price-comparison-heading"
          >
            <div className="max-w-5xl mx-auto px-4">
              <h2
                id="price-comparison-heading"
                className="text-3xl font-bold text-center mb-4"
              >
              Fare estimate and booking charges for {route.origin} to{" "}
              {route.destination}
              </h2>

              <p className="text-sm sm:text-base text-muted-foreground my-4 leading-relaxed">
              This round-trip amount is an estimate based on the selected
              vehicle rate and listed route distance. Your final quotation
              depends on the itinerary, dates and applicable booking terms.
              Ask the booking team to confirm tolls, parking, taxes, driver
              allowance and cancellation conditions before paying.
              </p>

              <div className="overflow-x-auto shadow-lg rounded-xl border border-gray-200">
                <div className="bg-slate-50 p-6 text-slate-700">
                  <p className="font-semibold">
                    Estimated round-trip fare: ₹{fare.toLocaleString("en-IN")}
                  </p>
                  <p className="mt-2 text-sm">
                    This estimate uses the selected vehicle rate and the
                    listed route distance. Tolls, parking, applicable taxes,
                    driver allowance and other itinerary-dependent costs may
                    be additional. Request a final itemized quote and confirm
                    the cancellation terms before booking.
                  </p>
                </div>
              </div>

              {/* Additional trust signals */}
              <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>Confirm charges in your written quote</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>24/7 customer support</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                    />
                  </svg>
                  <span>Ask about cancellation terms</span>
                </div>
              </div>
            </div>
          </section>

          {/* Why Choose Us - Value Props */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-3xl font-black text-center mb-12">
                Plan Your {route.origin} to{" "}
                <span className="text-primary">{route.destination} Journey</span>
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    icon: TrendingDown,
                    title: "Fare estimate",
                    desc: "Review the route estimate and confirm the complete trip price before booking.",
                  },
                  {
                    icon: Shield,
                    title: "Safe & Insured",
                    desc: "All vehicles are fully insured with experienced, verified drivers",
                  },
                  {
                    icon: Zap,
                    title: "Booking enquiry",
                    desc: "Share your trip requirements to check availability and booking terms.",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="text-center p-6 rounded-2xl hover:shadow-xl transition-all group"
                  >
                    <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition">
                      <item.icon
                        className="h-10 w-10 text-primary"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Price Breakdown Table */}
          <section className="py-16 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-black mb-4">
                  Transparent Price Breakdown
                </h2>
                <p className="text-muted-foreground">
                  Know exactly what you&apos;re paying for - No Surprises
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-3xl mx-auto">
                <div className="bg-primary text-white p-4">
                  <h3 className="text-xl font-bold">
                    {route.origin} to {route.destination} -{" "}
                    {selectedVehicle.name}
                  </h3>
                </div>
                <div className="divide-y">
                  <div className="flex justify-between p-4">
                    <span>Base Fare (Includes Driver Allowance)</span>
                    <span className="font-bold">₹{Math.round(fare * 0.7)}</span>
                  </div>
                  <div className="flex justify-between p-4 bg-slate-50">
                    <span>Fuel & Toll Charges</span>
                    <span className="font-bold">₹{Math.round(fare * 0.2)}</span>
                  </div>
                  <div className="flex justify-between p-4">
                    <span>Taxes & GST</span>
                    <span className="font-bold">₹{Math.round(fare * 0.1)}</span>
                  </div>
                  <div className="flex justify-between p-4 bg-green-50 font-bold">
                    <span>Total Payable Amount</span>
                    <span className="text-2xl text-green-700">₹{fare}</span>
                  </div>
                </div>
              </div>

              <div className="text-center mt-8">
                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="inline-flex items-center gap-2 text-primary font-bold hover:underline cursor-pointer"
                >
                  Request a final quote
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>

          {/* Simple Booking Process */}
          <section className="py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50">
            <div className="max-w-7xl mx-auto px-4">

              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  Book in 5 Easy Steps
                </span>

                <h2 className="text-4xl font-black mb-4">
                  Simple Booking Process
                </h2>

                <p className="text-muted-foreground text-lg">
                  Book your {route.origin} to {route.destination} Tempo Traveller in just
                  a few minutes.
                </p>
              </div>

              <div className="grid md:grid-cols-5 gap-8 relative">
                {/* Connecting Line */}
                <div className="hidden md:block absolute top-10 left-[10%] right-[10%] border-t-2 border-dashed border-primary/30"></div>

                {[
                  {
                    number: "01",
                    icon: MapPin,
                    title: "Choose Route",
                    desc: "Select pickup & destination.",
                  },
                  {
                    number: "02",
                    icon: Bus,
                    title: "Select Vehicle",
                    desc: "Pick your preferred traveller.",
                  },
                  {
                    number: "03",
                    icon: ClipboardCheck,
                    title: "Confirm Booking",
                    desc: "Verify travel details.",
                  },
                  {
                    number: "04",
                    icon: IndianRupee,
                    title: "Pay Advance",
                    desc: "Secure your booking instantly.",
                  },
                  {
                    number: "05",
                    icon: Smile,
                    title: "Enjoy Your Trip",
                    desc: "Travel safely with our driver.",
                  },
                ].map((step) => (
                  <div
                    key={step.number}
                    className="relative text-center group z-10"
                  >

                    {/* Number */}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold rounded-full px-2 py-1 shadow-lg">
                      {step.number}
                    </div>

                    {/* Icon */}
                    <div className="w-20 h-20 bg-white border-4 border-primary rounded-full mx-auto flex items-center justify-center shadow-lg group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <step.icon className="h-9 w-9" />
                    </div>

                    <h3 className="mt-6 text-xl font-bold">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Bottom CTA */}
              <div className="mt-16 text-center">
                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="inline-flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg hover:scale-105"
                >
                  <Phone className="h-5 w-5" />
                  Book Your Tempo Traveller Now
                </button>
              </div>
            </div>
          </section>

          <CityGuideSection route={route} />

          {/* Vehicle Options */}
          <section className="py-24 bg-slate-50 border-y border-border">
            <div className="max-w-7xl mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-black text-secondary">
                  Our Tempo Traveller Fleet
                </h2>
                <p className="text-muted-foreground mt-2">
                  Pick the perfect tempo traveller for your {route.destination}{" "}
                  group journey.
                </p>
              </div>

              <VehicleGallery />
            </div>
          </section>

          {/* Vehicle Pricing Table */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-3xl font-black text-center mb-8">
                {route.origin} to {route.destination} Tempo Traveller Pricing
                (Per k.m)
              </h2>

              <VehiclePricingTable />
            </div>
          </section>

          {/* Related Routes - Internal Linking */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-3xl font-black text-center mb-12">
                Popular Routes from{" "}
                <span className="text-primary">{route.origin}</span>
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {ROUTES.filter(
                  (r) =>
                    r.origin === route.origin &&
                    r.destination !== route.destination,
                )
                  .slice(0, 4)
                  .map((relatedRoute) => {
                    const cheapestRoute = Math.min(
                      ...VEHICLES.map((v) => v.perKmRate),
                    );
                    const cheapestPrice = calculateFare(
                      relatedRoute.distance,
                      cheapestRoute,
                    );
                    return (
                      <Link
                        key={relatedRoute.slug}
                        href={`/cheapest/${relatedRoute.slug}`}
                        className="group p-4 border rounded-xl hover:shadow-lg transition-all hover:border-primary"
                      >
                        <h3 className="font-semibold group-hover:text-primary transition-colors">
                          {relatedRoute.origin} to {relatedRoute.destination}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {relatedRoute.distance} km • ₹{cheapestPrice}
                        </p>
                      </Link>
                    );
                  })}
              </div>
            </div>
          </section>

          {/* Urgency Section */}
          <section className="bg-gradient-to-r from-red-500 to-orange-500 text-white py-12">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <h2 className="text-3xl font-black mb-4 flex items-center justify-center gap-2">
                <Calendar className="h-8 w-8" aria-hidden="true" />
                Check vehicle availability
              </h2>
              <p className="text-xl mb-6">
                Ask about current vehicle availability and the full fare for
                your travel dates.
              </p>
              <button
                onClick={() => setIsBookingOpen(true)}
                className="inline-flex items-center gap-2 bg-white text-red-600 px-8 py-3 rounded-full font-bold hover:shadow-xl transition-all"
                aria-label={`Request a fare quote for ${route.origin} to ${route.destination}`}
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Request a fare quote
              </button>
            </div>
          </section>

          {/* FAQ Section */}
          <FAQSection faqs={route.faqs} />

          {/* Final CTA Section */}
          <section className="py-20 bg-gradient-to-r from-primary via-primary/95 to-primary text-white relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-white"></div>
              <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-white"></div>
            </div>

            <div className="relative max-w-6xl mx-auto px-4 text-center">

              <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6">
                <Sparkles className="h-5 w-5" />
                <span className="font-semibold">
                  Request a Route Quote
                </span>
              </div>

              <h2 className="text-4xl lg:text-5xl font-black leading-tight mb-6">
                Ready to Book Your <br />
                <span className="text-yellow-300">
                  {route.origin} to {route.destination}
                </span>
                <br />
                Tempo Traveller?
              </h2>

              <p className="text-lg lg:text-xl text-white/90 max-w-3xl mx-auto mb-10 leading-relaxed">
                Share your travel dates, pickup point, passenger count and
                itinerary to receive a quotation for this route. Confirm the
                vehicle, charges and booking terms before proceeding.
              </p>

              {/* CTA Cards */}
              <div className="grid md:grid-cols-4 gap-5 mb-12">

                <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                  <Shield className="h-10 w-10 mx-auto mb-3 text-yellow-300" />
                  <h3 className="font-bold mb-2">
                    Safe Journey
                  </h3>
                  <p className="text-sm text-white/80">
                    Verified drivers & fully insured vehicles.
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                  <IndianRupee className="h-10 w-10 mx-auto mb-3 text-yellow-300" />
                  <h3 className="font-bold mb-2">
                    Fare details
                  </h3>
                  <p className="text-sm text-white/80">
                    Indicative estimate. Confirm applicable charges and booking terms.
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                  <Clock className="h-10 w-10 mx-auto mb-3 text-yellow-300" />
                  <h3 className="font-bold mb-2">
                    Booking enquiry
                  </h3>
                  <p className="text-sm text-white/80">
                    Availability and confirmation depend on your trip details.
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                  <Headphones className="h-10 w-10 mx-auto mb-3 text-yellow-300" />
                  <h3 className="font-bold mb-2">
                    24×7 Support
                  </h3>
                  <p className="text-sm text-white/80">
                    We&apos;re always available for assistance.
                  </p>
                </div>
              </div>

              {/* Price */}
              <div className="bg-white text-gray-900 rounded-2xl shadow-2xl p-8 max-w-3xl mx-auto mb-10">

                <p className="text-lg text-gray-600 mb-2">
                  Estimated Fare
                </p>

                <h3 className="text-5xl font-black text-primary mb-2">
                  ₹{fare}
                </h3>

                <p className="text-gray-500">
                  Estimate only; request a confirmed fare for your itinerary.
                </p>

              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row justify-center gap-5">

                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="bg-yellow-400 hover:bg-yellow-300 text-black px-10 py-4 rounded-xl font-black text-lg flex items-center justify-center gap-3 transition-all hover:scale-105 shadow-xl"
                >
                  <Phone className="h-6 w-6" />
                  Request a quote
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 hover:bg-green-600 text-white px-10 py-4 rounded-xl font-black text-lg flex items-center justify-center gap-3 transition-all hover:scale-105 shadow-xl"
                >
                  <MessageCircle className="h-6 w-6" />
                  WhatsApp Now
                </a>
              </div>

              {/* Trust Badges */}
              <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-white/90">

                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-300" />
                  Confirmation subject to availability
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-300" />
                  Confirm cancellation terms
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-300" />
                  Confirm all charges before booking
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-300" />
                  Check vehicle availability for your dates
                </div>

              </div>
            </div>
          </section>
        </div>
      </div>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </>
  );
}

import {
  ChevronDown,
  ShieldCheck,
  Award,
  ThumbsUp,
  MapPin,
  Info,
  Check,
  Fuel,
  Shield,
  Search,
  PhoneCall,
  CalendarCheck,
  Home,
  Zap,
  Users,
} from "lucide-react";
import Image from "next/image";

export const HowItWorks = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-3xl font-black text-secondary uppercase tracking-tight">
          How to Book in 60 Seconds
        </h2>
        <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
      </div>
      <div className="grid md:grid-cols-3 gap-12">
        {[
          {
            icon: Search,
            title: "1. Check Fare",
            desc: "Select your route and tempo traveller size on our calculator to see the fixed price.",
          },
          {
            icon: PhoneCall,
            title: "2. WhatsApp Us",
            desc: "Click the book button to share your group trip details with our team instantly.",
          },
          {
            icon: CalendarCheck,
            title: "3. Get Confirmation",
            desc: "Receive driver and tempo traveller details 4 hours before your journey starts.",
          },
        ].map((step, i) => (
          <div
            key={i}
            className="flex flex-col items-center text-center gap-4 relative"
          >
            {i < 2 && (
              <div className="hidden lg:block absolute top-10 -right-1/4 w-1/2 h-px border-t-2 border-dashed border-slate-200" />
            )}
            <div className="h-20 w-20 rounded-full bg-slate-50 flex items-center justify-center border-2 border-primary/20 shadow-sm relative z-10">
              <step.icon className="h-8 w-8 text-primary" />
            </div>
            <h4 className="text-xl font-bold text-secondary">{step.title}</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const SafetySection = ({ origin = "Varanasi" }: { origin?: string }) => (
  <section className="py-20 bg-secondary text-white overflow-hidden relative">
    <div className="absolute top-0 right-0 p-20 opacity-5 rotate-12">
      <Shield className="h-64 w-64" />
    </div>
    <div className="max-w-7xl mx-auto px-4 relative z-10">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
            <Shield className="h-4 w-4 text-primary" />
            <span className="text-xs font-black uppercase text-primary tracking-widest">
              Safety First
            </span>
          </div>
          <h2 className="text-4xl font-black leading-tight">
            Your Search for a Reliable <br />
            <span className="text-primary italic">
              {origin} Tempo Traveller Ends Here.
            </span>
          </h2>
          <p className="text-slate-400 text-lg">
            We don&apos;t just provide vehicles; we provide peace of mind. Every
            group trip is monitored for safety and punctuality.
          </p>
          <div className="grid sm:grid-cols-2 gap-8">
            {[
              {
                title: "Background Checks",
                desc: "Every driver is local and police verified with zero criminal record.",
              },
              {
                title: "Real-time Tracking",
                desc: `All our tempo travellers are GPS enabled and tracked from our local office in ${origin}.`,
              },
              {
                title: "No Sleepy Drivers",
                desc: "Strict 10-hour daily driving limit to ensure driver alertness.",
              },
              {
                title: "Direct Contact",
                desc: "Direct access to our 24/7 emergency support helpline.",
              },
            ].map((item, i) => (
              <div key={i} className="space-y-2">
                <h4 className="font-bold text-primary flex items-center gap-2">
                  <Check className="h-4 w-4" /> {item.title}
                </h4>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex justify-center lg:justify-end">
          <div className="h-[400px] w-full max-w-md bg-slate-800 rounded-3xl border border-white/10 shadow-3xl p-8 flex flex-col justify-center gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <MapPin className="h-24 w-24" />
            </div>
            <div className="space-y-1">
              <p className="text-primary font-black uppercase text-xs tracking-[0.2em]">
                Verified Professional
              </p>
              <h3 className="text-2xl font-bold">Driver Badge #481</h3>
            </div>
            <div className="flex items-center gap-4 py-4 border-y border-white/10">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary/80 to-primary flex items-center justify-center border-2 border-primary/20 text-white font-bold text-xl">
                VP
              </div>
              <div>
                <p className="text-xl font-bold">Vivek Pandey</p>
                <p className="text-sm text-slate-400 italic">
                  8+ Years Experience
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Language</span>
                <span className="font-bold">Hindi, English</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Route Expertise</span>
                <span className="font-bold">
                  {origin.substring(0, 3).toUpperCase()}-AYO,{" "}
                  {origin.substring(0, 3).toUpperCase()}-PRY
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Rating</span>
                <span className="text-primary font-black">4.9/5</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const OfficeLocation = ({
  origin = "Varanasi",
}: {
  origin?: string;
}) => (
  <section className="py-24 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl font-black text-secondary">
            Visit Our Local Office
          </h2>
          <p className="text-slate-600 leading-relaxed text-lg">
            We aren&apos;t just an app. We are a locally registered business
            with a physical presence and tempo traveller garage in the heart of{" "}
            {origin}. Visit us for tea and bookings!
          </p>
          <div className="space-y-4">
            <div className="flex gap-4 items-start p-6 bg-white rounded-2xl border border-border shadow-sm">
              <Home className="h-6 w-6 text-primary shrink-0" />
              <div>
                <h4 className="font-bold text-secondary">Registered Address</h4>
                <p className="text-sm text-muted-foreground">
                  YatraTempoTraveller.com, Main Road Office, Central Location,{" "}
                  {origin}, UP
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start p-6 bg-white rounded-2xl border border-border shadow-sm">
              <PhoneCall className="h-6 w-6 text-primary shrink-0" />
              <div>
                <h4 className="font-bold text-secondary">Emergency Support</h4>
                <p className="text-sm text-muted-foreground">
                  +91 9151827941 (Available 24/7)
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="aspect-[16/10] bg-slate-200 rounded-3xl overflow-hidden border border-border shadow-inner flex items-center justify-center relative">
          <div className="text-center space-y-2">
            <MapPin className="h-12 w-12 text-primary mx-auto animate-bounce" />
            <p className="text-[11px] font-bold text-secondary uppercase tracking-widest">
              Local Office, {origin}
            </p>
          </div>
          {/* Placeholder for Interactive Map */}
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000')] bg-cover" />
        </div>
      </div>
    </div>
  </section>
);

export const FareInclusions = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
    {[
      {
        icon: Fuel,
        title: "Fuel & Distance",
        detail: "Confirm the distance basis and fuel inclusion in your quote.",
      },
      {
        icon: Award,
        title: "Driver Allowance",
        detail: "May vary by trip duration; confirm whether it is included.",
      },
      {
        icon: ShieldCheck,
        title: "Taxes & Permits",
        detail: "Ask which applicable taxes or permits are included.",
      },
      {
        icon: ThumbsUp,
        title: "Tolls & Parking",
        detail: "May be charged separately; check the route-specific quote.",
      },
    ].map((item, i) => (
      <div
        key={i}
        className="p-4 sm:p-5 bg-white rounded-2xl border border-border flex flex-col items-center text-center gap-3 hover:border-primary/50 transition-all duration-300"
      >
        <div className="p-3 bg-primary/5 rounded-xl">
          <item.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
        </div>

        <h5 className="text-xs sm:text-sm font-black text-secondary uppercase leading-tight">
          {item.title}
        </h5>

        <p className="text-[11px] sm:text-xs text-muted-foreground leading-relaxed">
          {item.detail}
        </p>
      </div>
    ))}
  </div>
);

export const ExclusionsNotice = ({
  origin = "Varanasi",
}: {
  origin?: string;
}) => (
  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-start">
    <div className="h-10 w-10 bg-amber-100 rounded-full flex items-center justify-center shrink-0">
      <Info className="h-5 w-5 text-amber-600" />
    </div>
    <div className="space-y-2 min-w-0">
      <h4 className="font-bold text-amber-900">
        What is NOT included in this fare?
      </h4>
      <p className="text-sm text-amber-800 leading-relaxed">
        For a {origin} trip, the displayed amount is an estimate. Variable
        costs such as{" "}
        <span className="font-bold">
          Toll Taxes, State Entry Taxes, and Parking Fees
        </span>
        , along with any applicable driver allowance or night charges, may be
        billed separately. Confirm the total and inclusions for your itinerary
        before booking.
      </p>
      <div className="flex flex-wrap gap-4 pt-2">
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-700">
          <Check className="h-3 w-3" /> Pay at Toll Booths
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-700">
          <Check className="h-3 w-3" /> Digital Receipt Provided
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-700">
          <Check className="h-3 w-3" /> No Overcharging
        </div>
      </div>
    </div>
  </div>
);

export const TrustSection = ({ origin = "Varanasi" }: { origin?: string }) => (
  <section className="py-20 bg-slate-50 border-y border-border">
    <div className="max-w-4xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-3xl font-black text-secondary mb-6">
          Why Our Tempo Traveller Fare is Cheaper & More Transparent?
        </h2>
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="bg-white p-3 rounded-xl shadow-sm border border-border shrink-0">
              <ShieldCheck className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h4 className="font-bold text-secondary">
                Zero Commission Model
              </h4>
              <p className="text-sm text-muted-foreground">
                Unlike other apps that take 25%, we charge owners a flat fee of
                ₹500. This saving is passed directly to your group.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="bg-white p-3 rounded-xl shadow-sm border border-border shrink-0">
              <Award className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h4 className="font-bold text-secondary">
                {origin} Local Expertise
              </h4>
              <p className="text-sm text-muted-foreground">
                We aren&apos;t a tech company in Bangalore; we are based locally
                in {origin}. We know every shortcut and toll.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="bg-white p-3 rounded-xl shadow-sm border border-border shrink-0">
              <ThumbsUp className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h4 className="font-bold text-secondary">
                Clear Fare Breakdown
              </h4>
              <p className="text-sm text-muted-foreground">
                Confirm the full itinerary, inclusions and any additional
                charges in your written quote before booking.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-secondary p-8 rounded-3xl text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12">
          <MapPin className="h-32 w-32" />
        </div>
        <div className="relative z-10">
          <span className="text-primary font-black text-4xl mb-4 block italic">
            &quot;Perfect for Groups&quot;
          </span>
          <p className="text-slate-300 italic mb-8">
            &quot;Our 20-person pilgrim group saved ₹5,000 on our {origin} to
            Ayodhya trip compared to booking two separate taxis. The 24 seater
            was spacious and the driver was excellent.&quot;
          </p>
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary/80 to-primary flex items-center justify-center border border-white/20 text-white font-bold text-sm">
              RS
            </div>
            <div>
              <p className="font-bold">Rahul Sharma</p>
              <p className="text-xs text-slate-500">
                Group Pilgrimage to Ayodhya
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const FAQSection = ({
  faqs,
  title = "Frequently Asked Questions",
}: {
  faqs: { question: string; answer: string }[];
  title?: string;
}) => (
  <section className="py-20 md:py-24 bg-white border-t border-border mt-4">
    <div className="max-w-4xl mx-auto px-4 sm:px-6">
      {/* Heading */}
      <div className="text-center mb-12 md:mb-16 space-y-4">
        <h2 className="text-3xl md:text-4xl font-black text-secondary tracking-tight leading-tight">
          {title}
        </h2>

        <div className="h-1.5 w-20 bg-primary mx-auto rounded-full" />

        <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Everything you need to know about booking our tempo traveller service.
        </p>
      </div>

      {/* FAQ Items */}
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <details
            key={i}
            className="group rounded-2xl border border-border bg-slate-50 px-5 md:px-7 py-5 hover:bg-white hover:shadow-xl hover:border-primary/20 transition-all duration-300"
          >
            <summary className="flex cursor-pointer items-center justify-between gap-4 list-none">
              <h3 className="text-base md:text-lg font-bold text-secondary group-hover:text-primary transition-colors">
                {faq.question}
              </h3>

              <div className="h-9 w-9 rounded-full bg-white border flex items-center justify-center shrink-0 group-open:bg-primary/10">
                <ChevronDown className="h-5 w-5 transition-transform duration-300 group-open:rotate-180 text-secondary group-hover:text-primary" />
              </div>
            </summary>

            <div
              className="faq-answer mt-4 pl-4 border-l-2 border-primary/20 text-sm md:text-base text-muted-foreground leading-7"
              dangerouslySetInnerHTML={{ __html: faq.answer }}
            />
          </details>
        ))}
      </div>
    </div>
  </section>
);

// Dynamic FAQ Generator for Fare Pages
export const generateFareFaqs = (origin: string, destination: string) => {
  return [
    {
      question: `What is tempo traveller fare in ${origin} to ${destination}?`,
      answer: `Tempo traveller fare from ${origin} to ${destination} depends on vehicle type, seating capacity, trip duration, and travel season. Contact us for the latest best price and instant quote.`,
    },
    {
      question: `How much does tempo traveller cost in ${origin} to ${destination}?`,
      answer: `The cost of a tempo traveller from ${origin} to ${destination} usually depends on total kilometers, route type, toll tax, driver allowance, and number of travel days. We provide affordable and transparent pricing.`,
    },
    {
      question: `What is per km rate of tempo traveller in ${origin} to ${destination}?`,
      answer: `Tempo traveller per km rate from ${origin} to ${destination} varies based on 9 seater, 12 seater, 16 seater, or Maharaja traveller. Contact us for updated per kilometer rates.`,
    },
    {
      question: `Is driver included in tempo traveller fare ${origin} to ${destination}?`,
      answer: `Yes, professional driver service is generally included in tempo traveller fare from ${origin} to ${destination}. Driver allowance may apply depending on trip duration.`,
    },
    {
      question: `What is minimum charge for tempo traveller in ${origin} to ${destination}?`,
      answer: `Minimum charge for tempo traveller from ${origin} to ${destination} depends on base kilometers, vehicle type, and route policy. Call us for the lowest available package fare.`,
    },
    {
      question: `How to book tempo traveller in ${origin} to ${destination}?`,
      answer: `You can book a tempo traveller from ${origin} to ${destination} by calling us, sending a WhatsApp inquiry, or filling the booking form on our website for quick confirmation.`,
    },
    {
      question: `Which is cheapest tempo traveller in ${origin} to ${destination}?`,
      answer: `The cheapest tempo traveller from ${origin} to ${destination} is usually the standard non-luxury model based on seating needs. We offer budget-friendly options for family and group travel.`,
    },
    {
      question: `Tempo traveller fare in ${origin} with driver to ${destination}?`,
      answer: `Tempo traveller fare from ${origin} to ${destination} with driver depends on vehicle model, total distance, and trip duration. We provide complete fare packages with driver included.`,
    },
    {
      question: `Are toll taxes included in tempo traveller fare from ${origin} to ${destination}?`,
      answer: `Toll taxes, parking charges, and state taxes are usually not included in the base fare for tempo traveller from ${origin} to ${destination}. These charges are paid extra as per actuals during the trip.`,
    },
    {
      question: `Is night charge applicable for tempo traveller from ${origin} to ${destination}?`,
      answer: `Yes, night charges may apply if the journey continues between late night hours. The charges depend on travel duration and route conditions.`,
    },
    {
      question: `What are the seating options available for tempo traveller from ${origin} to ${destination}?`,
      answer: `You can choose from multiple seating options like 9 seater, 12 seater, 16 seater, 20 seater, and luxury Maharaja tempo traveller for travel from ${origin} to ${destination}.`,
    },
    {
      question: `Is AC included in tempo traveller fare from ${origin} to ${destination}?`,
      answer: `Yes, most tempo travellers come with AC facility. However, in hilly areas, AC may not be used due to vehicle performance and safety reasons.`,
    },
    {
      question: `What is the cancellation policy for tempo traveller booking from ${origin} to ${destination}?`,
      answer: `Cancellation policy depends on the booking terms. Usually, cancellations made 24–48 hours before the journey may get partial refund or adjustment.`,
    },
    {
      question: `Can I book one-way tempo traveller from ${origin} to ${destination}?`,
      answer: `Yes, one-way tempo traveller booking is available from ${origin} to ${destination}. However, charges may be calculated based on round trip distance or minimum km policy.`,
    },
    {
      question: `Is advance payment required to book tempo traveller from ${origin} to ${destination}?`,
      answer: `Yes, a small advance payment is required to confirm your tempo traveller booking from ${origin} to ${destination}. Remaining amount can be paid during or after the trip.`,
    },
  ];
};

export const TrustBadges = ({ origin = "Varanasi" }: { origin?: string }) => (
  <section className="bg-white py-12 border-y border-border">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          {
            icon: Shield,
            title: "Fare estimate",
            desc: "Confirm the total and inclusions before booking",
          },
          {
            icon: Zap,
            title: "Booking enquiry",
            desc: "Share trip details to check vehicle availability",
          },
          { icon: Users, title: "9–26 Seater", desc: "All group sizes" },
          {
            icon: MapPin,
            title: `${origin.substring(0, 3).toUpperCase()} Local`,
            desc: "Expert drivers",
          },
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center text-center gap-2">
            <div className="p-3 bg-primary/10 rounded-xl">
              <item.icon className="h-6 w-6 text-primary" />
            </div>
            <h4 className="font-bold text-secondary">{item.title}</h4>
            <p className="text-xs text-muted-foreground">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const ExperienceSection = ({
  origin = "Varanasi",
}: {
  origin?: string;
}) => (
  <section className="py-24 bg-slate-50 border-b border-border">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            <Image
              src="/vehicles/premium_tempo_traveller.png"
              alt={`${origin} Tempo Traveller Service`}
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-border">
            <p className="text-4xl font-black text-primary">10+</p>
            <p className="text-xs font-bold text-secondary uppercase tracking-wider">
              Years Experience
            </p>
          </div>
        </div>
        <div className="space-y-6">
          <h2 className="text-4xl font-extrabold text-secondary tracking-tight">
            {origin}&apos;s Homegrown <br />
            <span className="text-primary italic">Tempo Traveller Experts</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Started as a small local transport service, YatraTempoTraveller has
            grown into {origin}&apos;s most trusted tempo traveller provider. We
            understand the unique needs of groups visiting from {origin} to
            various religious and tourist destinations.
          </p>
          <div className="space-y-4">
            {[
              "Verified Professional Drivers with Local Knowledge",
              "Itemized fare quote with inclusions confirmed before booking",
              "9 to 26 Seater Tempo Travellers Available",
              "Modern, Clean & Sanitized Fleet",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Check className="h-3.5 w-3.5 text-primary" />
                </div>
                <span className="font-semibold text-secondary">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const TestimonialsSection = ({
  origin = "Varanasi",
}: {
  origin?: string;
}) => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-4xl font-extrabold text-secondary tracking-tight">
          Real Traveler Stories
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Verified experiences from groups who booked their tempo traveller from{" "}
          {origin} with us.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            name: "Rajesh Kumar",
            role: `Pilgrim Group from ${origin}`,
            text: `Booked a 15 seater tempo traveller for our ${origin} to Ayodhya pilgrimage. The driver was very polite. Fixed price was a huge relief.`,
            stars: 5,
          },
          {
            name: "Anjali Sharma",
            role: "Wedding Party (Mumbai)",
            text: "We booked a 26 seater for our baraat. The tempo traveller managed the entire route perfectly. Highly recommend for wedding groups.",
            stars: 5,
          },
          {
            name: "Vikram Singh",
            role: "Corporate Group Trip",
            text: "YatraTempoTraveller is our go-to for corporate outings. We took a 12 seater to Prayagraj. On time, transparent billing.",
            stars: 5,
          },
        ].map((t, i) => (
          <div
            key={i}
            className="p-8 border border-border rounded-3xl hover:border-primary/30 transition-all bg-slate-50/50"
          >
            <div className="flex gap-1 mb-4">
              {[...Array(t.stars)].map((_, j) => (
                <ThumbsUp key={j} className="h-4 w-4 text-primary" />
              ))}
            </div>
            <p className="text-slate-600 italic mb-6">&quot;{t.text}&quot;</p>
            <div className="flex items-center gap-4 pt-4 border-t border-border/50">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary/80 to-primary flex items-center justify-center text-white font-bold text-xs">
                {t.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <p className="font-bold text-secondary text-sm">{t.name}</p>
                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">
                  {t.role}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const SocialProof = ({ origin = "Varanasi" }: { origin?: string }) => (
  <section className="bg-secondary py-20 text-white overflow-hidden relative">
    <div className="max-w-7xl mx-auto px-4 relative z-10">
      <div className="text-center space-y-6 max-w-3xl mx-auto">
        <h2 className="text-4xl font-extrabold tracking-tight">
          {origin}&apos;s Most Trusted Group Transport
        </h2>
        <p className="text-slate-400 text-lg">
          We help over 300+ groups every month travel safely from {origin} to
          different parts of UP and surrounding states.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-10">
          <div>
            <p className="text-3xl font-black text-primary">800+</p>
            <p className="text-sm text-slate-400">Monthly Group Trips</p>
          </div>
          <div>
            <p className="text-3xl font-black text-primary">₹2M+</p>
            <p className="text-sm text-slate-400">Group Savings</p>
          </div>
          <div>
            <p className="text-3xl font-black text-primary">4.9/5</p>
            <p className="text-sm text-slate-400">Google Rating</p>
          </div>
          <div>
            <p className="text-3xl font-black text-primary">Verified</p>
            <p className="text-sm text-slate-400">Local Drivers</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

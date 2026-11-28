
import {
  ArrowRight,
  CheckCircle2,
  PlayCircle,
  Camera,
  MessageCircle,
  MapPin,
  ShieldCheck,
} from "lucide-react";

export default function Hero() {
  const benefits = [
    "Photos and videos from your viewing",
    "Checks tailored to your requirements",
    "Updates delivered directly to WhatsApp",
  ];

  return (
    <section className="relative overflow-hidden bg-[#F8FAFC]">

      {/* Background Decorations */}
      <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-teal-100/40 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-blue-100/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">

        {/* LEFT CONTENT */}
        <div className="relative z-10">

          {/* Badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white px-4 py-2 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#2A9D8F]" />

            <span className="text-xs font-bold tracking-wide text-[#226E66] sm:text-sm">
              PROPERTY VIEWINGS MADE SIMPLE
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#17324D] sm:text-5xl lg:text-[60px]">
            Can't Make the Viewing?

            <span className="mt-2 block text-[#2A9D8F]">
              We'll Go for You.
            </span>
          </h1>

          {/* Supporting Headline */}
          <h2 className="mt-6 max-w-xl text-lg font-bold leading-relaxed text-[#17324D] sm:text-xl">
            Your Property. Your Requirements. Our Eyes on the Ground.
          </h2>

          {/* Description */}
          <p className="mt-4 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Get a local representative to visit your chosen property,
            capture photos and videos, and check the details that matter
            to you. Receive your viewing results directly through WhatsApp.
          </p>

          {/* Benefits */}
          <div className="mt-7 flex flex-col gap-3.5">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-3"
              >
                <CheckCircle2
                  size={20}
                  className="shrink-0 text-[#2A9D8F]"
                />

                <span className="text-sm font-medium text-slate-600 sm:text-base">
                  {benefit}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">

            <a
              href="/book"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#2A9D8F] px-7 py-4 font-bold text-white shadow-lg shadow-teal-900/15 transition duration-300 hover:-translate-y-1 hover:bg-[#238579]"
            >
              Book a Viewing
              <ArrowRight size={19} />
            </a>

            <a
              href="#how-it-works"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-7 py-4 font-bold text-[#17324D] transition duration-300 hover:border-[#2A9D8F] hover:bg-teal-50"
            >
              <PlayCircle size={20} className="text-[#2A9D8F]" />
              See How It Works
            </a>

          </div>

          {/* Trust Indicators */}
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-4 border-t border-slate-200 pt-7">

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Camera size={18} className="shrink-0 text-[#2A9D8F]" />
              Photo & Video Updates
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <MapPin size={18} className="shrink-0 text-[#2A9D8F]" />
              Local Representatives
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <MessageCircle size={18} className="shrink-0 text-[#2A9D8F]" />
              WhatsApp Delivery
            </div>

          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="relative mx-auto w-full max-w-xl pb-8 lg:max-w-none">

          {/* Decorative Circle */}
          <div className="absolute -right-5 -top-5 -z-10 h-32 w-32 rounded-full border-[12px] border-[#2A9D8F]/10 sm:-right-8 sm:-top-8" />

          <div className="absolute -bottom-8 -left-8 -z-10 h-40 w-40 rounded-full bg-blue-100/70 blur-2xl" />

          {/* Main Image */}
          <div className="relative overflow-hidden rounded-[2rem] bg-slate-200 shadow-2xl shadow-slate-900/15">

            <img
              src="https://res.cloudinary.com/je2503b8/image/upload/v1793092266/IMG_0958.jpg"
              alt="Modern residential property with landscaped grounds"
              className="h-[380px] w-full object-cover sm:h-[500px] lg:h-[570px]"
            />

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#17324D]/75 via-transparent to-[#17324D]/10" />

            {/* Top Floating Label */}
            <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full border border-white/30 bg-white/90 px-4 py-2.5 shadow-lg backdrop-blur-md sm:right-7 sm:top-7">
              <MapPin size={16} className="text-[#2A9D8F]" />

              <span className="text-xs font-bold text-[#17324D] sm:text-sm">
                Your Local Viewing Partner
              </span>
            </div>

            {/* Image Caption */}
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-9">

              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 backdrop-blur-md">
                <ShieldCheck size={15} className="text-white" />

                <span className="text-xs font-semibold text-white">
                  VIEW WITH CONFIDENCE
                </span>
              </div>

              <p className="max-w-sm text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                A closer look, even when you can't be there.
              </p>

              <p className="mt-2 text-sm text-white/80">
                Your property. Your requirements. Your peace of mind.
              </p>
            </div>
          </div>

          {/* Floating WhatsApp Card */}
          <div className="absolute -bottom-1 left-3 right-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-2xl shadow-slate-900/10 sm:-left-7 sm:right-auto sm:min-w-[290px] sm:p-5">

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50">
                <MessageCircle
                  size={25}
                  className="text-emerald-600"
                />
              </div>

              <div>
                <p className="font-bold text-[#17324D]">
                  Your Viewing Report
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Photos, videos & updates via WhatsApp
                </p>
              </div>

              <div className="ml-auto">
                <CheckCircle2
                  size={22}
                  className="text-[#2A9D8F]"
                />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

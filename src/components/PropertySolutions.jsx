
import {
  ArrowUpRight,
  Building2,
  KeyRound,
  Sparkles,
  MapPin,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

const propertyPortals = [
  {
    name: "PropertyPal",
    description:
      "Explore properties available to buy or rent across Northern Ireland.",
    url: "https://www.propertypal.com/",
  },
  {
    name: "Propertynews",
    description:
      "Discover homes and property listings throughout Northern Ireland.",
    url: "https://www.propertynews.com/",
  },
];

export default function PropertySolutions() {
  return (
    <section
      id="property-solutions"
      className="bg-[#F5FAF9] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* SECTION INTRODUCTION */}

        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-[#E1F3EF] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#2A9D8F]">
            More Ways We Can Help
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#17324D] sm:text-4xl">
            More Than Just Property Viewings
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600">
            From finding your next property to
            arranging essential property assistance,
            ViewForMe helps make your property
            journey easier, even when you cannot
            be there in person.
          </p>
        </div>

        <div className="grid gap-7 lg:grid-cols-2">
          {/* PROPERTY ASSISTANCE */}

          <div className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="bg-[#E7F6F2] p-7 sm:p-9">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2A9D8F] text-white">
                <KeyRound size={27} />
              </div>

              <h3 className="mt-7 text-2xl font-bold text-[#17324D]">
                Property Assistance
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                Need someone to help with your
                property while you're away?
                Request professional assistance
                for key collection, apartment
                cleaning, or both.
              </p>
            </div>

            <div className="flex flex-1 flex-col p-7 sm:p-9">
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E7F6F2] text-[#2A9D8F]">
                    <KeyRound size={21} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#17324D]">
                      Key Collection
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Arrange collection of property
                      keys from a designated location
                      or contact.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E7F6F2] text-[#2A9D8F]">
                    <Sparkles size={21} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#17324D]">
                      Apartment Cleaning
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Request cleaning assistance
                      for your apartment or property.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E7F6F2] text-[#2A9D8F]">
                    <CheckCircle2 size={21} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#17324D]">
                      Simple Online Requests
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Submit your requirements,
                      receive a tailored quotation,
                      and pay securely online.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-9">
                <Link
                  to="/property-assistance"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#2A9D8F] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#23877C] sm:w-auto"
                >
                  Request Property Assistance
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>

          {/* ESTATE PROPERTY LISTINGS */}

          <div className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="bg-[#EAF0F6] p-7 sm:p-9">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#17324D] text-white">
                <Building2 size={27} />
              </div>

              <h3 className="mt-7 text-2xl font-bold text-[#17324D]">
                Explore Properties
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                Looking for a property in Northern
                Ireland? Browse listings from
                established property portals,
                then let ViewForMe help you
                arrange a viewing.
              </p>
            </div>

            <div className="flex flex-1 flex-col p-7 sm:p-9">
              <div className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-600">
                <MapPin
                  size={17}
                  className="text-[#2A9D8F]"
                />
                Northern Ireland
              </div>

              <div className="space-y-4">
                {propertyPortals.map((portal) => (
                  <a
                    key={portal.name}
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200 p-5 transition-all hover:border-[#2A9D8F] hover:bg-[#F5FAF9]"
                  >
                    <div>
                      <h4 className="font-bold text-[#17324D]">
                        {portal.name}
                      </h4>

                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {portal.description}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={21}
                      className="shrink-0 text-[#2A9D8F] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </a>
                ))}
              </div>

              <div className="mt-auto pt-8">
                <div className="rounded-2xl bg-[#F5FAF9] p-5">
                  <h4 className="font-semibold text-[#17324D]">
                    Found a property you like?
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Return to ViewForMe and
                    arrange a property viewing
                    without needing to attend
                    in person.
                  </p>

                  <Link
                    to="/book"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#2A9D8F] hover:underline"
                  >
                    Book a Property Viewing
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-xs leading-6 text-slate-500">
          Property listings are provided by
          independent third-party websites.
          ViewForMe does not own or manage
          those listings.
        </p>
      </div>
    </section>
  );
}

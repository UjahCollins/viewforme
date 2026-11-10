
import {
  ArrowUpRight,
  House,
  Building2,
  KeyRound,
  Search,
} from "lucide-react";

const services = [
  {
    id: "residential",
    title: "Residential Property Viewing",
    description:
      "Looking to rent or buy a home but can't attend the viewing? We'll visit on your behalf, capture photos and videos, and check the details that matter to you.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    icon: House,
    category: "Homes & Apartments",
    href: "/book?service=residential",
    buttonText: "Book This Service",
  },
  {
    id: "commercial",
    title: "Commercial Property Viewing",
    description:
      "Explore offices, shops, and other commercial spaces without travelling. Get a clearer picture of the property before making your next decision.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
    icon: Building2,
    category: "Offices & Business Spaces",
    href: "/book?service=commercial",
    buttonText: "Book This Service",
  },
  {
    id: "property-assistance",
    title: "Property Assistance",
    description:
      "Need help managing your property while you're away? Arrange key collection, apartment cleaning, or both. Simply submit your requirements, receive a tailored quotation, and pay securely online.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
    icon: KeyRound,
    category: "Key Collection & Cleaning",
    href: "/property-assistance",
    buttonText: "Request Assistance",
  },
  {
    id: "explore-properties",
    title: "Explore Properties",
    description:
      "Looking for your next home or investment property in Northern Ireland? Discover available properties through established property listing platforms, and let ViewForMe help you arrange a viewing.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85",
    icon: Search,
    category: "Property Listings",
  },
];

function Services() {
  return (
    <section
      id="services"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* SECTION HEADING */}

        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#2A9D8F]">
            What We Do
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#17324D] sm:text-4xl lg:text-5xl">
            Our Property Services
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
            Whether you're exploring a new home, viewing a business
            space, searching for properties, or arranging property
            assistance, ViewForMe makes your property journey
            easier, even when you can't be there in person.
          </p>
        </div>

        {/* SERVICES GRID */}

        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.id}
                className="group overflow-hidden rounded-[1.5rem] border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* SERVICE IMAGE */}

                <div className="relative h-56 overflow-hidden bg-slate-100 sm:h-64">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-[#17324D] shadow-sm">
                    {service.category}
                  </div>
                </div>

                {/* SERVICE DETAILS */}

                <div className="p-6 sm:p-8">
                  {/* ICON */}

                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F6F3] text-[#2A9D8F]">
                    <Icon size={25} strokeWidth={1.8} />
                  </div>

                  {/* TITLE */}

                  <h3 className="text-xl font-bold text-[#17324D] sm:text-2xl">
                    {service.title}
                  </h3>

                  {/* DESCRIPTION */}

                  <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                    {service.description}
                  </p>

                  {/* SERVICE ACTION */}

                  {service.id === "explore-properties" ? (
                    <div className="mt-6">
                      {/* SIMPLE HINT */}

                      <p className="mb-4 text-sm leading-6 text-slate-600">
                        Click on either link below to explore
                        available properties. Found one you like?
                        Come back to ViewForMe and book us to view
                        it on your behalf.
                      </p>

                      {/* PROPERTY LISTING LINKS */}

                      <div className="flex flex-wrap items-center gap-5">
                        <a
                          href="https://www.propertypal.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 font-semibold text-[#2A9D8F] transition hover:gap-3 hover:text-[#238579]"
                        >
                          PropertyPal
                          <ArrowUpRight size={19} />
                        </a>

                        <a
                          href="https://www.propertynews.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 font-semibold text-[#2A9D8F] transition hover:gap-3 hover:text-[#238579]"
                        >
                          Propertynews
                          <ArrowUpRight size={19} />
                        </a>
                      </div>
                    </div>
                  ) : (
                    <a
                      href={service.href}
                      className="mt-6 inline-flex items-center gap-2 font-semibold text-[#2A9D8F] transition hover:gap-3 hover:text-[#238579]"
                    >
                      {service.buttonText}
                      <ArrowUpRight size={19} />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* DISCLAIMER */}

        <p className="mx-auto mt-10 max-w-3xl text-center text-xs leading-6 text-slate-500">
          ViewForMe provides property viewing and assistance
          services. Property listings may be provided by
          independent third-party platforms. Our viewing services
          do not replace professional surveys, valuations,
          legal checks, or safety inspections.
        </p>
      </div>
    </section>
  );
}

export default Services;

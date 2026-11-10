
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  Loader2,
  MapPin,
  ShieldCheck,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000"
).replace(/\/$/, "");

export default function PropertyAssistanceQuote() {
  const { token } = useParams();

  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadQuote() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/api/property-assistance/quote/${encodeURIComponent(token)}`,
          { signal: controller.signal }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Unable to load quotation."
          );
        }

        setQuote(result.data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadQuote();

    return () => controller.abort();
  }, [token]);

  async function handlePayment() {
    if (paying) return;

    try {
      setPaying(true);
      setError("");

      const response = await fetch(
        `${API_URL}/api/property-assistance/quote/${encodeURIComponent(token)}/checkout`,
        {
          method: "POST",
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to start payment."
        );
      }

      const checkoutUrl = result.data?.checkoutUrl;

      if (
        !checkoutUrl ||
        !checkoutUrl.startsWith("https://checkout.stripe.com/")
      ) {
        throw new Error("Invalid payment URL received.");
      }

      window.location.assign(checkoutUrl);
    } catch (err) {
      setError(err.message);
      setPaying(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-[#2A9D8F]" />
        <p className="text-slate-600">
          Loading your quotation...
        </p>
      </div>
    );
  }

  if (!quote) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-5 text-center">
        <h1 className="text-2xl font-bold text-slate-900">
          Quotation Unavailable
        </h1>

        <p className="mt-4 text-slate-600">
          {error || "This quotation could not be found."}
        </p>

        <Link
          to="/contact"
          className="mt-6 rounded-xl bg-[#2A9D8F] px-6 py-3 font-semibold text-white"
        >
          Contact Support
        </Link>
      </div>
    );
  }

  const formattedAmount = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: quote.currency || "GBP",
  }).format(Number(quote.quotedAmount));

  const expiry = new Date(quote.expiresAt).toLocaleString(
    "en-GB",
    {
      timeZone: "Europe/London",
      dateStyle: "long",
      timeStyle: "short",
    }
  );

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50">
            <CreditCard className="h-7 w-7 text-[#2A9D8F]" />
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            Your Property Assistance Quotation
          </h1>

          <p className="mt-3 text-slate-600">
            Review your service details before proceeding
            to secure payment.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-6 py-5 sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm text-slate-500">
                  Quotation Reference
                </p>
                <p className="font-bold text-slate-900">
                  {quote.reference}
                </p>
              </div>

              <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-700">
                <CheckCircle2 size={16} />
                Quotation Ready
              </span>
            </div>
          </div>

          <div className="space-y-7 px-6 py-7 sm:px-8">
            <div>
              <p className="text-sm text-slate-500">
                Prepared for
              </p>
              <h2 className="mt-1 text-xl font-semibold text-slate-900">
                {quote.customerName}
              </h2>
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Requested Service
              </p>
              <p className="mt-1 font-semibold text-slate-900">
                {quote.service}
              </p>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#2A9D8F]" />
              <div>
                <p className="text-sm text-slate-500">
                  Property Address
                </p>
                <p className="mt-1 text-slate-900">
                  {[
                    quote.propertyAddress,
                    quote.propertyCity,
                    quote.propertyPostcode,
                  ]
                    .filter(Boolean)
                    .join(", ")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CalendarDays className="mt-1 h-5 w-5 shrink-0 text-[#2A9D8F]" />
              <div>
                <p className="text-sm text-slate-500">
                  Preferred Service Date
                </p>
                <p className="mt-1 text-slate-900">
                  {new Date(
                    quote.preferredDate
                  ).toLocaleDateString("en-GB", {
                    timeZone: "Europe/London",
                    dateStyle: "long",
                  })}
                  {quote.preferredTime
                    ? ` at ${quote.preferredTime}`
                    : ""}
                </p>
              </div>
            </div>

            {quote.quoteNotes && (
              <div className="rounded-xl bg-slate-50 p-5">
                <h3 className="font-semibold text-slate-900">
                  Quotation Details
                </h3>

                <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-slate-600">
                  {quote.quoteNotes}
                </p>
              </div>
            )}

            <div className="rounded-xl bg-teal-50 p-6 text-center">
              <p className="text-sm font-medium text-teal-800">
                Total Amount Payable
              </p>

              <p className="mt-2 text-4xl font-bold text-teal-900">
                {formattedAmount}
              </p>

              <p className="mt-2 text-xs text-teal-700">
                Secure payment through Stripe
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Clock3 size={17} />
              <span>Quotation valid until {expiry} (UK time)</span>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <button
              type="button"
              onClick={handlePayment}
              disabled={paying}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#2A9D8F] px-6 py-4 font-semibold text-white transition hover:bg-[#23877c] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {paying ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Preparing Secure Checkout...
                </>
              ) : (
                <>
                  Proceed to Secure Payment
                  <ArrowRight size={20} />
                </>
              )}
            </button>

            <p className="flex items-center justify-center gap-2 text-center text-xs text-slate-500">
              <ShieldCheck size={16} />
              Payments are securely processed by Stripe.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

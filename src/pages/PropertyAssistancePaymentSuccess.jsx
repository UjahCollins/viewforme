
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  CheckCircle2,
  Clock3,
  CreditCard,
  Loader2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000"
).replace(/\/$/, "");

const MAX_ATTEMPTS = 10;
const RETRY_INTERVAL = 3000;

export default function PropertyAssistancePaymentSuccess() {
  const [searchParams] = useSearchParams();

  const token = searchParams.get("token");
  const sessionId = searchParams.get("session_id");

  const [status, setStatus] = useState("checking");
  const [payment, setPayment] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token || !sessionId) {
      setStatus("error");
      setError(
        "Payment confirmation details are missing. Please contact support."
      );
      return;
    }

    let cancelled = false;
    let timer;

    async function verifyPayment() {
      for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
        if (cancelled) return;

        try {
          const response = await fetch(
            `${API_URL}/api/property-assistance/quote/${encodeURIComponent(token)}/payment-status`,
            {
              method: "GET",
              cache: "no-store",
            }
          );

          const result = await response.json();

          if (!response.ok || !result.success) {
            throw new Error(
              result.message ||
                "Unable to verify payment status."
            );
          }

          if (cancelled) return;

          setPayment(result.data);

          if (result.data.paymentStatus === "SUCCEEDED") {
            setStatus("success");
            return;
          }

          if (result.data.paymentStatus === "FAILED") {
            setStatus("failed");
            return;
          }

          if (attempt < MAX_ATTEMPTS - 1) {
            await new Promise((resolve) => {
              timer = setTimeout(resolve, RETRY_INTERVAL);
            });
          }
        } catch (err) {
          if (cancelled) return;

          if (attempt === MAX_ATTEMPTS - 1) {
            setError(err.message);
            setStatus("error");
            return;
          }

          await new Promise((resolve) => {
            timer = setTimeout(resolve, RETRY_INTERVAL);
          });
        }
      }

      if (!cancelled) {
        setStatus("pending");
      }
    }

    verifyPayment();

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [token, sessionId]);

  const formattedAmount = payment
    ? new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: payment.currency || "GBP",
      }).format(Number(payment.amount || 0))
    : null;

  const formattedDate = payment?.paidAt
    ? new Date(payment.paidAt).toLocaleString("en-GB", {
        timeZone: "Europe/London",
        dateStyle: "long",
        timeStyle: "short",
      })
    : null;

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-4 py-16">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm sm:p-10">

        {status === "checking" && (
          <>
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-teal-50">
              <Loader2 className="h-10 w-10 animate-spin text-[#2A9D8F]" />
            </div>

            <h1 className="mt-6 text-2xl font-bold text-slate-900">
              Verifying Your Payment
            </h1>

            <p className="mt-3 text-slate-600">
              We're confirming your payment securely with Stripe.
              This may take a few moments.
            </p>

            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-500">
              <ShieldCheck size={17} />
              Please do not make another payment while verification is in progress.
            </div>
          </>
        )}

        {status === "success" && (
          <>
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
              <CheckCircle2 className="h-11 w-11 text-green-600" />
            </div>

            <h1 className="mt-6 text-3xl font-bold text-slate-900">
              Payment Successful!
            </h1>

            <p className="mt-3 text-slate-600">
              Thank you for choosing ViewForMe. Your Property
              Assistance payment has been confirmed.
            </p>

            <div className="mt-8 space-y-4 rounded-xl bg-slate-50 p-6 text-left">
              <div className="flex justify-between gap-4">
                <span className="text-sm text-slate-500">
                  Reference
                </span>
                <span className="text-right text-sm font-semibold text-slate-900">
                  {payment.reference}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-sm text-slate-500">
                  Amount Paid
                </span>
                <span className="text-sm font-semibold text-slate-900">
                  {formattedAmount}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-sm text-slate-500">
                  Payment Status
                </span>
                <span className="text-sm font-semibold text-green-700">
                  Confirmed
                </span>
              </div>

              {formattedDate && (
                <div className="flex justify-between gap-4">
                  <span className="text-sm text-slate-500">
                    Payment Date
                  </span>
                  <span className="text-right text-sm font-medium text-slate-900">
                    {formattedDate}
                  </span>
                </div>
              )}
            </div>

            <p className="mt-6 text-sm leading-6 text-slate-600">
              Our team will review your confirmed request and
              coordinate the next steps for your service.
            </p>

            <Link
              to="/"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-[#2A9D8F] px-7 py-3 font-semibold text-white transition hover:bg-[#23877c]"
            >
              Return to Home
              <ArrowRight size={18} />
            </Link>
          </>
        )}

        {status === "pending" && (
          <>
            <Clock3 className="mx-auto h-16 w-16 text-amber-500" />

            <h1 className="mt-5 text-2xl font-bold text-slate-900">
              Payment Confirmation Pending
            </h1>

            <p className="mt-3 text-slate-600">
              We haven't received final confirmation yet.
              Please avoid making another payment until
              the payment status is verified.
            </p>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center rounded-xl bg-[#2A9D8F] px-6 py-3 font-semibold text-white"
            >
              Contact Support
            </Link>
          </>
        )}

        {status === "failed" && (
          <>
            <AlertCircle className="mx-auto h-16 w-16 text-red-500" />

            <h1 className="mt-5 text-2xl font-bold text-slate-900">
              Payment Not Completed
            </h1>

            <p className="mt-3 text-slate-600">
              Your payment could not be confirmed.
              Please contact our support team for assistance.
            </p>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center rounded-xl bg-[#2A9D8F] px-6 py-3 font-semibold text-white"
            >
              Contact Support
            </Link>
          </>
        )}

        {status === "error" && (
          <>
            <CreditCard className="mx-auto h-16 w-16 text-slate-400" />

            <h1 className="mt-5 text-2xl font-bold text-slate-900">
              Unable to Verify Payment
            </h1>

            <p className="mt-3 text-slate-600">
              {error ||
                "We could not verify your payment at this time."}
            </p>

            <p className="mt-3 text-sm text-slate-500">
              If money has been deducted, please do not
              attempt another payment until confirmation.
            </p>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center rounded-xl bg-[#2A9D8F] px-6 py-3 font-semibold text-white"
            >
              Contact Support
            </Link>
          </>
        )}
      </div>
    </main>
  );
}


import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  CreditCard,
  ShieldCheck,
  HelpCircle,
} from "lucide-react";

export default function PropertyAssistancePaymentCancel() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const returnUrl = token
    ? `/quote/pay/${encodeURIComponent(token)}`
    : "/contact";

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-4 py-16">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-50">
          <CreditCard className="h-10 w-10 text-amber-600" />
        </div>

        <h1 className="mt-6 text-3xl font-bold text-slate-900">
          Payment Not Completed
        </h1>

        <p className="mt-4 leading-7 text-slate-600">
          You have returned from the secure payment page.
          Your payment has not been confirmed.
        </p>

        <div className="mt-7 rounded-xl bg-slate-50 p-5 text-left">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#2A9D8F]" />

            <p className="text-sm leading-6 text-slate-600">
              If you haven't completed payment, you can
              return to your quotation and continue with
              the existing Checkout Session while it remains
              available.
            </p>
          </div>
        </div>

        <Link
          to={returnUrl}
          className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2A9D8F] px-6 py-4 font-semibold text-white transition hover:bg-[#23877c]"
        >
          <ArrowLeft size={19} />
          {token ? "Return to Quotation" : "Contact Support"}
        </Link>

        <Link
          to="/contact"
          className="mt-5 inline-flex items-center justify-center gap-2 text-sm font-medium text-slate-600 hover:text-[#2A9D8F]"
        >
          <HelpCircle size={17} />
          Need assistance? Contact Support
        </Link>
      </div>
    </main>
  );
}

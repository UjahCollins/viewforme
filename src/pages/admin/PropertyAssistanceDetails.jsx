
import { useCallback, useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  ArrowLeft,
  RefreshCw,
  UserRound,
  MapPin,
  CalendarDays,
  KeyRound,
  Sparkles,
  FileText,
  CreditCard,
  Send,
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Clock3,
  Mail,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000"
).replace(/\/$/, "");

const serviceLabels = {
  KEY_COLLECTION: "Key Collection",
  APARTMENT_CLEANING: "Apartment Cleaning",
  BOTH: "Key Collection & Apartment Cleaning",
};

const cleaningLabels = {
  GENERAL: "General Cleaning",
  DEEP_CLEANING: "Deep Cleaning",
  MOVE_IN: "Move-in Cleaning",
  MOVE_OUT: "Move-out Cleaning",
};

const statusColors = {
  PENDING: "bg-amber-50 text-amber-700",
  QUOTED: "bg-blue-50 text-blue-700",
  ACCEPTED: "bg-emerald-50 text-emerald-700",
  DECLINED: "bg-red-50 text-red-700",
  EXPIRED: "bg-slate-100 text-slate-700",
  CANCELLED: "bg-slate-100 text-slate-700",
};

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(value) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return date.toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function formatMoney(amount, currency = "GBP") {
  if (
    amount === null ||
    amount === undefined ||
    amount === ""
  ) {
    return "—";
  }

  const value = Number(amount);

  if (!Number.isFinite(value)) {
    return "—";
  }

  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
  }).format(value);
}

function InfoRow({ label, value }) {
  return (
    <div className="flex flex-col gap-1 border-b border-slate-100 py-3 last:border-0 sm:flex-row sm:justify-between sm:gap-5">
      <span className="text-sm text-slate-500">
        {label}
      </span>

      <span className="break-words text-sm font-medium text-slate-900 sm:max-w-[65%] sm:text-right">
        {value === null ||
        value === undefined ||
        value === ""
          ? "—"
          : value}
      </span>
    </div>
  );
}

function Section({ title, icon: Icon, children }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50 px-5 py-4">
        <Icon
          size={19}
          className="text-[#2A9D8F]"
        />

        <h2 className="font-semibold text-slate-900">
          {title}
        </h2>
      </div>

      <div className="px-5 py-2">
        {children}
      </div>
    </section>
  );
}

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${
        statusColors[status] ||
        "bg-slate-100 text-slate-700"
      }`}
    >
      {status || "UNKNOWN"}
    </span>
  );
}

export default function PropertyAssistanceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [request, setRequest] = useState(null);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [sending, setSending] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // The form uses "amount", matching the backend
  // quotation PATCH endpoint.
  const [quote, setQuote] = useState({
    amount: "",
    quoteNotes: "",
    expiresAt: "",
  });

  const fetchRequest = useCallback(
    async (isRefresh = false) => {
      try {
        if (isRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const response = await fetch(
          `${API_URL}/api/admin/property-assistance/${id}`,
          {
            method: "GET",
            credentials: "include",
            headers: {
              Accept: "application/json",
            },
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message ||
              "Unable to retrieve request details."
          );
        }

        const record =
          data.data?.request || data.data;

        if (!record?.id) {
          throw new Error(
            "The server returned an invalid request."
          );
        }

        setRequest(record);

        // The backend returns "quotedAmount",
        // not "amount".
        setQuote({
          amount:
            record.quotedAmount !== null &&
            record.quotedAmount !== undefined
              ? String(record.quotedAmount)
              : "",

          quoteNotes: record.quoteNotes || "",

          expiresAt: record.expiresAt
            ? new Date(record.expiresAt)
                .toISOString()
                .slice(0, 10)
            : "",
        });
      } catch (err) {
        setError(
          err.message ||
            "An unexpected error occurred."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [id]
  );

  useEffect(() => {
    fetchRequest();
  }, [fetchRequest]);

  const needsKeys =
    request?.assistanceType === "KEY_COLLECTION" ||
    request?.assistanceType === "BOTH";

  const needsCleaning =
    request?.assistanceType ===
      "APARTMENT_CLEANING" ||
    request?.assistanceType === "BOTH";

  const canQuote =
    request?.status === "PENDING" ||
    request?.status === "QUOTED";

  // IMPORTANT:
  // The backend response uses quotedAmount.
  const canSendQuote =
    request?.status === "QUOTED" &&
    request?.quotedAmount !== null &&
    request?.quotedAmount !== undefined &&
    Number(request.quotedAmount) > 0;

  async function saveQuote(event) {
    event.preventDefault();

    if (!canQuote || saving) return;

    const amount = Number(quote.amount);

    if (
      quote.amount === "" ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      setError(
        "Please enter a valid quotation amount."
      );
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      // The backend expects "amount" when saving.
      const payload = {
        amount,
        quoteNotes: quote.quoteNotes.trim(),

        ...(quote.expiresAt && {
          expiresAt: new Date(
            `${quote.expiresAt}T23:59:59`
          ).toISOString(),
        }),
      };

      const response = await fetch(
        `${API_URL}/api/admin/property-assistance/${id}/quote`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            "Unable to save quotation."
        );
      }

      // Immediately update the request state
      // from the successful backend response.
      const updatedRequest =
        data.data?.request || data.data;

      if (updatedRequest?.id) {
        setRequest(updatedRequest);

        setQuote({
          amount:
            updatedRequest.quotedAmount !== null &&
            updatedRequest.quotedAmount !== undefined
              ? String(
                  updatedRequest.quotedAmount
                )
              : "",

          quoteNotes:
            updatedRequest.quoteNotes || "",

          expiresAt: updatedRequest.expiresAt
            ? new Date(
                updatedRequest.expiresAt
              )
                .toISOString()
                .slice(0, 10)
            : "",
        });
      }

      setSuccess(
        "Quotation saved successfully. You can now send it to the customer."
      );

      await fetchRequest(true);
    } catch (err) {
      setError(
        err.message ||
          "Unable to save quotation."
      );
    } finally {
      setSaving(false);
    }
  }

  async function sendQuote() {
    if (
      !canSendQuote ||
      sending ||
      saving
    ) {
      return;
    }

    const confirmed = window.confirm(
      `Send the quotation of ${formatMoney(
        request.quotedAmount,
        request.currency || "GBP"
      )} to ${request.email}?`
    );

    if (!confirmed) return;

    setSending(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        `${API_URL}/api/admin/property-assistance/${id}/send-quote`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            "Unable to send quotation."
        );
      }

      setSuccess(
        "Quotation email sent successfully."
      );

      await fetchRequest(true);
    } catch (err) {
      setError(
        err.message ||
          "Unable to send quotation."
      );
    } finally {
      setSending(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center gap-3 text-slate-500">
        <Loader2 className="animate-spin" />
        Loading request details...
      </div>
    );
  }

  if (!request) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8">
        <p className="text-red-600">
          {error || "Request not found."}
        </p>

        <Link
          to="/admin/property-assistance"
          className="mt-5 inline-flex items-center gap-2 text-[#2A9D8F]"
        >
          <ArrowLeft size={17} />
          Back to requests
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {/* HEADER */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <button
            type="button"
            onClick={() =>
              navigate(
                "/admin/property-assistance"
              )
            }
            className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#2A9D8F]"
          >
            <ArrowLeft size={17} />
            Back to Requests
          </button>

          <h1 className="text-2xl font-bold text-slate-900">
            Property Assistance Details
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="font-semibold text-[#2A9D8F]">
              {request.reference}
            </span>

            <StatusBadge
              status={request.status}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => fetchRequest(true)}
          disabled={refreshing}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={
              refreshing
                ? "animate-spin"
                : ""
            }
          />
          Refresh
        </button>
      </div>

      {/* MESSAGES */}

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
        >
          <CheckCircle2 size={18} />
          {success}
        </div>
      )}

      {/* REQUEST SUMMARY */}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">
            Service Requested
          </p>

          <p className="mt-3 font-bold text-slate-900">
            {serviceLabels[
              request.assistanceType
            ] || request.assistanceType}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">
            Quotation Amount
          </p>

          <p className="mt-3 text-xl font-bold text-slate-900">
            {request.quotedAmount != null
              ? formatMoney(
                  request.quotedAmount,
                  request.currency || "GBP"
                )
              : "Not Quoted"}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">
            Payment Status
          </p>

          <p className="mt-3 font-bold text-slate-900">
            {request.paymentStatus ||
              "PENDING"}
          </p>
        </div>
      </div>

      {/* REQUEST INFORMATION */}

      <div className="grid gap-6 xl:grid-cols-2">
        <Section
          title="Customer Information"
          icon={UserRound}
        >
          <InfoRow
            label="Full Name"
            value={request.fullName}
          />

          <InfoRow
            label="Email"
            value={request.email}
          />

          <InfoRow
            label="Phone"
            value={request.phone}
          />
        </Section>

        <Section
          title="Property Information"
          icon={MapPin}
        >
          <InfoRow
            label="Address"
            value={request.propertyAddress}
          />

          <InfoRow
            label="City"
            value={request.propertyCity}
          />

          <InfoRow
            label="Postcode"
            value={request.propertyPostcode}
          />
        </Section>

        <Section
          title="Schedule"
          icon={CalendarDays}
        >
          <InfoRow
            label="Preferred Date"
            value={formatDate(
              request.preferredDate
            )}
          />

          <InfoRow
            label="Preferred Time"
            value={request.preferredTime}
          />

          <InfoRow
            label="Submitted On"
            value={formatDateTime(
              request.createdAt
            )}
          />
        </Section>

        <Section
          title="Request Information"
          icon={FileText}
        >
          <InfoRow
            label="Reference"
            value={request.reference}
          />

          <InfoRow
            label="Request Status"
            value={request.status}
          />

          <InfoRow
            label="Additional Notes"
            value={request.additionalNotes}
          />
        </Section>

        {/* KEY COLLECTION */}

        {needsKeys && (
          <Section
            title="Key Collection"
            icon={KeyRound}
          >
            <InfoRow
              label="Collection Address"
              value={
                request.collectionAddress
              }
            />

            <InfoRow
              label="Contact Name"
              value={
                request.accessContactName
              }
            />

            <InfoRow
              label="Contact Phone"
              value={
                request.accessContactPhone
              }
            />

            <InfoRow
              label="Handover Instructions"
              value={
                request.handoverInstructions
              }
            />

            <InfoRow
              label="Authorisation"
              value={
                request.authorizationConfirmed
                  ? "Confirmed"
                  : "Not Confirmed"
              }
            />
          </Section>
        )}

        {/* APARTMENT CLEANING */}

        {needsCleaning && (
          <Section
            title="Apartment Cleaning"
            icon={Sparkles}
          >
            <InfoRow
              label="Property Size"
              value={request.propertySize}
            />

            <InfoRow
              label="Cleaning Type"
              value={
                cleaningLabels[
                  request.cleaningType
                ] ||
                request.cleaningType
              }
            />

            <InfoRow
              label="Cleaning Notes"
              value={
                request.cleaningNotes
              }
            />
          </Section>
        )}
      </div>

      {/* QUOTATION MANAGEMENT */}

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-6 flex items-center gap-3">
              <FileText className="text-[#2A9D8F]" />

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Quotation Management
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Prepare and manage the quotation
                  for this request.
                </p>
              </div>
            </div>

            <form
              onSubmit={saveQuote}
              className="space-y-5"
            >
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Quotation Amount (GBP)
                </label>

                <div className="relative mt-2">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-slate-500">
                    £
                  </span>

                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={quote.amount}
                    onChange={(event) =>
                      setQuote((previous) => ({
                        ...previous,
                        amount:
                          event.target.value,
                      }))
                    }
                    disabled={!canQuote}
                    placeholder="0.00"
                    className="w-full rounded-xl border border-slate-200 py-3 pl-9 pr-4 outline-none focus:border-[#2A9D8F] disabled:bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Quotation Notes
                </label>

                <textarea
                  rows={4}
                  value={quote.quoteNotes}
                  onChange={(event) =>
                    setQuote((previous) => ({
                      ...previous,
                      quoteNotes:
                        event.target.value,
                    }))
                  }
                  disabled={!canQuote}
                  placeholder="Describe the services included in this quotation..."
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#2A9D8F] disabled:bg-slate-50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Quotation Expiry Date
                </label>

                <input
                  type="date"
                  value={quote.expiresAt}
                  onChange={(event) =>
                    setQuote((previous) => ({
                      ...previous,
                      expiresAt:
                        event.target.value,
                    }))
                  }
                  disabled={!canQuote}
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-[#2A9D8F] disabled:bg-slate-50"
                />
              </div>

              {canQuote && (
                <button
                  type="submit"
                  disabled={saving || sending}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2A9D8F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#23877c] disabled:opacity-50"
                >
                  {saving ? (
                    <>
                      <Loader2
                        size={17}
                        className="animate-spin"
                      />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={17} />
                      Save Quotation
                    </>
                  )}
                </button>
              )}
            </form>
          </section>
        </div>

        {/* SEND QUOTATION */}

        <section className="h-fit rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3">
            <Mail className="text-[#2A9D8F]" />

            <h2 className="font-bold text-slate-900">
              Send Quotation
            </h2>
          </div>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            Once the quotation has been saved,
            send it to the customer's registered
            email address.
          </p>

          <div className="mt-5 rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">
              Recipient
            </p>

            <p className="mt-1 break-all text-sm font-semibold text-slate-900">
              {request.email}
            </p>

            <p className="mt-4 text-xs text-slate-500">
              Amount
            </p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {request.quotedAmount != null
                ? formatMoney(
                    request.quotedAmount,
                    request.currency || "GBP"
                  )
                : "Not Quoted"}
            </p>
          </div>

          <button
            type="button"
            onClick={sendQuote}
            disabled={
              !canSendQuote ||
              sending ||
              saving
            }
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#17324D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#244665] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {sending ? (
              <>
                <Loader2
                  size={17}
                  className="animate-spin"
                />
                Sending...
              </>
            ) : (
              <>
                <Send size={17} />
                Send Quotation
              </>
            )}
          </button>

          {request.quoteSentAt && (
            <div className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700">
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 size={17} />
                Quotation Previously Sent
              </div>

              <p className="mt-2">
                {formatDateTime(
                  request.quoteSentAt
                )}
              </p>
            </div>
          )}

          {!canSendQuote && (
            <p className="mt-3 text-xs leading-5 text-slate-500">
              Save a valid quotation before
              sending it. Requests that are no
              longer eligible cannot receive
              new quotations.
            </p>
          )}
        </section>
      </div>

      {/* PAYMENT AND QUOTE HISTORY */}

      <div className="grid gap-6 md:grid-cols-2">
        <Section
          title="Payment Information"
          icon={CreditCard}
        >
          <InfoRow
            label="Payment Status"
            value={request.paymentStatus}
          />

          <InfoRow
            label="Payment Date"
            value={formatDateTime(
              request.paidAt
            )}
          />

          <InfoRow
            label="Stripe Session"
            value={
              request.stripeCheckoutSessionId
            }
          />

          <InfoRow
            label="Payment Intent"
            value={
              request.stripePaymentIntentId
            }
          />
        </Section>

        <Section
          title="Quotation History"
          icon={Clock3}
        >
          <InfoRow
            label="Quoted At"
            value={formatDateTime(
              request.quotedAt
            )}
          />

          <InfoRow
            label="Expires At"
            value={formatDateTime(
              request.expiresAt
            )}
          />

          <InfoRow
            label="Email Sent At"
            value={formatDateTime(
              request.quoteSentAt
            )}
          />

          <InfoRow
            label="Accepted At"
            value={formatDateTime(
              request.acceptedAt
            )}
          />

          <InfoRow
            label="Declined At"
            value={formatDateTime(
              request.declinedAt
            )}
          />
        </Section>
      </div>
    </div>
  );
}

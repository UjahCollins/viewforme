
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  KeyRound,
  Sparkles,
  HousePlus,
  Loader2,
  ShieldCheck,
  Pencil,
  CalendarDays,
  UserRound,
  MapPin,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000"
).replace(/\/$/, "");

const initialForm = {
  assistanceType: "",
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  postcode: "",
  preferredDate: "",
  preferredTime: "",
  collectionAddress: "",
  accessContactName: "",
  accessContactPhone: "",
  handoverInstructions: "",
  authorizationConfirmed: false,
  propertySize: "",
  cleaningType: "",
  cleaningNotes: "",
  additionalNotes: "",
};

const services = [
  {
    value: "KEY_COLLECTION",
    label: "Key Collection",
    description:
      "Arrange secure collection and handover of property keys.",
    Icon: KeyRound,
  },
  {
    value: "APARTMENT_CLEANING",
    label: "Apartment Cleaning",
    description:
      "Request cleaning before moving in, moving out, or during a tenancy.",
    Icon: Sparkles,
  },
  {
    value: "BOTH",
    label: "Both Services",
    description:
      "Combine key collection and apartment cleaning in one request.",
    Icon: HousePlus,
  },
];

const cleaningTypes = [
  { value: "GENERAL", label: "General Cleaning" },
  { value: "DEEP_CLEANING", label: "Deep Cleaning" },
  { value: "MOVE_IN", label: "Move-in Cleaning" },
  { value: "MOVE_OUT", label: "Move-out Cleaning" },
];

const inputClass =
  "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#2A9D8F] focus:ring-2 focus:ring-[#2A9D8F]/15";

const labelClass =
  "block text-sm font-medium text-slate-700";

// Defined outside the main component to preserve input focus.
function Field({ label, required = false, children }) {
  return (
    <label className={labelClass}>
      {label}
      {required && (
        <span className="ml-1 text-red-500">*</span>
      )}
      {children}
    </label>
  );
}

function ReviewRow({ label, value }) {
  return (
    <div className="flex flex-col gap-1 border-b border-slate-100 py-3 last:border-b-0 sm:flex-row sm:justify-between sm:gap-6">
      <span className="text-sm text-slate-500">
        {label}
      </span>
      <span className="break-words text-sm font-medium text-slate-900 sm:max-w-[65%] sm:text-right">
        {value || "Not provided"}
      </span>
    </div>
  );
}

function ReviewSection({
  title,
  icon: Icon,
  onEdit,
  children,
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-slate-50 px-5 py-4">
        <div className="flex items-center gap-2">
          <Icon size={19} className="text-[#2A9D8F]" />
          <h4 className="font-semibold text-slate-900">
            {title}
          </h4>
        </div>

        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2A9D8F] hover:underline"
        >
          <Pencil size={15} />
          Edit
        </button>
      </div>

      <div className="px-5 py-2">{children}</div>
    </section>
  );
}

function getTodayDate() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getErrorMessage(data) {
  const baseMessage =
    data?.message ||
    "Unable to submit your request. Please try again.";

  const validationErrors =
    data?.errors ||
    data?.details ||
    data?.issues;

  if (!validationErrors) {
    return baseMessage;
  }

  const errors = Array.isArray(validationErrors)
    ? validationErrors
    : typeof validationErrors === "object"
      ? Object.entries(validationErrors).map(
          ([field, message]) => ({
            field,
            message: Array.isArray(message)
              ? message.join(", ")
              : String(message),
          })
        )
      : [];

  if (!errors.length) {
    return baseMessage;
  }

  const formattedErrors = errors
    .map((item) => {
      const field = Array.isArray(item.path)
        ? item.path.join(".")
        : item.field || "Field";

      return `${field}: ${item.message}`;
    })
    .join("; ");

  return `${baseMessage} ${formattedErrors}`;
}

function getServiceLabel(value) {
  return (
    services.find((service) => service.value === value)
      ?.label || value
  );
}

function getCleaningLabel(value) {
  return (
    cleaningTypes.find((type) => type.value === value)
      ?.label || value
  );
}

export default function PropertyAssistance() {
  const [form, setForm] = useState(initialForm);
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [reviewConfirmed, setReviewConfirmed] =
    useState(false);

  const needsKeys =
    form.assistanceType === "KEY_COLLECTION" ||
    form.assistanceType === "BOTH";

  const needsCleaning =
    form.assistanceType === "APARTMENT_CLEANING" ||
    form.assistanceType === "BOTH";

  function update(name, value) {
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    // Any change requires a fresh review confirmation.
    setReviewConfirmed(false);
  }

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function goToStep(targetStep) {
    setError("");
    setReviewConfirmed(false);
    setStep(targetStep);
    scrollToTop();
  }

  function validateStep(currentStep) {
    if (currentStep === 1) {
      if (!form.assistanceType) {
        return "Please select a service to continue.";
      }
    }

    if (currentStep === 2) {
      if (
        !form.fullName.trim() ||
        !form.email.trim() ||
        !form.phone.trim() ||
        !form.address.trim()
      ) {
        return "Please complete all required contact and property fields.";
      }

      if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
          form.email.trim()
        )
      ) {
        return "Please enter a valid email address.";
      }
    }

    if (currentStep === 3) {
      if (!form.preferredDate) {
        return "Please select a preferred service date.";
      }

      if (form.preferredDate < getTodayDate()) {
        return "Please select today or a future date.";
      }

      if (needsKeys) {
        if (
          !form.collectionAddress.trim() ||
          !form.accessContactName.trim() ||
          !form.accessContactPhone.trim()
        ) {
          return "Please complete all required key collection details.";
        }

        if (!form.authorizationConfirmed) {
          return "Please confirm that you are authorised to arrange key collection.";
        }
      }

      if (needsCleaning) {
        if (!form.propertySize || !form.cleaningType) {
          return "Please select the property size and cleaning type.";
        }

        if (
          !cleaningTypes.some(
            (type) => type.value === form.cleaningType
          )
        ) {
          return "Please select a valid cleaning type.";
        }
      }
    }

    return "";
  }

  function nextStep() {
    const validationError = validateStep(step);

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setReviewConfirmed(false);
    setStep((previous) => Math.min(previous + 1, 4));
    scrollToTop();
  }

  function previousStep() {
    goToStep(Math.max(step - 1, 1));
  }

  function buildPayload() {
    const payload = {
      assistanceType: form.assistanceType,

      customer: {
        fullName: form.fullName.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
      },

      property: {
        address: form.address.trim(),
        ...(form.city.trim() && {
          city: form.city.trim(),
        }),
        ...(form.postcode.trim() && {
          postcode: form.postcode.trim(),
        }),
      },

      schedule: {
        preferredDate: form.preferredDate,
        ...(form.preferredTime && {
          preferredTime: form.preferredTime,
        }),
      },
    };

    if (needsKeys) {
      payload.keyCollection = {
        collectionAddress: form.collectionAddress.trim(),
        accessContactName: form.accessContactName.trim(),
        accessContactPhone: form.accessContactPhone.trim(),
        authorizationConfirmed:
          form.authorizationConfirmed,

        ...(form.handoverInstructions.trim() && {
          handoverInstructions:
            form.handoverInstructions.trim(),
        }),
      };
    }

    if (needsCleaning) {
      payload.cleaning = {
        propertySize: form.propertySize,
        cleaningType: form.cleaningType,

        ...(form.cleaningNotes.trim() && {
          cleaningNotes: form.cleaningNotes.trim(),
        }),
      };
    }

    if (form.additionalNotes.trim()) {
      payload.additionalNotes =
        form.additionalNotes.trim();
    }

    return payload;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    // Only Step 4 can submit the application.
    if (step !== 4 || submitting) return;

    if (!reviewConfirmed) {
      setError(
        "Please review and confirm your application details before submitting."
      );
      return;
    }

    // Revalidate all steps before making the API request.
    for (const currentStep of [1, 2, 3]) {
      const validationError = validateStep(currentStep);

      if (validationError) {
        setError(validationError);
        setReviewConfirmed(false);
        setStep(currentStep);
        scrollToTop();
        return;
      }
    }

    setSubmitting(true);
    setError("");

    const payload = buildPayload();

    try {
      const response = await fetch(
        `${API_URL}/api/property-assistance/requests`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const contentType =
        response.headers.get("content-type") || "";

      if (!contentType.includes("application/json")) {
        throw new Error(
          "The server returned an unexpected response. Please try again."
        );
      }

      const data = await response.json();

      if (!response.ok || !data.success) {
        console.error(
          "Property Assistance API Validation Error:",
          {
            status: response.status,
            response: data,
          }
        );

        throw new Error(getErrorMessage(data));
      }

      setResult(data.data || {});
      setStep(5);
      scrollToTop();
    } catch (err) {
      console.error(
        "Property Assistance submission failed:",
        err
      );

      setError(
        err.message ||
          "Something went wrong while submitting your request."
      );

      scrollToTop();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 pb-20">
      {/* HERO */}

      <section className="bg-[#0F766E] px-4 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-teal-100">
            ViewForMe Property Services
          </p>

          <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">
            Property Assistance, Made Simple.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-teal-50">
            Need your property keys collected or your apartment
            cleaned? Tell us what you need, and our team will
            review your request and provide a personalised quotation.
          </p>
        </div>
      </section>

      {/* APPLICATION FORM */}

      <div className="mx-auto -mt-7 max-w-4xl px-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-9">
          {step !== 5 && (
            <>
              {/* PROGRESS */}

              <div className="mb-8">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-xl font-bold text-slate-900">
                    {step === 4
                      ? "Review Your Application"
                      : "Property Assistance Request"}
                  </h2>

                  <span className="text-sm font-medium text-[#2A9D8F]">
                    Step {step} of 4
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((item) => (
                    <div
                      key={item}
                      className={`h-2 rounded-full ${
                        item <= step
                          ? "bg-[#2A9D8F]"
                          : "bg-slate-200"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* ERROR */}

              {error && (
                <div
                  role="alert"
                  className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
                >
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                {/* STEP 1: SERVICE SELECTION */}

                {step === 1 && (
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      What service do you need?
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      Select the service that best suits
                      your property needs.
                    </p>

                    <div className="mt-6 grid gap-4 sm:grid-cols-3">
                      {services.map(
                        ({
                          value,
                          label,
                          description,
                          Icon,
                        }) => (
                          <button
                            key={value}
                            type="button"
                            onClick={() =>
                              update("assistanceType", value)
                            }
                            aria-pressed={
                              form.assistanceType === value
                            }
                            className={`rounded-2xl border-2 p-5 text-left transition ${
                              form.assistanceType === value
                                ? "border-[#2A9D8F] bg-teal-50"
                                : "border-slate-200 hover:border-teal-300"
                            }`}
                          >
                            <Icon className="h-8 w-8 text-[#2A9D8F]" />

                            <h4 className="mt-4 font-semibold text-slate-900">
                              {label}
                            </h4>

                            <p className="mt-2 text-sm leading-6 text-slate-500">
                              {description}
                            </p>
                          </button>
                        )
                      )}
                    </div>
                  </div>
                )}

                {/* STEP 2: CONTACT AND PROPERTY */}

                {step === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-slate-900">
                      Contact & Property Details
                    </h3>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Full Name" required>
                        <input
                          className={inputClass}
                          value={form.fullName}
                          onChange={(e) =>
                            update("fullName", e.target.value)
                          }
                          placeholder="Your full name"
                        />
                      </Field>

                      <Field label="Email Address" required>
                        <input
                          type="email"
                          className={inputClass}
                          value={form.email}
                          onChange={(e) =>
                            update("email", e.target.value)
                          }
                          placeholder="you@example.com"
                        />
                      </Field>

                      <Field label="Phone Number" required>
                        <input
                          type="tel"
                          className={inputClass}
                          value={form.phone}
                          onChange={(e) =>
                            update("phone", e.target.value)
                          }
                          placeholder="+44..."
                        />
                      </Field>

                      <Field label="Property Address" required>
                        <input
                          className={inputClass}
                          value={form.address}
                          onChange={(e) =>
                            update("address", e.target.value)
                          }
                          placeholder="Street address"
                        />
                      </Field>

                      <Field label="City">
                        <input
                          className={inputClass}
                          value={form.city}
                          onChange={(e) =>
                            update("city", e.target.value)
                          }
                          placeholder="Belfast"
                        />
                      </Field>

                      <Field label="Postcode">
                        <input
                          className={inputClass}
                          value={form.postcode}
                          onChange={(e) =>
                            update("postcode", e.target.value)
                          }
                          placeholder="BT1..."
                        />
                      </Field>
                    </div>
                  </div>
                )}

                {/* STEP 3: SERVICE REQUIREMENTS */}

                {step === 3 && (
                  <div className="space-y-7">
                    <h3 className="text-lg font-semibold text-slate-900">
                      Service Requirements
                    </h3>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Preferred Date" required>
                        <input
                          type="date"
                          min={getTodayDate()}
                          className={inputClass}
                          value={form.preferredDate}
                          onChange={(e) =>
                            update(
                              "preferredDate",
                              e.target.value
                            )
                          }
                        />
                      </Field>

                      <Field label="Preferred Time">
                        <input
                          type="time"
                          className={inputClass}
                          value={form.preferredTime}
                          onChange={(e) =>
                            update(
                              "preferredTime",
                              e.target.value
                            )
                          }
                        />
                      </Field>
                    </div>

                    {/* KEY COLLECTION */}

                    {needsKeys && (
                      <div className="space-y-5 rounded-2xl border border-slate-200 p-5">
                        <div className="flex items-center gap-3">
                          <KeyRound className="text-[#2A9D8F]" />
                          <h4 className="font-semibold text-slate-900">
                            Key Collection Details
                          </h4>
                        </div>

                        <Field label="Collection Address" required>
                          <input
                            className={inputClass}
                            value={form.collectionAddress}
                            onChange={(e) =>
                              update(
                                "collectionAddress",
                                e.target.value
                              )
                            }
                            placeholder="Where should we collect the keys?"
                          />
                        </Field>

                        <div className="grid gap-5 sm:grid-cols-2">
                          <Field label="Contact Person" required>
                            <input
                              className={inputClass}
                              value={form.accessContactName}
                              onChange={(e) =>
                                update(
                                  "accessContactName",
                                  e.target.value
                                )
                              }
                              placeholder="Landlord or agent name"
                            />
                          </Field>

                          <Field label="Contact Phone" required>
                            <input
                              type="tel"
                              className={inputClass}
                              value={form.accessContactPhone}
                              onChange={(e) =>
                                update(
                                  "accessContactPhone",
                                  e.target.value
                                )
                              }
                              placeholder="+44..."
                            />
                          </Field>
                        </div>

                        <Field label="Handover Instructions">
                          <textarea
                            rows={3}
                            className={inputClass}
                            value={form.handoverInstructions}
                            onChange={(e) =>
                              update(
                                "handoverInstructions",
                                e.target.value
                              )
                            }
                            placeholder="Any special instructions?"
                          />
                        </Field>

                        <label className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                          <input
                            type="checkbox"
                            checked={form.authorizationConfirmed}
                            onChange={(e) =>
                              update(
                                "authorizationConfirmed",
                                e.target.checked
                              )
                            }
                            className="mt-1 h-4 w-4 accent-[#2A9D8F]"
                          />
                          I confirm that I am authorised
                          to arrange key collection for
                          this property.
                        </label>
                      </div>
                    )}

                    {/* APARTMENT CLEANING */}

                    {needsCleaning && (
                      <div className="space-y-5 rounded-2xl border border-slate-200 p-5">
                        <div className="flex items-center gap-3">
                          <Sparkles className="text-[#2A9D8F]" />
                          <h4 className="font-semibold text-slate-900">
                            Apartment Cleaning Details
                          </h4>
                        </div>

                        <Field label="Property Size" required>
                          <select
                            className={inputClass}
                            value={form.propertySize}
                            onChange={(e) =>
                              update(
                                "propertySize",
                                e.target.value
                              )
                            }
                          >
                            <option value="">
                              Select property size
                            </option>
                            <option value="Studio">
                              Studio
                            </option>
                            <option value="1-bedroom apartment">
                              1-bedroom apartment
                            </option>
                            <option value="2-bedroom apartment">
                              2-bedroom apartment
                            </option>
                            <option value="3-bedroom apartment">
                              3-bedroom apartment
                            </option>
                            <option value="4+ bedroom property">
                              4+ bedroom property
                            </option>
                          </select>
                        </Field>

                        <Field label="Cleaning Type" required>
                          <select
                            className={inputClass}
                            value={form.cleaningType}
                            onChange={(e) =>
                              update(
                                "cleaningType",
                                e.target.value
                              )
                            }
                          >
                            <option value="">
                              Select cleaning type
                            </option>
                            {cleaningTypes.map((type) => (
                              <option
                                key={type.value}
                                value={type.value}
                              >
                                {type.label}
                              </option>
                            ))}
                          </select>
                        </Field>

                        <Field label="Cleaning Instructions">
                          <textarea
                            rows={3}
                            className={inputClass}
                            value={form.cleaningNotes}
                            onChange={(e) =>
                              update(
                                "cleaningNotes",
                                e.target.value
                              )
                            }
                            placeholder="Tell us about any specific cleaning requirements."
                          />
                        </Field>
                      </div>
                    )}
                  </div>
                )}

                {/* STEP 4: REVIEW AND CONFIRM */}

                {step === 4 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        Review Your Application
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        Please carefully review the details
                        below. You can edit any section before
                        submitting your request.
                      </p>
                    </div>

                    <ReviewSection
                      title="Selected Service"
                      icon={ClipboardList}
                      onEdit={() => goToStep(1)}
                    >
                      <ReviewRow
                        label="Service"
                        value={getServiceLabel(
                          form.assistanceType
                        )}
                      />
                    </ReviewSection>

                    <ReviewSection
                      title="Contact Information"
                      icon={UserRound}
                      onEdit={() => goToStep(2)}
                    >
                      <ReviewRow
                        label="Full Name"
                        value={form.fullName}
                      />
                      <ReviewRow
                        label="Email"
                        value={form.email}
                      />
                      <ReviewRow
                        label="Phone"
                        value={form.phone}
                      />
                    </ReviewSection>

                    <ReviewSection
                      title="Property Information"
                      icon={MapPin}
                      onEdit={() => goToStep(2)}
                    >
                      <ReviewRow
                        label="Address"
                        value={form.address}
                      />
                      <ReviewRow
                        label="City"
                        value={form.city}
                      />
                      <ReviewRow
                        label="Postcode"
                        value={form.postcode}
                      />
                    </ReviewSection>

                    <ReviewSection
                      title="Schedule"
                      icon={CalendarDays}
                      onEdit={() => goToStep(3)}
                    >
                      <ReviewRow
                        label="Preferred Date"
                        value={form.preferredDate}
                      />
                      <ReviewRow
                        label="Preferred Time"
                        value={form.preferredTime}
                      />
                    </ReviewSection>

                    {needsKeys && (
                      <ReviewSection
                        title="Key Collection"
                        icon={KeyRound}
                        onEdit={() => goToStep(3)}
                      >
                        <ReviewRow
                          label="Collection Address"
                          value={form.collectionAddress}
                        />
                        <ReviewRow
                          label="Contact Person"
                          value={form.accessContactName}
                        />
                        <ReviewRow
                          label="Contact Phone"
                          value={form.accessContactPhone}
                        />
                        <ReviewRow
                          label="Handover Instructions"
                          value={form.handoverInstructions}
                        />
                        <ReviewRow
                          label="Authorisation"
                          value={
                            form.authorizationConfirmed
                              ? "Confirmed"
                              : "Not confirmed"
                          }
                        />
                      </ReviewSection>
                    )}

                    {needsCleaning && (
                      <ReviewSection
                        title="Apartment Cleaning"
                        icon={Sparkles}
                        onEdit={() => goToStep(3)}
                      >
                        <ReviewRow
                          label="Property Size"
                          value={form.propertySize}
                        />
                        <ReviewRow
                          label="Cleaning Type"
                          value={getCleaningLabel(
                            form.cleaningType
                          )}
                        />
                        <ReviewRow
                          label="Cleaning Instructions"
                          value={form.cleaningNotes}
                        />
                      </ReviewSection>
                    )}

                    <Field label="Additional Notes (Optional)">
                      <textarea
                        rows={4}
                        className={inputClass}
                        value={form.additionalNotes}
                        onChange={(e) =>
                          update(
                            "additionalNotes",
                            e.target.value
                          )
                        }
                        placeholder="Anything else our team should know?"
                      />
                    </Field>

                    <div className="flex items-start gap-3 rounded-xl bg-teal-50 p-5 text-sm leading-6 text-teal-800">
                      <ShieldCheck className="mt-1 h-5 w-5 shrink-0" />
                      <p>
                        No payment is required at this stage.
                        ViewForMe will review your request
                        and send a personalised quotation
                        to your email address.
                      </p>
                    </div>

                    {/* EXPLICIT CONFIRMATION */}

                    <div className="rounded-xl border border-slate-200 p-5">
                      <label className="flex cursor-pointer items-start gap-3">
                        <input
                          type="checkbox"
                          checked={reviewConfirmed}
                          onChange={(e) => {
                            setReviewConfirmed(
                              e.target.checked
                            );
                            setError("");
                          }}
                          className="mt-1 h-5 w-5 shrink-0 accent-[#2A9D8F]"
                        />
                        <span className="text-sm leading-7 text-slate-700">
                          I have reviewed my application
                          and confirm that all information
                          provided is accurate. I understand
                          that submitting this request does
                          not require immediate payment
                          and that ViewForMe will contact
                          me with a quotation.
                        </span>
                      </label>
                    </div>
                  </div>
                )}

                {/* NAVIGATION */}

                <div className="mt-9 flex items-center justify-between gap-4 border-t border-slate-100 pt-6">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={previousStep}
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
                    >
                      <ArrowLeft size={18} />
                      Back
                    </button>
                  ) : (
                    <span />
                  )}

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#2A9D8F] px-6 py-3 font-semibold text-white hover:bg-[#23877c]"
                    >
                      {step === 3
                        ? "Review Application"
                        : "Continue"}
                      <ArrowRight size={18} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={
                        submitting || !reviewConfirmed
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-[#2A9D8F] px-6 py-3 font-semibold text-white transition hover:bg-[#23877c] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {submitting ? (
                        <>
                          <Loader2
                            size={18}
                            className="animate-spin"
                          />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <CheckCircle2 size={18} />
                          Confirm & Submit Application
                        </>
                      )}
                    </button>
                  )}
                </div>
              </form>
            </>
          )}

          {/* STEP 5: SUBMISSION SUCCESS */}

          {step === 5 && (
            <div className="py-12 text-center">
              <CheckCircle2 className="mx-auto h-20 w-20 text-[#2A9D8F]" />

              <h2 className="mt-6 text-3xl font-bold text-slate-900">
                Application Submitted Successfully!
              </h2>

              <p className="mx-auto mt-4 max-w-lg leading-7 text-slate-600">
                Thank you for choosing ViewForMe.
                Your Property Assistance request has
                been received. Our team will review
                your application and send a personalised
                quotation to your email.
              </p>

              {result?.reference && (
                <div className="mx-auto mt-7 max-w-sm rounded-xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">
                    Application Reference
                  </p>

                  <p className="mt-2 font-bold text-[#2A9D8F]">
                    {result.reference}
                  </p>
                </div>
              )}

              <Link
                to="/"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#2A9D8F] px-7 py-3 font-semibold text-white"
              >
                Return to Home
                <ArrowRight size={18} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

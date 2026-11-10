
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  HousePlus,
  Search,
  RefreshCw,
  Eye,
  CalendarDays,
  Clock3,
  CheckCircle2,
  FileText,
  AlertCircle,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000"
).replace(/\/$/, "");

const serviceLabels = {
  KEY_COLLECTION: "Key Collection",
  APARTMENT_CLEANING: "Apartment Cleaning",
  BOTH: "Both Services",
};

const statusStyles = {
  PENDING: "bg-amber-50 text-amber-700",
  QUOTED: "bg-blue-50 text-blue-700",
  ACCEPTED: "bg-emerald-50 text-emerald-700",
  DECLINED: "bg-red-50 text-red-700",
  EXPIRED: "bg-slate-100 text-slate-600",
  CANCELLED: "bg-slate-100 text-slate-600",
};

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        statusStyles[status] ||
        "bg-slate-100 text-slate-600"
      }`}
    >
      {status || "UNKNOWN"}
    </span>
  );
}

function StatCard({ title, value, Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-500">
          {title}
        </span>

        <div className={`rounded-xl p-2.5 ${color}`}>
          <Icon size={19} />
        </div>
      </div>

      <p className="mt-4 text-3xl font-bold text-slate-900">
        {value}
      </p>
    </div>
  );
}

export default function PropertyAssistanceRequests() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState("ALL");

  async function fetchRequests(isRefresh = false) {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const response = await fetch(
        `${API_URL}/api/admin/property-assistance`,
        {
          method: "GET",
          credentials: "include",
          headers: {
            Accept: "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
          "Unable to load property assistance requests."
        );
      }

      // Supports a plain array or a paginated response.
      const records =
        Array.isArray(data.data)
          ? data.data
          : data.data?.requests ||
            data.data?.items ||
            [];

      setRequests(
        Array.isArray(records) ? records : []
      );
    } catch (err) {
      setError(
        err.message ||
        "Something went wrong while loading requests."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    fetchRequests();
  }, []);

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const searchValue = search
        .trim()
        .toLowerCase();

      const searchableText = [
        request.reference,
        request.fullName,
        request.email,
        request.phone,
        request.propertyAddress,
        request.propertyCity,
        serviceLabels[request.assistanceType],
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !searchValue ||
        searchableText.includes(searchValue);

      const matchesStatus =
        statusFilter === "ALL" ||
        request.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [requests, search, statusFilter]);

  const stats = useMemo(() => {
    return {
      total: requests.length,
      pending: requests.filter(
        (request) => request.status === "PENDING"
      ).length,
      quoted: requests.filter(
        (request) => request.status === "QUOTED"
      ).length,
      accepted: requests.filter(
        (request) => request.status === "ACCEPTED"
      ).length,
    };
  }, [requests]);

  return (
    <div className="space-y-7">
      {/* PAGE HEADER */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Property Assistance
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage property assistance requests,
            quotations and customer payments.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchRequests(true)}
          disabled={loading || refreshing}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={
              refreshing ? "animate-spin" : ""
            }
          />

          Refresh
        </button>
      </div>

      {/* STATISTICS */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Requests"
          value={stats.total}
          Icon={HousePlus}
          color="bg-teal-50 text-teal-700"
        />

        <StatCard
          title="Pending Review"
          value={stats.pending}
          Icon={Clock3}
          color="bg-amber-50 text-amber-700"
        />

        <StatCard
          title="Quoted"
          value={stats.quoted}
          Icon={FileText}
          color="bg-blue-50 text-blue-700"
        />

        <StatCard
          title="Accepted"
          value={stats.accepted}
          Icon={CheckCircle2}
          color="bg-emerald-50 text-emerald-700"
        />
      </div>

      {/* REQUESTS TABLE */}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-5">
          <h2 className="text-lg font-semibold text-slate-900">
            All Requests
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            View and manage submitted property
            assistance applications.
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search reference, name, email..."
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-[#2A9D8F]"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#2A9D8F]"
            >
              <option value="ALL">
                All Statuses
              </option>
              <option value="PENDING">
                Pending
              </option>
              <option value="QUOTED">
                Quoted
              </option>
              <option value="ACCEPTED">
                Accepted
              </option>
              <option value="DECLINED">
                Declined
              </option>
              <option value="EXPIRED">
                Expired
              </option>
              <option value="CANCELLED">
                Cancelled
              </option>
            </select>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="m-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="py-20 text-center text-sm text-slate-500">
            Loading property assistance requests...
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="py-20 text-center">
            <HousePlus
              size={38}
              className="mx-auto text-slate-300"
            />

            <h3 className="mt-4 font-semibold text-slate-700">
              No requests found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              {search || statusFilter !== "ALL"
                ? "Try changing your search or filters."
                : "Submitted requests will appear here."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4">
                    Reference
                  </th>
                  <th className="px-5 py-4">
                    Customer
                  </th>
                  <th className="px-5 py-4">
                    Service
                  </th>
                  <th className="px-5 py-4">
                    Preferred Date
                  </th>
                  <th className="px-5 py-4">
                    Status
                  </th>
                  <th className="px-5 py-4">
                    Submitted
                  </th>
                  <th className="px-5 py-4 text-right">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredRequests.map((request) => (
                  <tr
                    key={request.id}
                    className="hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 font-semibold text-[#2A9D8F]">
                      {request.reference}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-slate-900">
                        {request.fullName}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {request.email}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-slate-700">
                      {serviceLabels[
                        request.assistanceType
                      ] || request.assistanceType}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-slate-600">
                        <CalendarDays size={15} />
                        {formatDate(
                          request.preferredDate
                        )}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge
                        status={request.status}
                      />
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {formatDate(
                        request.createdAt
                      )}
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          navigate(
                            `/admin/property-assistance/${request.id}`
                          )
                        }
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 font-semibold text-[#2A9D8F] hover:bg-teal-50"
                      >
                        <Eye size={16} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && filteredRequests.length > 0 && (
          <div className="border-t border-slate-100 px-5 py-4 text-sm text-slate-500">
            Showing {filteredRequests.length} of{" "}
            {requests.length} loaded requests
          </div>
        )}
      </div>
    </div>
  );
}

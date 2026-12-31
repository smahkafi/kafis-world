
"use client";

import { useCallback, useEffect, useState } from "react";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const [selectedLead, setSelectedLead] = useState(null);
  const [leadToDelete, setLeadToDelete] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const fetchLeads = useCallback(async () => {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const token = localStorage.getItem("token");

      const res = await fetch(`${API_BASE_URL}/leads`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      const data = await res.json();

      if (!data.success) {
        setErrorMessage(data.message || "Failed to fetch leads");
        return;
      }

      setLeads(data.data || []);
    } catch (error) {
      setErrorMessage(error.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isActive = true;

    const initializeLeads = async () => {
      await Promise.resolve();

      if (isActive) {
        await fetchLeads();
      }
    };

    initializeLeads();

    return () => {
      isActive = false;
    };
  }, [fetchLeads]);

  const handleDeleteLead = async () => {
    if (!leadToDelete?._id) return;

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${API_BASE_URL}/leads/${leadToDelete._id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!data.success) {
        setErrorMessage(data.message || "Failed to delete lead");
        setLeadToDelete(null);
        return;
      }

      setLeads((prevLeads) =>
        prevLeads.filter((lead) => lead._id !== leadToDelete._id)
      );

      setLeadToDelete(null);
      setSuccessMessage("Lead deleted successfully");
    } catch (error) {
      setErrorMessage(error.message || "Something went wrong");
      setLeadToDelete(null);
    }
  };

  const formatDate = (dateValue) => {
    if (!dateValue) return "-";

    return new Date(dateValue).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen text-white">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
          Admin
        </p>

        <h1 className="mt-3 text-3xl font-bold">Leads Management</h1>

        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          View and manage contact form submissions from your portfolio website.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-xl">
        {isLoading ? (
          <div className="rounded-xl bg-slate-950 p-5 text-sm text-slate-300">
            Loading leads...
          </div>
        ) : errorMessage ? (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-5 text-sm text-red-300">
            {errorMessage}
          </div>
        ) : leads.length === 0 ? (
          <div className="rounded-xl bg-slate-950 p-5 text-sm text-slate-300">
            No leads found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-slate-300">
                  <th className="px-4 py-3 font-semibold">Name</th>
                  <th className="px-4 py-3 font-semibold">Email</th>
                  <th className="px-4 py-3 font-semibold">Message</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody>
                {leads.map((lead) => (
                  <tr
                    key={lead._id}
                    className="border-b border-slate-800 text-slate-300"
                  >
                    <td className="px-4 py-4 font-medium text-white">
                      {lead.name || "-"}
                    </td>

                    <td className="px-4 py-4">{lead.email || "-"}</td>

                    <td className="max-w-[260px] truncate px-4 py-4">
                      {lead.message || "-"}
                    </td>

                    <td className="px-4 py-4">
                      {formatDate(lead.createdAt)}
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedLead(lead)}
                          className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                        >
                          View
                        </button>

                        <button
                          type="button"
                          onClick={() => setLeadToDelete(lead)}
                          className="rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-700"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedLead && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-white">Lead Details</h2>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <p className="text-slate-500">Name</p>
                <p className="mt-1 text-white">
                  {selectedLead.name || "-"}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Email</p>
                <p className="mt-1 text-white">
                  {selectedLead.email || "-"}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Phone</p>
                <p className="mt-1 text-white">
                  {selectedLead.phone || "-"}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Message</p>
                <p className="mt-1 whitespace-pre-wrap text-white">
                  {selectedLead.message || "-"}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Date</p>
                <p className="mt-1 text-white">
                  {formatDate(selectedLead.createdAt)}
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-600"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {leadToDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-white">Delete Lead?</h2>

            <p className="mt-3 text-sm text-slate-300">
              Are you sure you want to delete this lead? This action cannot be
              undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setLeadToDelete(null)}
                className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-600"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteLead}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {successMessage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-white">Success</h2>

            <p className="mt-3 text-sm text-slate-300">
              {successMessage}
            </p>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSuccessMessage("")}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

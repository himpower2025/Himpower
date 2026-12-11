"use client";

import React, { useState, useEffect } from "react";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { signInWithPopup, signOut, User } from "firebase/auth";
import { auth, db, googleProvider, handleFirestoreError, OperationType } from "../lib/firebase";

interface Inquiry {
  id?: string;
  dbId: string;
  name: string;
  email: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
  status: "pending" | "reviewed" | "completed";
  createdAt: { toDate?: () => Date } | null;
}

export function AdminInbox() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);
  const [errorText, setErrorText] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const adminEmail = "himpower2025@gmail.com";

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user || user.email !== adminEmail) {
      setTimeout(() => {
        setInquiries([]);
      }, 0);
      return;
    }

    setTimeout(() => {
      setLoadingInquiries(true);
      setErrorText("");
    }, 0);

    const path = "inquiries";
    const q = query(collection(db, "inquiries"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items = snapshot.docs.map((item) => ({
          dbId: item.id,
          ...item.data(),
        })) as unknown as Inquiry[];
        setInquiries(items);
        setLoadingInquiries(false);
      },
      (err) => {
        setLoadingInquiries(false);
        try {
          handleFirestoreError(err, OperationType.LIST, path);
        } catch (formattedErr) {
          if (formattedErr instanceof Error) {
            setErrorText("Access Denied or Database Error: " + formattedErr.message);
          }
        }
      }
    );

    return () => unsubscribe();
  }, [user]);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      if (err instanceof Error) {
        setErrorText("Login cancelled or failed: " + err.message);
      }
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      if (err instanceof Error) {
        setErrorText("Sign-out failed: " + err.message);
      }
    }
  };

  const updateStatus = async (inquiryId: string, newStatus: "pending" | "reviewed" | "completed") => {
    const path = `inquiries/${inquiryId}`;
    try {
      await updateDoc(doc(db, "inquiries", inquiryId), {
        status: newStatus,
      });
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, path);
      } catch {
        setErrorText("Failed to update status: Permission denied.");
      }
    }
  };

  const confirmDeleteInquiry = async (inquiryId: string) => {
    const path = `inquiries/${inquiryId}`;
    try {
      await deleteDoc(doc(db, "inquiries", inquiryId));
      setPendingDeleteId(null);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, path);
      } catch {
        setErrorText("Failed to delete inquiry: Permission denied.");
      }
    }
  };

  const filteredInquiries = inquiries.filter((inq) => {
    if (statusFilter === "all") return true;
    return inq.status === statusFilter;
  });

  const formatDate = (timestamp: { toDate?: () => Date } | null) => {
    if (!timestamp) return "Just now";
    const date = timestamp.toDate ? timestamp.toDate() : new Date();
    return date.toLocaleDateString() + " " + date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  if (authLoading) {
    return (
      <div className="flex items-center justify-center py-10 text-sm text-slate-500">
        Loading admin inbox...
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm sm:p-6 lg:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Himpower Inbox Console</h3>
          <p className="text-xs text-slate-600">
            Review and track incoming project requests.
          </p>
        </div>

        <div>
          {user ? (
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700">
                {user.email}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="cursor-pointer rounded-lg bg-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-300"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleLogin}
              className="cursor-pointer rounded-lg bg-slate-900 px-5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
            >
              Sign In with Google
            </button>
          )}
        </div>
      </div>

      {!user && (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="text-sm font-semibold text-slate-800">Administrator Sign-In Required</p>
          <p className="mx-auto mt-1.5 max-w-sm text-xs leading-relaxed text-slate-600">
            Sign in with authorized account <code className="rounded bg-slate-100 px-1.5 py-0.5 text-blue-700">himpower2025@gmail.com</code> to view submitted inquiries.
          </p>
          <button
            type="button"
            onClick={handleLogin}
            className="mt-4 cursor-pointer rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-800"
          >
            Sign In as Admin
          </button>
        </div>
      )}

      {user && user.email !== adminEmail && (
        <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-6 text-center">
          <p className="text-sm font-semibold text-rose-800">Unauthorized Account</p>
          <p className="mx-auto mt-1 max-w-sm text-xs leading-relaxed text-rose-700">
            Signed in as <b>{user.email}</b>. Please sign in with the owner account to manage inquiries.
          </p>
        </div>
      )}

      {user && user.email === adminEmail && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-600">Status:</span>
              <div className="flex flex-wrap gap-1.5">
                {["all", "pending", "reviewed", "completed"].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`cursor-pointer rounded-lg border px-3 py-1 text-xs font-medium capitalize transition ${
                      statusFilter === st
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-xs font-medium tabular-nums text-slate-600">
              Showing <b className="text-slate-900">{filteredInquiries.length}</b> inquiries
            </div>
          </div>

          {errorText && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-800">
              {errorText}
            </div>
          )}

          {loadingInquiries ? (
            <div className="py-12 text-center text-xs text-slate-500">
              Loading inquiries...
            </div>
          ) : filteredInquiries.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white py-12 text-center text-xs text-slate-500">
              No inquiries found for this filter.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
              {filteredInquiries.map((inq) => {
                const recordId = inq.id || inq.dbId;
                return (
                  <div
                    key={recordId}
                    className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">{inq.name}</h4>
                        <a
                          href={`mailto:${inq.email}`}
                          className="text-xs text-blue-700 hover:underline"
                        >
                          {inq.email}
                        </a>
                      </div>
                      <span
                        className={`text-xs font-bold uppercase ${
                          inq.status === "pending"
                            ? "text-amber-700"
                            : inq.status === "reviewed"
                            ? "text-cyan-700"
                            : "text-emerald-700"
                        }`}
                      >
                        {inq.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-700 sm:grid-cols-3">
                      <div>
                        <span className="block text-[11px] font-semibold text-slate-500">
                          Service
                        </span>
                        <span className="block truncate font-medium text-slate-800">
                          {inq.projectType}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[11px] font-semibold text-slate-500">
                          Budget
                        </span>
                        <span className="block truncate font-medium tabular-nums text-slate-800">
                          {inq.budget}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[11px] font-semibold text-slate-500">
                          Timeline
                        </span>
                        <span className="block truncate font-medium text-slate-800">
                          {inq.timeline}
                        </span>
                      </div>
                    </div>

                    <div>
                      <span className="block text-[11px] font-semibold text-slate-500">
                        Message
                      </span>
                      <p className="mt-1 line-clamp-4 whitespace-pre-wrap rounded-lg bg-slate-50 p-2.5 text-xs leading-relaxed text-slate-700">
                        {inq.message}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-2 text-xs">
                      <span className="tabular-nums text-slate-500">{formatDate(inq.createdAt)}</span>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {inq.status === "pending" && (
                          <button
                            type="button"
                            onClick={() => updateStatus(recordId, "reviewed")}
                            className="cursor-pointer rounded bg-blue-50 px-2.5 py-1 font-semibold text-blue-700 transition hover:bg-blue-100"
                          >
                            Mark Reviewed
                          </button>
                        )}
                        {inq.status !== "completed" && (
                          <button
                            type="button"
                            onClick={() => updateStatus(recordId, "completed")}
                            className="cursor-pointer rounded bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-800 transition hover:bg-emerald-100"
                          >
                            Mark Done
                          </button>
                        )}
                        {pendingDeleteId === recordId ? (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => confirmDeleteInquiry(recordId)}
                              className="cursor-pointer rounded bg-rose-600 px-2.5 py-1 font-semibold text-white transition hover:bg-rose-700"
                            >
                              Confirm Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setPendingDeleteId(null)}
                              className="cursor-pointer rounded bg-slate-100 px-2 py-1 font-semibold text-slate-700 transition hover:bg-slate-200"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPendingDeleteId(recordId)}
                            className="cursor-pointer rounded bg-rose-50 px-2.5 py-1 font-semibold text-rose-700 transition hover:bg-rose-100"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

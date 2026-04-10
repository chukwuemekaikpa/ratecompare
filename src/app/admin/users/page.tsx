"use client";

import { useState, useMemo } from "react";
import { formatNGN } from "@/lib/utils";
import { PLAN_LABELS } from "@/types";
import type { SubscriptionPlan } from "@/types";
import {
  Search,
  Plus,
  Pencil,
  Download,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  ShieldCheck,
  ArrowUpCircle,
} from "lucide-react";
import { Modal, FormField, inputClass, selectClass } from "@/components/admin/modal";

// Mock user data (will be replaced by real DB queries)
interface MockUser {
  id: string;
  name: string;
  email: string;
  tier: "free" | "premium";
  plan?: SubscriptionPlan;
  joinDate: string;
  status: "active" | "expired" | "suspended";
  totalPaid: number;
  lastPayment?: string;
}

const initialUsers: MockUser[] = [
  {
    id: "u-001",
    name: "Adewale Johnson",
    email: "adewale@gmail.com",
    tier: "premium",
    plan: "annual",
    joinDate: "2026-01-15",
    status: "active",
    totalPaid: 12000,
    lastPayment: "2026-01-15",
  },
  {
    id: "u-002",
    name: "Chioma Okafor",
    email: "chioma.ok@yahoo.com",
    tier: "premium",
    plan: "monthly",
    joinDate: "2026-02-20",
    status: "active",
    totalPaid: 6000,
    lastPayment: "2026-04-01",
  },
  {
    id: "u-003",
    name: "Ibrahim Musa",
    email: "ibmusa@hotmail.com",
    tier: "free",
    joinDate: "2026-03-10",
    status: "active",
    totalPaid: 0,
  },
  {
    id: "u-004",
    name: "Funke Adeyemi",
    email: "funke.a@outlook.com",
    tier: "premium",
    plan: "quarterly",
    joinDate: "2025-11-05",
    status: "active",
    totalPaid: 8000,
    lastPayment: "2026-03-05",
  },
  {
    id: "u-005",
    name: "Emeka Nwosu",
    email: "emeka.n@gmail.com",
    tier: "premium",
    plan: "one_time",
    joinDate: "2026-04-08",
    status: "expired",
    totalPaid: 500,
    lastPayment: "2026-04-08",
  },
  {
    id: "u-006",
    name: "Aisha Bello",
    email: "aisha.b@gmail.com",
    tier: "free",
    joinDate: "2026-04-01",
    status: "active",
    totalPaid: 0,
  },
  {
    id: "u-007",
    name: "Oluwaseun Bankole",
    email: "seun.b@protonmail.com",
    tier: "premium",
    plan: "monthly",
    joinDate: "2026-01-22",
    status: "active",
    totalPaid: 10000,
    lastPayment: "2026-04-01",
  },
  {
    id: "u-008",
    name: "Grace Eze",
    email: "grace.eze@gmail.com",
    tier: "free",
    joinDate: "2026-03-28",
    status: "active",
    totalPaid: 0,
  },
  {
    id: "u-009",
    name: "Tunde Afolabi",
    email: "tunde.af@yahoo.com",
    tier: "premium",
    plan: "annual",
    joinDate: "2025-12-01",
    status: "active",
    totalPaid: 12000,
    lastPayment: "2025-12-01",
  },
  {
    id: "u-010",
    name: "Ngozi Okwu",
    email: "ngozi.o@gmail.com",
    tier: "premium",
    plan: "monthly",
    joinDate: "2026-03-15",
    status: "expired",
    totalPaid: 2000,
    lastPayment: "2026-03-15",
  },
];

const emptyUser = {
  name: "",
  email: "",
  tier: "free" as "free" | "premium",
  plan: undefined as SubscriptionPlan | undefined,
  status: "active" as "active" | "expired" | "suspended",
};

const PAGE_SIZE = 20;

export default function AdminUsersPage() {
  const [users, setUsers] = useState<MockUser[]>([...initialUsers]);
  const [search, setSearch] = useState("");
  const [tierFilter, setTierFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [page, setPage] = useState(1);

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<MockUser | null>(null);
  const [form, setForm] = useState(emptyUser);

  const filtered = useMemo(() => {
    return users.filter((u) => {
      const matchesSearch =
        !search ||
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase());
      const matchesTier =
        tierFilter === "all" ||
        (tierFilter === "free" && u.tier === "free") ||
        (tierFilter === "paid" && u.tier === "premium") ||
        (tierFilter === "monthly" && u.plan === "monthly") ||
        (tierFilter === "quarterly" && u.plan === "quarterly") ||
        (tierFilter === "annual" && u.plan === "annual") ||
        (tierFilter === "one_time" && u.plan === "one_time");
      const matchesStatus =
        statusFilter === "all" || u.status === statusFilter;
      return matchesSearch && matchesTier && matchesStatus;
    });
  }, [users, search, tierFilter, statusFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const summary = useMemo(() => ({
    total: users.length,
    free: users.filter((u) => u.tier === "free").length,
    paid: users.filter((u) => u.tier === "premium").length,
    active: users.filter((u) => u.status === "active").length,
    suspended: users.filter((u) => u.status === "suspended").length,
    totalRevenue: users.reduce((sum, u) => sum + u.totalPaid, 0),
  }), [users]);

  const openCreate = () => {
    setEditingUser(null);
    setForm({ ...emptyUser });
    setShowModal(true);
  };

  const openEdit = (user: MockUser) => {
    setEditingUser(user);
    setForm({
      name: user.name,
      email: user.email,
      tier: user.tier,
      plan: user.plan,
      status: user.status,
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.email) return;

    if (editingUser) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editingUser.id
            ? { ...u, name: form.name, email: form.email, tier: form.tier, plan: form.plan, status: form.status }
            : u
        )
      );
    } else {
      const newUser: MockUser = {
        id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        name: form.name,
        email: form.email,
        tier: form.tier,
        plan: form.plan,
        joinDate: new Date().toISOString().slice(0, 10),
        status: form.status,
        totalPaid: 0,
      };
      setUsers((prev) => [...prev, newUser]);
    }
    setShowModal(false);
  };

  const suspendUser = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "suspended" ? "active" : "suspended" as const }
          : u
      )
    );
  };

  const upgradeUser = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id && u.tier === "free"
          ? { ...u, tier: "premium" as const, plan: "monthly" as SubscriptionPlan, status: "active" as const }
          : u
      )
    );
  };

  const exportCSV = () => {
    const headers = ["Name", "Email", "Tier", "Plan", "Status", "Join Date", "Total Paid"];
    const rows = filtered.map((u) => [
      u.name,
      u.email,
      u.tier,
      u.plan ? PLAN_LABELS[u.plan] : "N/A",
      u.status,
      u.joinDate,
      u.totalPaid.toString(),
    ]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `users-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 sm:p-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-foreground">Users</h1>
          <p className="text-sm text-text-secondary">
            User management and analytics
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={exportCSV}
            className="flex items-center gap-1.5 px-4 py-2 rounded-[14px] border border-border text-sm font-medium text-foreground hover:bg-subtle transition-colors min-h-[44px]"
          >
            <Download size={14} />
            Export CSV
          </button>
          <button
            onClick={openCreate}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand text-white text-sm font-medium hover:opacity-90 transition-all min-h-[44px]"
          >
            <Plus size={14} />
            Add User
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {[
          { label: "Total", value: summary.total, color: "text-brand" },
          { label: "Free", value: summary.free, color: "text-blue-700 dark:text-blue-400" },
          { label: "Paid", value: summary.paid, color: "text-green-700 dark:text-green-400" },
          { label: "Active", value: summary.active, color: "text-green-700 dark:text-green-400" },
          { label: "Suspended", value: summary.suspended, color: "text-red-600 dark:text-red-400" },
          { label: "Revenue", value: formatNGN(summary.totalRevenue), color: "text-purple-700 dark:text-purple-400", small: true },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-card rounded-[14px] p-3 shadow-[var(--card-shadow)] border border-border"
          >
            <p className="text-[10px] text-text-secondary uppercase tracking-wider mb-0.5">
              {s.label}
            </p>
            <p className={`${(s as { small?: boolean }).small ? "text-base" : "text-xl"} font-bold ${s.color}`}>
              {s.value}
            </p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search by name or email..."
            className="w-full pl-9 pr-3 py-2 rounded-[14px] border border-border bg-background text-sm text-foreground placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-brand/20 min-h-[44px]"
          />
        </div>
        <select
          value={tierFilter}
          onChange={(e) => { setTierFilter(e.target.value); setPage(1); }}
          className="px-3 py-2 rounded-[14px] border border-border bg-background text-sm text-foreground min-h-[44px]"
        >
          <option value="all">All Tiers</option>
          <option value="free">Free</option>
          <option value="paid">All Paid</option>
          <option value="monthly">Monthly</option>
          <option value="quarterly">Quarterly</option>
          <option value="annual">Annual</option>
          <option value="one_time">24h Access</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
          className="px-3 py-2 rounded-[14px] border border-border bg-background text-sm text-foreground min-h-[44px]"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="expired">Expired</option>
          <option value="suspended">Suspended</option>
        </select>
      </div>

      {/* Users table */}
      <div className="bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border overflow-hidden">
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-subtle">
                <th className="text-left px-4 py-3 font-medium text-text-secondary">
                  User
                </th>
                <th className="text-left px-4 py-3 font-medium text-text-secondary">
                  Tier
                </th>
                <th className="text-left px-4 py-3 font-medium text-text-secondary">
                  Plan
                </th>
                <th className="text-left px-4 py-3 font-medium text-text-secondary">
                  Joined
                </th>
                <th className="text-right px-4 py-3 font-medium text-text-secondary">
                  Total Paid
                </th>
                <th className="text-center px-4 py-3 font-medium text-text-secondary">
                  Status
                </th>
                <th className="text-center px-4 py-3 font-medium text-text-secondary">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {paginated.map((user) => (
                <tr
                  key={user.id}
                  className="hover:bg-subtle/50 transition-colors"
                >
                  <td className="px-4 py-3">
                    <p className="font-medium text-foreground">{user.name}</p>
                    <p className="text-xs text-text-secondary">{user.email}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${
                        user.tier === "premium"
                          ? "bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-400"
                          : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400"
                      }`}
                    >
                      {user.tier === "premium" ? "Pro" : "Free"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-text-secondary text-xs">
                    {user.plan ? PLAN_LABELS[user.plan] : "N/A"}
                  </td>
                  <td className="px-4 py-3 text-text-secondary text-xs">
                    {new Date(user.joinDate).toLocaleDateString("en-NG", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-4 py-3 text-right font-medium text-foreground">
                    {user.totalPaid > 0 ? formatNGN(user.totalPaid) : "-"}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${
                        user.status === "active"
                          ? "bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-400"
                          : user.status === "suspended"
                          ? "bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-400"
                          : "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400"
                      }`}
                    >
                      {user.status === "active"
                        ? "Active"
                        : user.status === "suspended"
                        ? "Suspended"
                        : "Expired"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => openEdit(user)}
                        className="p-1.5 rounded-lg hover:bg-subtle transition-colors text-text-secondary hover:text-foreground"
                        title="Edit"
                      >
                        <Pencil size={13} />
                      </button>
                      {user.tier === "free" && (
                        <button
                          onClick={() => upgradeUser(user.id)}
                          className="p-1.5 rounded-lg hover:bg-green-50 dark:hover:bg-green-950/20 transition-colors text-text-secondary hover:text-green-600"
                          title="Upgrade to Pro"
                        >
                          <ArrowUpCircle size={13} />
                        </button>
                      )}
                      <button
                        onClick={() => suspendUser(user.id)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          user.status === "suspended"
                            ? "text-green-600 hover:bg-green-50 dark:hover:bg-green-950/20"
                            : "text-text-secondary hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20"
                        }`}
                        title={user.status === "suspended" ? "Reactivate" : "Suspend"}
                      >
                        {user.status === "suspended" ? (
                          <ShieldCheck size={13} />
                        ) : (
                          <ShieldAlert size={13} />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="sm:hidden divide-y divide-border">
          {paginated.map((user) => (
            <div key={user.id} className="px-4 py-3">
              <div className="flex items-start justify-between mb-1">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {user.name}
                  </p>
                  <p className="text-xs text-text-secondary">{user.email}</p>
                </div>
                <span
                  className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${
                    user.status === "active"
                      ? "bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-400"
                      : user.status === "suspended"
                      ? "bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-400"
                      : "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400"
                  }`}
                >
                  {user.status}
                </span>
              </div>
              <div className="flex items-center gap-3 mt-1.5">
                <span
                  className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                    user.tier === "premium"
                      ? "bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-400"
                      : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400"
                  }`}
                >
                  {user.tier === "premium" ? "Pro" : "Free"}
                </span>
                {user.plan && (
                  <span className="text-xs text-text-secondary">
                    {PLAN_LABELS[user.plan]}
                  </span>
                )}
                <div className="ml-auto flex items-center gap-1">
                  <button
                    onClick={() => openEdit(user)}
                    className="p-1.5 rounded-lg hover:bg-subtle text-text-secondary text-xs"
                  >
                    <Pencil size={12} />
                  </button>
                  <button
                    onClick={() => suspendUser(user.id)}
                    className="p-1.5 rounded-lg text-text-secondary text-xs"
                  >
                    <ShieldAlert size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-subtle/50">
            <p className="text-xs text-text-secondary">
              Showing {(page - 1) * PAGE_SIZE + 1}-{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
            </p>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="p-1.5 rounded-lg hover:bg-card transition-colors text-text-secondary disabled:opacity-30"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="text-xs text-foreground font-medium px-2">
                {page} / {totalPages}
              </span>
              <button
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
                className="p-1.5 rounded-lg hover:bg-card transition-colors text-text-secondary disabled:opacity-30"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      <Modal
        open={showModal}
        onClose={() => setShowModal(false)}
        title={editingUser ? "Edit User" : "Add User"}
      >
        <FormField label="Full Name" required>
          <input
            className={inputClass}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Adewale Johnson"
          />
        </FormField>

        <FormField label="Email" required>
          <input
            className={inputClass}
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="user@example.com"
          />
        </FormField>

        <div className="grid grid-cols-2 gap-4">
          <FormField label="Tier">
            <select
              className={selectClass}
              value={form.tier}
              onChange={(e) =>
                setForm({ ...form, tier: e.target.value as "free" | "premium" })
              }
            >
              <option value="free">Free</option>
              <option value="premium">Pro</option>
            </select>
          </FormField>

          {form.tier === "premium" && (
            <FormField label="Plan">
              <select
                className={selectClass}
                value={form.plan || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    plan: (e.target.value || undefined) as SubscriptionPlan | undefined,
                  })
                }
              >
                <option value="">Select plan</option>
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="annual">Annual</option>
                <option value="one_time">24h Access</option>
              </select>
            </FormField>
          )}
        </div>

        <FormField label="Status">
          <select
            className={selectClass}
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value as "active" | "expired" | "suspended" })
            }
          >
            <option value="active">Active</option>
            <option value="expired">Expired</option>
            <option value="suspended">Suspended</option>
          </select>
        </FormField>

        <div className="flex justify-end gap-2 pt-3 border-t border-border mt-2">
          <button
            onClick={() => setShowModal(false)}
            className="px-4 py-2 rounded-full border border-border text-sm font-medium text-foreground hover:bg-subtle transition-colors min-h-[40px]"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!form.name || !form.email}
            className="px-5 py-2 rounded-full bg-brand text-white text-sm font-medium hover:opacity-90 transition-all disabled:opacity-50 min-h-[40px]"
          >
            {editingUser ? "Save Changes" : "Add User"}
          </button>
        </div>
      </Modal>
    </div>
  );
}

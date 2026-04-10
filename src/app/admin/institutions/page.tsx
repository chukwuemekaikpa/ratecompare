"use client";

import { useState, useMemo } from "react";
import { allInstitutions as initialInstitutions, allProducts } from "@/lib/data";
import { Modal, FormField, inputClass, selectClass } from "@/components/admin/modal";
import type { Institution, InstitutionType, Regulator, LicenseStatus } from "@/types";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  ChevronLeft,
  ChevronRight,
  Download,
} from "lucide-react";

function generateId() {
  return `inst-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function generateSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const emptyInstitution = {
  name: "",
  type: "Bank" as InstitutionType,
  regulator: "CBN" as Regulator,
  licenseNumber: "",
  licenseStatus: "Active" as LicenseStatus,
  logoUrl: "",
  websiteUrl: "",
};

const PAGE_SIZE = 25;

export default function AdminInstitutionsPage() {
  const [instList, setInstList] = useState<Institution[]>([...initialInstitutions]);
  const [showModal, setShowModal] = useState(false);
  const [editingInst, setEditingInst] = useState<Institution | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [form, setForm] = useState(emptyInstitution);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return instList.filter((inst) => {
      const matchesSearch =
        !search || inst.name.toLowerCase().includes(search.toLowerCase());
      const matchesType =
        typeFilter === "all" || inst.type === typeFilter;
      return matchesSearch && matchesType;
    });
  }, [instList, search, typeFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const openCreate = () => {
    setEditingInst(null);
    setForm({ ...emptyInstitution });
    setShowModal(true);
  };

  const openEdit = (inst: Institution) => {
    setEditingInst(inst);
    setForm({
      name: inst.name,
      type: inst.type,
      regulator: inst.regulator,
      licenseNumber: inst.licenseNumber,
      licenseStatus: inst.licenseStatus,
      logoUrl: inst.logoUrl || "",
      websiteUrl: inst.websiteUrl || "",
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.licenseNumber) return;

    if (editingInst) {
      setInstList((prev) =>
        prev.map((i) =>
          i.id === editingInst.id
            ? { ...i, ...form, slug: generateSlug(form.name) }
            : i
        )
      );
    } else {
      const newInst: Institution = {
        ...form,
        id: generateId(),
        slug: generateSlug(form.name),
      };
      setInstList((prev) => [...prev, newInst]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    setInstList((prev) => prev.filter((i) => i.id !== id));
    setDeleteConfirm(null);
  };

  const toggleStatus = (id: string) => {
    setInstList((prev) =>
      prev.map((i) =>
        i.id === id
          ? {
              ...i,
              licenseStatus:
                i.licenseStatus === "Active" ? "Suspended" : "Active",
            }
          : i
      )
    );
  };

  const exportCSV = () => {
    const headers = ["Name", "Type", "Regulator", "License Number", "Status", "Website"];
    const rows = filtered.map((i) => [
      i.name,
      i.type,
      i.regulator,
      i.licenseNumber,
      i.licenseStatus,
      i.websiteUrl || "",
    ]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `institutions-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 sm:p-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-foreground">Institutions</h1>
          <p className="text-sm text-text-secondary">
            {instList.length} registered institutions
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
            Add Institution
          </button>
        </div>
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
            placeholder="Search institutions..."
            className="w-full pl-9 pr-3 py-2 rounded-[14px] border border-border bg-background text-sm text-foreground placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-brand/20 min-h-[44px]"
          />
        </div>
        <select
          value={typeFilter}
          onChange={(e) => { setTypeFilter(e.target.value); setPage(1); }}
          className="px-3 py-2 rounded-[14px] border border-border bg-background text-sm text-foreground min-h-[44px]"
        >
          <option value="all">All Types</option>
          <option value="Bank">Banks</option>
          <option value="MFB">Microfinance Banks</option>
          <option value="Fintech">Fintechs</option>
          <option value="Investment_House">Investment Houses</option>
        </select>
      </div>

      <div className="bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-subtle">
                <th className="text-left px-4 py-3 font-medium text-text-secondary">
                  Institution
                </th>
                <th className="text-left px-4 py-3 font-medium text-text-secondary">
                  Type
                </th>
                <th className="text-left px-4 py-3 font-medium text-text-secondary">
                  Regulator
                </th>
                <th className="text-left px-4 py-3 font-medium text-text-secondary">
                  License
                </th>
                <th className="text-center px-4 py-3 font-medium text-text-secondary">
                  Products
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
              {paginated.map((inst) => {
                const productCount = allProducts.filter(
                  (p) => p.institutionId === inst.id && p.productActive
                ).length;
                return (
                  <tr
                    key={inst.id}
                    className="hover:bg-subtle/50 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <p className="font-medium text-foreground">{inst.name}</p>
                      {inst.websiteUrl && (
                        <p className="text-[11px] text-text-secondary truncate max-w-[200px]">
                          {inst.websiteUrl}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-medium bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400">
                        {inst.type.replace("_", " ")}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-medium bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400">
                        {inst.regulator}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-text-secondary">
                      {inst.licenseNumber}
                    </td>
                    <td className="px-4 py-3 text-center font-medium text-foreground">
                      {productCount}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button onClick={() => toggleStatus(inst.id)}>
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium cursor-pointer ${
                            inst.licenseStatus === "Active"
                              ? "bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-400"
                              : inst.licenseStatus === "Suspended"
                              ? "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400"
                              : inst.licenseStatus === "Revoked"
                              ? "bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-400"
                              : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400"
                          }`}
                        >
                          {inst.licenseStatus.replace("_", " ")}
                        </span>
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => openEdit(inst)}
                          className="p-1.5 rounded-lg hover:bg-subtle transition-colors text-text-secondary hover:text-foreground"
                          title="Edit"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(inst.id)}
                          className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors text-text-secondary hover:text-red-600"
                          title="Delete"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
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
        title={editingInst ? "Edit Institution" : "Add Institution"}
      >
        <FormField label="Institution Name" required>
          <input
            className={inputClass}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Access Bank"
          />
        </FormField>

        <div className="grid grid-cols-2 gap-4">
          <FormField label="Type" required>
            <select
              className={selectClass}
              value={form.type}
              onChange={(e) =>
                setForm({ ...form, type: e.target.value as InstitutionType })
              }
            >
              <option value="Bank">Bank</option>
              <option value="MFB">Microfinance Bank</option>
              <option value="Fintech">Fintech</option>
              <option value="Investment_House">Investment House</option>
            </select>
          </FormField>

          <FormField label="Regulator" required>
            <select
              className={selectClass}
              value={form.regulator}
              onChange={(e) =>
                setForm({ ...form, regulator: e.target.value as Regulator })
              }
            >
              <option value="CBN">CBN</option>
              <option value="SEC">SEC</option>
              <option value="NDIC">NDIC</option>
              <option value="FCCPC">FCCPC</option>
            </select>
          </FormField>
        </div>

        <FormField label="License Number" required>
          <input
            className={inputClass}
            value={form.licenseNumber}
            onChange={(e) =>
              setForm({ ...form, licenseNumber: e.target.value })
            }
            placeholder="e.g. CBN/BK/001"
          />
        </FormField>

        <FormField label="License Status">
          <select
            className={selectClass}
            value={form.licenseStatus}
            onChange={(e) =>
              setForm({
                ...form,
                licenseStatus: e.target.value as LicenseStatus,
              })
            }
          >
            <option value="Active">Active</option>
            <option value="Suspended">Suspended</option>
            <option value="Revoked">Revoked</option>
            <option value="Under_Review">Under Review</option>
          </select>
        </FormField>

        <FormField label="Website URL">
          <input
            className={inputClass}
            value={form.websiteUrl}
            onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })}
            placeholder="https://..."
          />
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
            disabled={!form.name || !form.licenseNumber}
            className="px-5 py-2 rounded-full bg-brand text-white text-sm font-medium hover:opacity-90 transition-all disabled:opacity-50 min-h-[40px]"
          >
            {editingInst ? "Save Changes" : "Create Institution"}
          </button>
        </div>
      </Modal>

      {/* Delete confirmation */}
      <Modal
        open={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Institution"
      >
        <p className="text-sm text-text-secondary mb-4">
          Are you sure you want to delete this institution? All associated
          products will be affected.
        </p>
        <div className="flex justify-end gap-2">
          <button
            onClick={() => setDeleteConfirm(null)}
            className="px-4 py-2 rounded-full border border-border text-sm font-medium text-foreground hover:bg-subtle transition-colors min-h-[40px]"
          >
            Cancel
          </button>
          <button
            onClick={() => deleteConfirm && handleDelete(deleteConfirm)}
            className="px-5 py-2 rounded-full bg-red-600 text-white text-sm font-medium hover:opacity-90 transition-all min-h-[40px]"
          >
            Delete
          </button>
        </div>
      </Modal>
    </div>
  );
}

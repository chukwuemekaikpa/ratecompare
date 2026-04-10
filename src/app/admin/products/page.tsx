"use client";

import { useState, useMemo } from "react";
import { allProducts as initialProducts, allInstitutions as institutions, getInstitutionById } from "@/lib/data";
import { ReliabilityBadge } from "@/components/trust/reliability-badge";
import { Modal, FormField, inputClass, selectClass } from "@/components/admin/modal";
import { formatNGN, formatRate, timeAgo } from "@/lib/utils";
import { CATEGORY_LABELS } from "@/types";
import type { Product, ProductCategory, ReliabilityScore, RateType } from "@/types";
import {
  Plus,
  Upload,
  Search,
  Pencil,
  Trash2,
  Star,
  Download,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

function generateId() {
  return `prod-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function generateSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const emptyProduct: Omit<Product, "id" | "slug"> = {
  institutionId: "",
  name: "",
  category: "Loan",
  subcategory: "",
  interestRate: 0,
  rateType: "Fixed",
  tenorMin: 30,
  tenorMax: 365,
  minimumAmount: 0,
  maximumAmount: undefined,
  fees: {},
  collateralRequired: false,
  ndicInsured: false,
  reliabilityScore: "B",
  sourceUrl: "",
  lastVerified: new Date().toISOString(),
  verifiedBy: "admin",
  isSponsored: false,
  affiliateLink: undefined,
  productActive: true,
  displayOrder: 0,
};

const PAGE_SIZE = 25;

export default function AdminProductsPage() {
  const [productList, setProductList] = useState<Product[]>([...initialProducts]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [page, setPage] = useState(1);

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // Form state
  const [form, setForm] = useState(emptyProduct);

  const filtered = useMemo(() => {
    return productList.filter((p) => {
      const matchesSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        getInstitutionById(p.institutionId)
          ?.name.toLowerCase()
          .includes(search.toLowerCase());
      const matchesCategory =
        categoryFilter === "all" || p.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [productList, search, categoryFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const openCreate = () => {
    setEditingProduct(null);
    setForm({ ...emptyProduct });
    setShowModal(true);
  };

  const openEdit = (product: Product) => {
    setEditingProduct(product);
    setForm({
      institutionId: product.institutionId,
      name: product.name,
      category: product.category,
      subcategory: product.subcategory,
      interestRate: product.interestRate,
      rateType: product.rateType,
      tenorMin: product.tenorMin,
      tenorMax: product.tenorMax,
      minimumAmount: product.minimumAmount,
      maximumAmount: product.maximumAmount,
      fees: product.fees,
      collateralRequired: product.collateralRequired,
      ndicInsured: product.ndicInsured,
      reliabilityScore: product.reliabilityScore,
      sourceUrl: product.sourceUrl,
      lastVerified: product.lastVerified,
      verifiedBy: product.verifiedBy,
      isSponsored: product.isSponsored,
      affiliateLink: product.affiliateLink,
      productActive: product.productActive,
      displayOrder: product.displayOrder ?? 0,
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.institutionId) return;

    if (editingProduct) {
      setProductList((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id
            ? { ...p, ...form, slug: generateSlug(form.name) }
            : p
        )
      );
    } else {
      const newProduct: Product = {
        ...form,
        id: generateId(),
        slug: generateSlug(form.name),
      } as Product;
      setProductList((prev) => [...prev, newProduct]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    setProductList((prev) => prev.filter((p) => p.id !== id));
    setDeleteConfirm(null);
  };

  const toggleActive = (id: string) => {
    setProductList((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, productActive: !p.productActive } : p
      )
    );
  };

  const toggleSponsored = (id: string) => {
    setProductList((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, isSponsored: !p.isSponsored } : p
      )
    );
  };

  const exportCSV = () => {
    const headers = ["Product", "Institution", "Category", "Rate (%)", "Min Amount", "Score", "Status"];
    const rows = filtered.map((p) => [
      p.name,
      getInstitutionById(p.institutionId)?.name || "",
      CATEGORY_LABELS[p.category],
      p.interestRate.toString(),
      p.minimumAmount.toString(),
      p.reliabilityScore,
      p.productActive ? "Active" : "Inactive",
    ]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `products-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 sm:p-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-foreground">Products</h1>
          <p className="text-sm text-text-secondary">
            {productList.length} total products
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
            Add Product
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
            placeholder="Search products or institutions..."
            className="w-full pl-9 pr-3 py-2 rounded-[14px] border border-border bg-background text-sm text-foreground placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-brand/20 min-h-[44px]"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => { setCategoryFilter(e.target.value); setPage(1); }}
          className="px-3 py-2 rounded-[14px] border border-border bg-background text-sm text-foreground min-h-[44px]"
        >
          <option value="all">All Categories</option>
          {(Object.entries(CATEGORY_LABELS) as [ProductCategory, string][]).map(
            ([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            )
          )}
        </select>
      </div>

      {/* Products table */}
      <div className="bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border overflow-hidden">
        {/* Desktop table */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-subtle">
                <th className="text-left px-4 py-3 font-medium text-text-secondary">
                  Product
                </th>
                <th className="text-left px-4 py-3 font-medium text-text-secondary">
                  Category
                </th>
                <th className="text-right px-4 py-3 font-medium text-text-secondary">
                  Rate
                </th>
                <th className="text-right px-4 py-3 font-medium text-text-secondary">
                  Min Amount
                </th>
                <th className="text-center px-4 py-3 font-medium text-text-secondary">
                  Score
                </th>
                <th className="text-right px-4 py-3 font-medium text-text-secondary">
                  Verified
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
              {paginated.map((product) => {
                const institution = getInstitutionById(product.institutionId);
                return (
                  <tr
                    key={product.id}
                    className="hover:bg-subtle/50 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        {product.isSponsored && (
                          <Star size={12} className="text-amber-500 fill-amber-500 flex-shrink-0" />
                        )}
                        <div>
                          <p className="font-medium text-foreground">
                            {product.name}
                          </p>
                          <p className="text-xs text-text-secondary">
                            {institution?.name}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-medium bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400">
                        {CATEGORY_LABELS[product.category]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-brand">
                      {formatRate(product.interestRate)}
                    </td>
                    <td className="px-4 py-3 text-right text-foreground">
                      {formatNGN(product.minimumAmount)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-center">
                        <ReliabilityBadge
                          score={product.reliabilityScore}
                          size="sm"
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right text-xs text-text-secondary">
                      {timeAgo(product.lastVerified)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => toggleActive(product.id)}
                        title={product.productActive ? "Deactivate" : "Activate"}
                      >
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium cursor-pointer ${
                            product.productActive
                              ? "bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-400"
                              : "bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-400"
                          }`}
                        >
                          {product.productActive ? "Active" : "Inactive"}
                        </span>
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => openEdit(product)}
                          className="p-1.5 rounded-lg hover:bg-subtle transition-colors text-text-secondary hover:text-foreground"
                          title="Edit"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => toggleSponsored(product.id)}
                          className={`p-1.5 rounded-lg hover:bg-subtle transition-colors ${
                            product.isSponsored ? "text-amber-500" : "text-text-secondary hover:text-foreground"
                          }`}
                          title={product.isSponsored ? "Remove sponsorship" : "Sponsor"}
                        >
                          <Star size={13} fill={product.isSponsored ? "currentColor" : "none"} />
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(product.id)}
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

        {/* Mobile cards */}
        <div className="sm:hidden divide-y divide-border">
          {paginated.map((product) => {
            const institution = getInstitutionById(product.institutionId);
            return (
              <div key={product.id} className="px-4 py-3">
                <div className="flex items-start justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    {product.isSponsored && (
                      <Star size={11} className="text-amber-500 fill-amber-500" />
                    )}
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {product.name}
                      </p>
                      <p className="text-xs text-text-secondary">
                        {institution?.name}
                      </p>
                    </div>
                  </div>
                  <ReliabilityBadge
                    score={product.reliabilityScore}
                    size="sm"
                  />
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-sm font-bold text-brand">
                    {formatRate(product.interestRate)}
                  </span>
                  <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-medium bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400">
                    {CATEGORY_LABELS[product.category]}
                  </span>
                  <span className="text-xs text-text-secondary ml-auto">
                    {timeAgo(product.lastVerified)}
                  </span>
                </div>
                <div className="flex items-center gap-1 mt-2 pt-2 border-t border-border">
                  <button
                    onClick={() => openEdit(product)}
                    className="p-2 rounded-lg hover:bg-subtle text-text-secondary text-xs flex items-center gap-1"
                  >
                    <Pencil size={12} /> Edit
                  </button>
                  <button
                    onClick={() => toggleActive(product.id)}
                    className={`p-2 rounded-lg hover:bg-subtle text-xs flex items-center gap-1 ${
                      product.productActive ? "text-green-700 dark:text-green-400" : "text-red-700 dark:text-red-400"
                    }`}
                  >
                    {product.productActive ? "Active" : "Inactive"}
                  </button>
                  <button
                    onClick={() => setDeleteConfirm(product.id)}
                    className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/20 text-text-secondary hover:text-red-600 text-xs flex items-center gap-1 ml-auto"
                  >
                    <Trash2 size={12} /> Delete
                  </button>
                </div>
              </div>
            );
          })}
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
        title={editingProduct ? "Edit Product" : "Add Product"}
        maxWidth="max-w-xl"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
          <FormField label="Product Name" required>
            <input
              className={inputClass}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Quick Credit Loan"
            />
          </FormField>

          <FormField label="Institution" required>
            <select
              className={selectClass}
              value={form.institutionId}
              onChange={(e) => setForm({ ...form, institutionId: e.target.value })}
            >
              <option value="">Select institution</option>
              {institutions.map((inst) => (
                <option key={inst.id} value={inst.id}>
                  {inst.name}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Category" required>
            <select
              className={selectClass}
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value as ProductCategory })
              }
            >
              {(
                Object.entries(CATEGORY_LABELS) as [ProductCategory, string][]
              ).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Subcategory">
            <input
              className={inputClass}
              value={form.subcategory}
              onChange={(e) => setForm({ ...form, subcategory: e.target.value })}
              placeholder="e.g. Personal, SME"
            />
          </FormField>

          <FormField label="Interest Rate (%)" required>
            <input
              className={inputClass}
              type="number"
              step="0.01"
              value={form.interestRate}
              onChange={(e) =>
                setForm({ ...form, interestRate: parseFloat(e.target.value) || 0 })
              }
            />
          </FormField>

          <FormField label="Rate Type">
            <select
              className={selectClass}
              value={form.rateType}
              onChange={(e) =>
                setForm({ ...form, rateType: e.target.value as RateType })
              }
            >
              <option value="Fixed">Fixed</option>
              <option value="Variable">Variable</option>
              <option value="Tiered">Tiered</option>
            </select>
          </FormField>

          <FormField label="Tenor Min (days)">
            <input
              className={inputClass}
              type="number"
              value={form.tenorMin}
              onChange={(e) =>
                setForm({ ...form, tenorMin: parseInt(e.target.value) || 0 })
              }
            />
          </FormField>

          <FormField label="Tenor Max (days)">
            <input
              className={inputClass}
              type="number"
              value={form.tenorMax}
              onChange={(e) =>
                setForm({ ...form, tenorMax: parseInt(e.target.value) || 0 })
              }
            />
          </FormField>

          <FormField label="Minimum Amount (NGN)">
            <input
              className={inputClass}
              type="number"
              value={form.minimumAmount}
              onChange={(e) =>
                setForm({
                  ...form,
                  minimumAmount: parseFloat(e.target.value) || 0,
                })
              }
            />
          </FormField>

          <FormField label="Maximum Amount (NGN)">
            <input
              className={inputClass}
              type="number"
              value={form.maximumAmount ?? ""}
              onChange={(e) =>
                setForm({
                  ...form,
                  maximumAmount: e.target.value
                    ? parseFloat(e.target.value)
                    : undefined,
                })
              }
            />
          </FormField>

          <FormField label="Reliability Score">
            <select
              className={selectClass}
              value={form.reliabilityScore}
              onChange={(e) =>
                setForm({
                  ...form,
                  reliabilityScore: e.target.value as ReliabilityScore,
                })
              }
            >
              <option value="A">A - Trusted</option>
              <option value="B">B - Verified</option>
              <option value="C">C - Caution</option>
              <option value="D">D - Warning</option>
            </select>
          </FormField>

          <FormField label="Display Order">
            <input
              className={inputClass}
              type="number"
              value={form.displayOrder ?? 0}
              onChange={(e) =>
                setForm({ ...form, displayOrder: parseInt(e.target.value) || 0 })
              }
            />
          </FormField>

          <div className="col-span-1 sm:col-span-2">
            <FormField label="Source URL">
              <input
                className={inputClass}
                value={form.sourceUrl}
                onChange={(e) => setForm({ ...form, sourceUrl: e.target.value })}
                placeholder="https://..."
              />
            </FormField>
          </div>

          <div className="col-span-1 sm:col-span-2">
            <FormField label="Affiliate Link">
              <input
                className={inputClass}
                value={form.affiliateLink ?? ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    affiliateLink: e.target.value || undefined,
                  })
                }
                placeholder="https://..."
              />
            </FormField>
          </div>

          <div className="col-span-1 sm:col-span-2 flex flex-wrap gap-4 mt-1 mb-3">
            <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={form.isSponsored}
                onChange={(e) =>
                  setForm({ ...form, isSponsored: e.target.checked })
                }
                className="rounded"
              />
              Sponsored
            </label>
            <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={form.collateralRequired ?? false}
                onChange={(e) =>
                  setForm({ ...form, collateralRequired: e.target.checked })
                }
                className="rounded"
              />
              Collateral Required
            </label>
            <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={form.ndicInsured ?? false}
                onChange={(e) =>
                  setForm({ ...form, ndicInsured: e.target.checked })
                }
                className="rounded"
              />
              NDIC Insured
            </label>
            <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={form.productActive}
                onChange={(e) =>
                  setForm({ ...form, productActive: e.target.checked })
                }
                className="rounded"
              />
              Active
            </label>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-border mt-2">
          <button
            onClick={() => setShowModal(false)}
            className="px-4 py-2 rounded-full border border-border text-sm font-medium text-foreground hover:bg-subtle transition-colors min-h-[40px]"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!form.name || !form.institutionId}
            className="px-5 py-2 rounded-full bg-brand text-white text-sm font-medium hover:opacity-90 transition-all disabled:opacity-50 min-h-[40px]"
          >
            {editingProduct ? "Save Changes" : "Create Product"}
          </button>
        </div>
      </Modal>

      {/* Delete confirmation modal */}
      <Modal
        open={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Product"
      >
        <p className="text-sm text-text-secondary mb-4">
          Are you sure you want to delete this product? This action cannot be
          undone.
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

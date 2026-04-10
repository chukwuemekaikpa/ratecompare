"use client";

import { useState } from "react";
import { newsArticles as initialNews } from "@/lib/data";
import { Modal, FormField, inputClass, selectClass, textareaClass } from "@/components/admin/modal";
import { timeAgo } from "@/lib/utils";
import type { NewsArticle, NewsCategory } from "@/types";
import { Plus, Pencil, Trash2 } from "lucide-react";

const categoryColors: Record<string, string> = {
  Policy: "bg-purple-100 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400",
  Rates: "bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400",
  Regulation: "bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400",
  Market: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
};

function generateId() {
  return `news-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function generateSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const emptyArticle = {
  title: "",
  excerpt: "",
  content: "",
  source: "",
  categoryTag: "Market" as NewsCategory,
  readTimeMinutes: 3,
  imageUrl: "",
  externalUrl: "",
};

export default function AdminNewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([...initialNews]);
  const [showModal, setShowModal] = useState(false);
  const [editingArticle, setEditingArticle] = useState<NewsArticle | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [form, setForm] = useState(emptyArticle);

  const openCreate = () => {
    setEditingArticle(null);
    setForm({ ...emptyArticle });
    setShowModal(true);
  };

  const openEdit = (article: NewsArticle) => {
    setEditingArticle(article);
    setForm({
      title: article.title,
      excerpt: article.excerpt,
      content: article.content,
      source: article.source,
      categoryTag: article.categoryTag,
      readTimeMinutes: article.readTimeMinutes,
      imageUrl: article.imageUrl || "",
      externalUrl: article.externalUrl || "",
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.title || !form.source) return;

    // Auto-calculate read time from content
    const wordCount = form.content.trim().split(/\s+/).length;
    const calculatedReadTime = Math.max(1, Math.ceil(wordCount / 200));

    if (editingArticle) {
      setArticles((prev) =>
        prev.map((a) =>
          a.id === editingArticle.id
            ? {
                ...a,
                ...form,
                externalUrl: form.externalUrl || undefined,
                readTimeMinutes: form.content ? calculatedReadTime : form.readTimeMinutes,
                slug: generateSlug(form.title),
              }
            : a
        )
      );
    } else {
      const newArticle: NewsArticle = {
        id: generateId(),
        ...form,
        externalUrl: form.externalUrl || undefined,
        readTimeMinutes: form.content ? calculatedReadTime : form.readTimeMinutes,
        slug: generateSlug(form.title),
        publishedAt: new Date().toISOString(),
      };
      setArticles((prev) => [newArticle, ...prev]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
    setDeleteConfirm(null);
  };

  return (
    <div className="p-6 sm:p-8 max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-foreground">News</h1>
          <p className="text-sm text-text-secondary">
            {articles.length} published articles
          </p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand text-white text-sm font-medium hover:opacity-90 transition-all min-h-[44px]"
        >
          <Plus size={14} />
          New Article
        </button>
      </div>

      <div className="bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border divide-y divide-border">
        {articles.map((article) => (
          <div
            key={article.id}
            className="px-4 py-4 hover:bg-subtle/50 transition-colors"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-foreground mb-1 line-clamp-1">
                  {article.title}
                </h3>
                <p className="text-xs text-text-secondary line-clamp-1 mb-2">
                  {article.excerpt}
                </p>
                <div className="flex items-center gap-3 flex-wrap">
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                      categoryColors[article.categoryTag] || ""
                    }`}
                  >
                    {article.categoryTag}
                  </span>
                  <span className="text-xs text-text-secondary">
                    {article.source}
                  </span>
                  <span className="text-xs text-text-secondary">
                    {article.readTimeMinutes} min read
                  </span>
                  {article.content && article.content.length > 0 && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400 font-medium">
                      Full Article
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-xs text-text-secondary">
                  {timeAgo(article.publishedAt)}
                </span>
                <button
                  onClick={() => openEdit(article)}
                  className="p-1.5 rounded-lg hover:bg-subtle transition-colors text-text-secondary hover:text-foreground"
                  title="Edit"
                >
                  <Pencil size={13} />
                </button>
                <button
                  onClick={() => setDeleteConfirm(article.id)}
                  className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors text-text-secondary hover:text-red-600"
                  title="Delete"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create/Edit Modal */}
      <Modal
        open={showModal}
        onClose={() => setShowModal(false)}
        title={editingArticle ? "Edit Article" : "New Article"}
        maxWidth="max-w-2xl"
      >
        <FormField label="Headline" required>
          <input
            className={inputClass}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Article headline"
          />
        </FormField>

        <FormField label="Excerpt / Summary">
          <textarea
            className={textareaClass}
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            placeholder="A brief summary shown in listings"
            rows={2}
          />
        </FormField>

        <FormField label="Full Article Body">
          <textarea
            className={textareaClass}
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            placeholder="Write the full article content here. Use paragraphs to separate sections. Read time is auto-calculated from content length."
            rows={10}
            style={{ minHeight: 200 }}
          />
        </FormField>

        <div className="grid grid-cols-2 gap-4">
          <FormField label="Source" required>
            <input
              className={inputClass}
              value={form.source}
              onChange={(e) => setForm({ ...form, source: e.target.value })}
              placeholder="e.g. CBN Official, Nairametrics"
            />
          </FormField>

          <FormField label="Category">
            <select
              className={selectClass}
              value={form.categoryTag}
              onChange={(e) =>
                setForm({
                  ...form,
                  categoryTag: e.target.value as NewsCategory,
                })
              }
            >
              <option value="Policy">Policy</option>
              <option value="Rates">Rates</option>
              <option value="Regulation">Regulation</option>
              <option value="Market">Market</option>
            </select>
          </FormField>
        </div>

        <FormField label="Image URL (optional)">
          <input
            className={inputClass}
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            placeholder="https://..."
          />
        </FormField>

        <FormField label="External Article Link (optional)">
          <input
            className={inputClass}
            value={form.externalUrl}
            onChange={(e) => setForm({ ...form, externalUrl: e.target.value })}
            placeholder="https://... (link to original article if no full body)"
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
            disabled={!form.title || !form.source}
            className="px-5 py-2 rounded-full bg-brand text-white text-sm font-medium hover:opacity-90 transition-all disabled:opacity-50 min-h-[40px]"
          >
            {editingArticle ? "Save Changes" : "Publish Article"}
          </button>
        </div>
      </Modal>

      {/* Delete confirmation */}
      <Modal
        open={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Article"
      >
        <p className="text-sm text-text-secondary mb-4">
          Are you sure you want to delete this article? This action cannot be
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

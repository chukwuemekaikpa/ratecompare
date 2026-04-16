"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RefreshCw,
  Check,
  X,
  AlertTriangle,
  Clock,
  ArrowRight,
  Globe,
  ExternalLink,
  Shield,
  Zap,
  Eye,
} from "lucide-react";

interface RateChange {
  productId: string;
  productName: string;
  institutionId: string;
  institutionName: string;
  field: string;
  oldValue: string;
  newValue: string;
  source: string;
  confidence: "high" | "medium" | "low";
  approved: boolean | null;
}

interface ScrapeResultSummary {
  institutionId: string;
  institutionName: string;
  websiteUrl: string;
  status: "success" | "partial" | "failed" | "unreachable" | "not_scrapable";
  rateCount: number;
  error?: string;
  duration: number;
}

interface ScrapeJobResponse {
  totalInstitutions: number;
  scraped: number;
  successful: number;
  failed: number;
  unreachable: number;
  notScrapable: number;
  changes: RateChange[];
  results: ScrapeResultSummary[];
  startedAt: string;
  completedAt: string;
}

type RefreshStatus = "idle" | "fetching" | "preview" | "applying" | "done" | "error";
type ViewTab = "changes" | "results";

interface RefreshLog {
  id: string;
  triggeredBy: string;
  status: string;
  changesFound: number;
  changesApplied: number;
  createdAt: string;
  completedAt: string | null;
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function confidenceBadge(confidence: "high" | "medium" | "low") {
  const styles = {
    high: "bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-400",
    medium: "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400",
    low: "bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-400",
  };
  return (
    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${styles[confidence]}`}>
      {confidence}
    </span>
  );
}

function statusBadge(status: string) {
  const styles: Record<string, string> = {
    success: "bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-400",
    partial: "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400",
    failed: "bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-400",
    unreachable: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400",
    not_scrapable: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-500",
    completed: "bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-400",
  };
  return (
    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${styles[status] || styles.failed}`}>
      {status.replace("_", " ")}
    </span>
  );
}

export default function AdminRefreshPage() {
  const [status, setStatus] = useState<RefreshStatus>("idle");
  const [changes, setChanges] = useState<RateChange[]>([]);
  const [scrapeResults, setScrapeResults] = useState<ScrapeResultSummary[]>([]);
  const [jobStats, setJobStats] = useState<Partial<ScrapeJobResponse>>({});
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");
  const [viewTab, setViewTab] = useState<ViewTab>("changes");
  const [showSiteResults, setShowSiteResults] = useState(false);
  const [refreshLogs, setRefreshLogs] = useState<RefreshLog[]>([]);
  const [logsLoading, setLogsLoading] = useState(true);

  // Fetch real refresh logs from database
  const fetchRefreshLogs = useCallback(async () => {
    try {
      setLogsLoading(true);
      const res = await fetch("/api/admin/refresh-logs");
      if (res.ok) {
        const json = await res.json();
        setRefreshLogs(json.data || []);
      }
    } catch {
      // Silent fail, logs are non-critical
    } finally {
      setLogsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRefreshLogs();
  }, [fetchRefreshLogs]);

  const handleRefresh = useCallback(async () => {
    setStatus("fetching");
    setProgress(0);
    setErrorMsg("");
    setChanges([]);
    setScrapeResults([]);

    // Animate progress while waiting
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return prev;
        return prev + Math.random() * 8;
      });
    }, 500);

    try {
      const response = await fetch("/api/admin/scrape", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });

      clearInterval(progressInterval);

      if (!response.ok) {
        const err = await response.json().catch(() => ({ message: "Request failed" }));
        throw new Error(err.message || `HTTP ${response.status}`);
      }

      const data: ScrapeJobResponse = await response.json();

      setProgress(100);

      // Map changes with null approval
      const changesWithApproval = data.changes.map((c) => ({
        ...c,
        approved: null as boolean | null,
      }));

      // Map results for display
      const resultSummaries: ScrapeResultSummary[] = data.results.map((r) => ({
        institutionId: r.institutionId,
        institutionName: r.institutionName,
        websiteUrl: r.websiteUrl,
        status: r.status,
        rateCount: (r as unknown as { rates?: unknown[] }).rates?.length || 0,
        error: r.error,
        duration: r.duration,
      }));

      setChanges(changesWithApproval);
      setScrapeResults(resultSummaries);
      setJobStats({
        totalInstitutions: data.totalInstitutions,
        scraped: data.scraped,
        successful: data.successful,
        failed: data.failed,
        unreachable: data.unreachable,
        notScrapable: data.notScrapable,
        startedAt: data.startedAt,
        completedAt: data.completedAt,
      });

      // Small delay for progress animation
      setTimeout(() => setStatus("preview"), 300);
    } catch (err) {
      clearInterval(progressInterval);
      const message = err instanceof Error ? err.message : "Unknown error";
      setErrorMsg(message);
      setStatus("error");
    }
  }, []);

  const approveChange = (productId: string) => {
    setChanges((prev) =>
      prev.map((c) => (c.productId === productId ? { ...c, approved: true } : c))
    );
  };

  const rejectChange = (productId: string) => {
    setChanges((prev) =>
      prev.map((c) => (c.productId === productId ? { ...c, approved: false } : c))
    );
  };

  const approveAll = () => {
    setChanges((prev) => prev.map((c) => ({ ...c, approved: true })));
  };

  const applyApproved = async () => {
    const approved = changes.filter((c) => c.approved === true);
    if (approved.length === 0) return;

    setStatus("applying");

    try {
      const response = await fetch("/api/admin/apply-changes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          changes: approved.map(c => ({
            productId: c.productId,
            productName: c.productName,
            institutionId: c.institutionId,
            institutionName: c.institutionName,
            field: c.field,
            oldValue: c.oldValue,
            newValue: c.newValue,
            source: c.source,
            confidence: c.confidence,
          })),
          scrapeStats: {
            totalInstitutions: jobStats.totalInstitutions,
            scraped: jobStats.scraped,
            successful: jobStats.successful,
            failed: jobStats.failed,
            unreachable: jobStats.unreachable,
          },
        }),
      });

      if (!response.ok) {
        const err = await response.json().catch(() => ({ message: "Request failed" }));
        throw new Error(err.message || `HTTP ${response.status}`);
      }

      const result = await response.json();
      if (result.errors?.length > 0) {
        setErrorMsg(`Applied ${result.applied}/${result.total} changes. Errors: ${result.errors.join(", ")}`);
      }

      setStatus("done");
      // Refresh the logs to show the new entry
      fetchRefreshLogs();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setErrorMsg(`Failed to apply changes: ${message}`);
      setStatus("error");
    }
  };

  const reset = () => {
    setStatus("idle");
    setChanges([]);
    setScrapeResults([]);
    setJobStats({});
    setProgress(0);
    setErrorMsg("");
    setViewTab("changes");
    setShowSiteResults(false);
  };

  const approvedCount = changes.filter((c) => c.approved === true).length;
  const rejectedCount = changes.filter((c) => c.approved === false).length;
  const pendingCount = changes.filter((c) => c.approved === null).length;

  return (
    <div className="p-6 sm:p-8 max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-foreground">Data Refresh</h1>
          <p className="text-sm text-text-secondary">
            Scrape live rates from institution websites and regulatory sources
          </p>
        </div>
        {status === "idle" && (
          <button
            onClick={handleRefresh}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand text-white text-sm font-medium hover:opacity-90 transition-all min-h-[44px]"
          >
            <Globe size={14} />
            Scrape All Sites
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {/* Fetching state */}
        {status === "fetching" && (
          <motion.div
            key="fetching"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="bg-card rounded-[14px] p-8 shadow-[var(--card-shadow)] border border-border text-center"
          >
            <RefreshCw size={32} className="text-brand mx-auto mb-4 animate-spin" />
            <p className="text-sm font-medium text-foreground mb-2">
              Scraping institution websites...
            </p>
            <div className="w-full max-w-xs mx-auto bg-subtle rounded-full h-2 mb-3">
              <motion.div
                className="bg-brand h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <p className="text-xs text-text-secondary mb-1">
              Fetching rates from bank websites, fintech platforms, and regulators...
            </p>
            <p className="text-xs text-text-secondary">
              This may take up to 2 minutes depending on site response times.
            </p>
          </motion.div>
        )}

        {/* Preview state */}
        {status === "preview" && (
          <motion.div
            key="preview"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {/* Scrape summary stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
              <div className="bg-card rounded-[14px] p-3 border border-border text-center">
                <p className="text-lg font-bold text-foreground">{jobStats.scraped || 0}</p>
                <p className="text-[10px] text-text-secondary">Sites Scraped</p>
              </div>
              <div className="bg-card rounded-[14px] p-3 border border-border text-center">
                <p className="text-lg font-bold text-green-600">{jobStats.successful || 0}</p>
                <p className="text-[10px] text-text-secondary">Rates Found</p>
              </div>
              <div className="bg-card rounded-[14px] p-3 border border-border text-center">
                <p className="text-lg font-bold text-amber-600">{jobStats.unreachable || 0}</p>
                <p className="text-[10px] text-text-secondary">Unreachable</p>
              </div>
              <div className="bg-card rounded-[14px] p-3 border border-border text-center">
                <p className="text-lg font-bold text-brand">{changes.length}</p>
                <p className="text-[10px] text-text-secondary">Changes Found</p>
              </div>
            </div>

            {/* Tab selector */}
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setViewTab("changes")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  viewTab === "changes"
                    ? "bg-brand text-white"
                    : "bg-subtle text-text-secondary hover:text-foreground"
                }`}
              >
                <Zap size={12} />
                Rate Changes ({changes.length})
              </button>
              <button
                onClick={() => setViewTab("results")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  viewTab === "results"
                    ? "bg-brand text-white"
                    : "bg-subtle text-text-secondary hover:text-foreground"
                }`}
              >
                <Eye size={12} />
                All Scrape Results ({scrapeResults.length})
              </button>
              <button
                onClick={reset}
                className="ml-auto px-3 py-1.5 rounded-full border border-border text-xs font-medium text-text-secondary hover:text-foreground"
              >
                Cancel
              </button>
            </div>

            {/* CHANGES TAB */}
            {viewTab === "changes" && (
              <>
                {changes.length === 0 ? (
                  <div className="bg-card rounded-[14px] p-8 shadow-[var(--card-shadow)] border border-border text-center">
                    <Check size={32} className="text-green-500 mx-auto mb-3" />
                    <p className="text-sm font-medium text-foreground mb-1">All rates are up to date</p>
                    <p className="text-xs text-text-secondary mb-4">
                      No differences found between scraped data and current values.
                    </p>
                    <button
                      onClick={reset}
                      className="px-5 py-2.5 rounded-full bg-brand text-white text-sm font-medium hover:opacity-90"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <AlertTriangle size={16} className="text-amber-500" />
                        <p className="text-sm font-medium text-foreground">
                          {changes.length} rate changes detected. Review before publishing.
                        </p>
                      </div>
                      <button
                        onClick={approveAll}
                        className="px-3 py-1.5 rounded-full bg-green-600 text-white text-xs font-medium hover:opacity-90"
                      >
                        Approve All
                      </button>
                    </div>

                    {/* Status summary pills */}
                    <div className="flex gap-3 mb-4">
                      <span className="text-xs px-2.5 py-1 rounded-full bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400">
                        Approved: {approvedCount}
                      </span>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400">
                        Rejected: {rejectedCount}
                      </span>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400">
                        Pending: {pendingCount}
                      </span>
                    </div>

                    {/* Changes list */}
                    <div className="bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border divide-y divide-border mb-4">
                      {changes.map((change) => (
                        <div
                          key={change.productId}
                          className={`px-4 py-4 ${
                            change.approved === true
                              ? "bg-green-50/50 dark:bg-green-950/10"
                              : change.approved === false
                              ? "bg-red-50/50 dark:bg-red-950/10 opacity-60"
                              : ""
                          }`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <p className="text-sm font-medium text-foreground truncate">
                                  {change.productName}
                                </p>
                                {confidenceBadge(change.confidence)}
                              </div>
                              <p className="text-xs text-text-secondary mb-2 truncate">
                                {change.institutionName} | Source:{" "}
                                <a
                                  href={change.source}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-brand hover:underline inline-flex items-center gap-0.5"
                                >
                                  {new URL(change.source).hostname}
                                  <ExternalLink size={10} />
                                </a>
                              </p>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-medium text-foreground">
                                  {change.field}:
                                </span>
                                <span className="text-xs px-2 py-0.5 rounded bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400 line-through">
                                  {change.oldValue}
                                </span>
                                <ArrowRight size={12} className="text-text-secondary flex-shrink-0" />
                                <span className="text-xs px-2 py-0.5 rounded bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400 font-semibold">
                                  {change.newValue}
                                </span>
                              </div>
                            </div>
                            <div className="flex gap-1.5 flex-shrink-0">
                              {change.approved === null ? (
                                <>
                                  <button
                                    onClick={() => approveChange(change.productId)}
                                    className="p-2 rounded-lg bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-950/30 dark:text-green-400 transition-colors"
                                    title="Approve"
                                  >
                                    <Check size={14} />
                                  </button>
                                  <button
                                    onClick={() => rejectChange(change.productId)}
                                    className="p-2 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-950/30 dark:text-red-400 transition-colors"
                                    title="Reject"
                                  >
                                    <X size={14} />
                                  </button>
                                </>
                              ) : change.approved ? (
                                <span className="text-xs text-green-600 dark:text-green-400 font-medium flex items-center gap-1">
                                  <Check size={12} /> Approved
                                </span>
                              ) : (
                                <span className="text-xs text-red-500 font-medium flex items-center gap-1">
                                  <X size={12} /> Rejected
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Apply button */}
                    {pendingCount === 0 && approvedCount > 0 && (
                      <button
                        onClick={applyApproved}
                        className="w-full py-3 rounded-full bg-brand text-white text-sm font-medium hover:opacity-90 transition-all min-h-[44px]"
                      >
                        Apply {approvedCount} Approved Changes
                      </button>
                    )}
                  </>
                )}
              </>
            )}

            {/* RESULTS TAB - shows all scrape results per institution */}
            {viewTab === "results" && (
              <div className="bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border divide-y divide-border">
                {scrapeResults.length === 0 ? (
                  <div className="p-8 text-center">
                    <p className="text-sm text-text-secondary">No results to display</p>
                  </div>
                ) : (
                  scrapeResults.map((result) => (
                    <div
                      key={result.institutionId}
                      className="px-4 py-3 flex items-center justify-between gap-3"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-foreground truncate">
                            {result.institutionName}
                          </p>
                          {statusBadge(result.status)}
                        </div>
                        <div className="flex items-center gap-3 mt-0.5">
                          {result.websiteUrl && (
                            <a
                              href={result.websiteUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[10px] text-brand hover:underline flex items-center gap-0.5"
                            >
                              {new URL(result.websiteUrl).hostname}
                              <ExternalLink size={8} />
                            </a>
                          )}
                          <span className="text-[10px] text-text-secondary">
                            {result.duration}ms
                          </span>
                          {result.rateCount > 0 && (
                            <span className="text-[10px] text-green-600 dark:text-green-400">
                              {result.rateCount} rates found
                            </span>
                          )}
                          {result.error && (
                            <span className="text-[10px] text-red-500 truncate max-w-[200px]">
                              {result.error}
                            </span>
                          )}
                        </div>
                      </div>
                      {result.websiteUrl && (
                        <a
                          href={result.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg hover:bg-subtle transition-colors flex-shrink-0"
                          title="Visit website"
                        >
                          <ExternalLink size={14} className="text-text-secondary" />
                        </a>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}
          </motion.div>
        )}

        {/* Applying state */}
        {status === "applying" && (
          <motion.div
            key="applying"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-card rounded-[14px] p-8 shadow-[var(--card-shadow)] border border-border text-center"
          >
            <RefreshCw size={32} className="text-brand mx-auto mb-4 animate-spin" />
            <p className="text-sm font-medium text-foreground">
              Applying approved changes...
            </p>
          </motion.div>
        )}

        {/* Done state */}
        {status === "done" && (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card rounded-[14px] p-8 shadow-[var(--card-shadow)] border border-border text-center"
          >
            <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-950/30 flex items-center justify-center mx-auto mb-4">
              <Check size={24} className="text-green-600 dark:text-green-400" />
            </div>
            <p className="text-base font-semibold text-foreground mb-1">
              Data Refresh Complete
            </p>
            <p className="text-sm text-text-secondary mb-2">
              {approvedCount} changes applied successfully.
            </p>
            <p className="text-xs text-text-secondary mb-4">
              Scraped {jobStats.scraped || 0} sites | {jobStats.successful || 0} returned rates |{" "}
              {jobStats.unreachable || 0} unreachable
            </p>
            <button
              onClick={reset}
              className="px-5 py-2.5 rounded-full bg-brand text-white text-sm font-medium hover:opacity-90 transition-all"
            >
              Done
            </button>
          </motion.div>
        )}

        {/* Error state */}
        {status === "error" && (
          <motion.div
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-card rounded-[14px] p-8 shadow-[var(--card-shadow)] border border-red-200 dark:border-red-900 text-center"
          >
            <AlertTriangle size={32} className="text-red-500 mx-auto mb-4" />
            <p className="text-base font-semibold text-foreground mb-1">
              Scrape Failed
            </p>
            <p className="text-sm text-text-secondary mb-2">
              {errorMsg || "Could not complete the scraping job. Please try again."}
            </p>
            <p className="text-xs text-text-secondary mb-4">
              This can happen if too many sites are unreachable or the process timed out.
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={handleRefresh}
                className="px-5 py-2.5 rounded-full bg-brand text-white text-sm font-medium hover:opacity-90 transition-all"
              >
                Retry
              </button>
              <button
                onClick={reset}
                className="px-5 py-2.5 rounded-full border border-border text-sm font-medium text-foreground hover:bg-subtle transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scraping info card (shown in idle state) */}
      {status === "idle" && (
        <>
          <div className="bg-card rounded-[14px] p-5 shadow-[var(--card-shadow)] border border-border mb-6">
            <div className="flex items-start gap-3">
              <Shield size={18} className="text-brand mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-foreground mb-1">How Live Scraping Works</p>
                <ul className="text-xs text-text-secondary space-y-1">
                  <li>1. Fetches rate pages from all institution websites with known URLs</li>
                  <li>2. Extracts interest rates using pattern matching and HTML parsing</li>
                  <li>3. Compares scraped rates against current database values</li>
                  <li>4. Shows you OLD vs NEW for each detected change with confidence levels</li>
                  <li>5. You approve or reject each change before it goes live</li>
                </ul>
                <p className="text-[10px] text-text-secondary mt-2">
                  Note: Some sites use dynamic JS rendering or PDFs for rates. These will show as
                  "partial" or "unreachable" and may need manual verification via direct site links.
                </p>
              </div>
            </div>
          </div>

          {/* Refresh History */}
          <div>
            <h2 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <Clock size={14} />
              Refresh History
            </h2>
            <div className="bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border divide-y divide-border">
              {logsLoading ? (
                <div className="px-4 py-6 text-center">
                  <p className="text-xs text-text-secondary">Loading history...</p>
                </div>
              ) : refreshLogs.length === 0 ? (
                <div className="px-4 py-6 text-center">
                  <p className="text-xs text-text-secondary">No refresh history yet. Run your first scrape above.</p>
                </div>
              ) : (
                refreshLogs.map((log) => (
                  <div
                    key={log.id}
                    className="px-4 py-3 flex items-center justify-between"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {log.status === "completed" || log.status === "partial"
                          ? `${log.changesApplied}/${log.changesFound} changes applied`
                          : log.status === "applying"
                          ? "Applying changes..."
                          : "Refresh " + log.status}
                      </p>
                      <p className="text-xs text-text-secondary">
                        Triggered by {log.triggeredBy} | {timeAgo(log.createdAt)}
                      </p>
                    </div>
                    {statusBadge(log.status)}
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

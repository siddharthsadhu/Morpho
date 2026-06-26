export const MATCH_THRESHOLD = 60;

export function getMatchScoreColor(score: number): string {
  if (score >= 80) return "bg-success";
  if (score >= 60) return "bg-info";
  return "bg-warning";
}

export function getMatchScoreTextColor(score: number): string {
  if (score >= 80) return "text-success";
  if (score >= 60) return "text-info-medium";
  return "text-warning";
}

export function formatSalary(salary: string | null): string {
  return salary ?? "—";
}

/**
 * Normalize job_type from various source formats ("Full Time", "full_time",
 * "Full-Time", "fulltime", "Part Time", etc.) to a canonical set.
 * Returns null if no known type is detected.
 */
export function normalizeJobType(raw: string | null): string | null {
  if (!raw) return null;
  const lower = raw.toLowerCase().replace(/[\s_-]/g, "");
  if (lower.includes("full")) return "fulltime";
  if (lower.includes("part")) return "parttime";
  if (lower.includes("contract")) return "contract";
  if (lower.includes("intern")) return "internship";
  return null;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);

  if (diffHours < 1) return "Just now";
  if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? "" : "s"} ago`;
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

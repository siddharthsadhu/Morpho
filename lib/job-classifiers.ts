/**
 * Extract work mode (remote / onsite / hybrid) from a job's location, title and description.
 */
export function extractWorkMode(
  location: string | null,
  title: string | null,
  description?: string | null,
): "remote" | "onsite" | "hybrid" {
  const text = [location ?? "", title ?? "", description ?? ""]
    .join(" ")
    .toLowerCase();

  // Check for remote indicators first (most explicit)
  if (
    /\b(remote|work from home|wfh|virtual|anywhere|fully remote|100% remote)\b/i.test(
      text,
    )
  ) {
    return "remote";
  }

  // Check for hybrid indicators
  if (/\b(hybrid|flexible|mix|office.+.home|home.+.office)\b/i.test(text)) {
    return "hybrid";
  }

  // Default to onsite
  return "onsite";
}

/**
 * Extract seniority level from a job title.
 */
export function extractLevel(
  title: string | null,
): "junior" | "mid" | "senior" {
  const normalized = (title ?? "").toLowerCase();

  // Senior-level indicators
  if (
    /\b(senior|sr\.?|lead|staff|principal|architect|head|director|vp|vice president|chief|manager|supervisor)\b/i.test(
      normalized,
    )
  ) {
    return "senior";
  }

  // Junior-level indicators
  if (
    /\b(junior|jr\.?|entry|entry.level|trainee|intern|associate|graduate|fresher)\b/i.test(
      normalized,
    )
  ) {
    return "junior";
  }

  // Default to mid
  return "mid";
}

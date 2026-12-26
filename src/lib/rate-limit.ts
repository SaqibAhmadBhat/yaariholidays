import crypto from "crypto";

interface RateEntry {
  timestamps: number[];
}

const ipBuckets = new Map<string, RateEntry>();
const recentFingerprints = new Map<string, number>();

export function checkRateLimit(
  key: string,
  maxRequests = 8,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const entry = ipBuckets.get(key) ?? { timestamps: [] };
  const valid = entry.timestamps.filter((t) => now - t < windowMs);

  if (valid.length >= maxRequests) {
    const oldest = valid[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    ipBuckets.set(key, { timestamps: valid });
    return { allowed: false, retryAfterSeconds };
  }

  valid.push(now);
  ipBuckets.set(key, { timestamps: valid });
  return { allowed: true, retryAfterSeconds: 0 };
}

export function computeEnquiryFingerprint(mobile: string, dates: string, pkg: string): string {
  const normalized = `${mobile.replace(/\D/g, "")}|${dates.trim().toLowerCase()}|${pkg.trim().toLowerCase()}`;
  return crypto.createHash("sha256").update(normalized).digest("hex");
}

export function isDuplicateRecentFingerprint(
  fingerprint: string,
  dedupeWindowMs = 15 * 60 * 1000
): boolean {
  const now = Date.now();
  const prev = recentFingerprints.get(fingerprint);
  if (prev && now - prev < dedupeWindowMs) {
    return true;
  }
  recentFingerprints.set(fingerprint, now);
  return false;
}

export function resetRateLimiterForTests() {
  ipBuckets.clear();
  recentFingerprints.clear();
}

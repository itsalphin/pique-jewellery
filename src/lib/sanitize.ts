/**
 * Input sanitization utilities for server-side use.
 * Strips HTML tags, escapes special characters, and normalizes whitespace.
 */

const HTML_TAG_RE = /<[^>]*>/g
const SCRIPT_RE = /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi

const ESCAPE_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#x27;',
}

function escapeHtml(str: string): string {
  return str.replace(/[&<>"']/g, (char) => ESCAPE_MAP[char] ?? char)
}

/** Remove all HTML tags from a string */
export function stripHtml(input: string): string {
  return input.replace(SCRIPT_RE, '').replace(HTML_TAG_RE, '')
}

/** Sanitize a general text input — strips HTML, escapes, trims, normalizes whitespace */
export function sanitizeText(input: string, maxLength?: number): string {
  let clean = stripHtml(input).trim().replace(/\s+/g, ' ')
  if (maxLength && clean.length > maxLength) {
    clean = clean.slice(0, maxLength)
  }
  return escapeHtml(clean)
}

/** Sanitize a search query — strips HTML, removes dangerous chars */
export function sanitizeSearchQuery(input: string): string {
  return stripHtml(input)
    .trim()
    .replace(/[<>{}()\\]/g, '')
    .replace(/\s+/g, ' ')
    .slice(0, 200)
}

/** Sanitize an engraving string — alphanumeric, spaces, basic punctuation only */
export function sanitizeEngraving(input: string, maxLength = 25): string {
  return input
    .replace(/[^a-zA-Z0-9\s·.\-–—']/g, '')
    .trim()
    .replace(/\s+/g, ' ')
    .slice(0, maxLength)
}

/** Sanitize a promo/coupon code — uppercase alphanumeric and hyphens only */
export function sanitizePromoCode(input: string): string {
  return input
    .toUpperCase()
    .replace(/[^A-Z0-9\-]/g, '')
    .slice(0, 30)
}

/** Sanitize an email address — basic format enforcement */
export function sanitizeEmail(input: string): string {
  return input.trim().toLowerCase().slice(0, 254)
}

/** Sanitize a name field — letters, spaces, hyphens, apostrophes */
export function sanitizeName(input: string): string {
  return stripHtml(input)
    .replace(/[^a-zA-ZÀ-ÿ\s'\-]/g, '')
    .trim()
    .replace(/\s+/g, ' ')
    .slice(0, 100)
}

'use client'

declare global {
  interface Window {
    VisionNet?: {
      getRef?: () => string | null
      getVisitorId?: () => string | null
    }
  }
}

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))
  return match ? decodeURIComponent(match[1]) : null
}

/**
 * Retrieve VisionNet attribution identifiers from window.VisionNet or cookies.
 */
export function getVisionNetAttribution(): {
  vn_ref: string | null
  visitor_id: string | null
} {
  if (typeof window === 'undefined') {
    return { vn_ref: null, visitor_id: null }
  }

  const vn_ref = window.VisionNet?.getRef?.() ?? readCookie('vn_ref') ?? null
  const visitor_id = window.VisionNet?.getVisitorId?.() ?? readCookie('vn_vid') ?? null

  return { vn_ref, visitor_id }
}

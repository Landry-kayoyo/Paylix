import crypto from 'node:crypto'

export type VisionNetEventType =
  | 'signup'
  | 'onboarding_step'
  | 'activation'
  | 'subscription_activated'
  | 'subscription_cancelled'

export interface VisionNetEventPayload {
  event_type: VisionNetEventType
  external_user_id: string
  vn_ref?: string | null
  visitor_id?: string | null
  step?: string
  metadata?: Record<string, unknown>
}

const VISIONNET_INGEST_URL = 'https://vision243.vercel.app/api/public/ingest-event'
const REQUEST_TIMEOUT_MS = 5000
const MAX_ATTEMPTS = 3

function signPayload(timestamp: string, rawBody: string, secret: string): string {
  const hmac = crypto.createHmac('sha256', secret)
  hmac.update(`${timestamp}.${rawBody}`)
  return `sha256=${hmac.digest('hex')}`
}

/**
 * Send a signed server-side event to VisionNet asynchronously.
 * Never throws so it cannot block critical user flows.
 * Retries with exponential backoff on HTTP 429 or 5xx responses.
 */
export async function sendVisionNetEvent(payload: VisionNetEventPayload): Promise<void> {
  const siteId = process.env.VN_SITE_ID
  const secret = process.env.VN_WEBHOOK_SECRET

  if (!siteId || !secret) {
    return
  }

  const rawBody = JSON.stringify({
    event_type: payload.event_type,
    external_user_id: payload.external_user_id,
    vn_ref: payload.vn_ref ?? null,
    visitor_id: payload.visitor_id ?? null,
    ...(payload.step ? { step: payload.step } : {}),
    ...(payload.metadata ? { metadata: payload.metadata } : {}),
  })

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

    try {
      const timestamp = String(Date.now())
      const signature = signPayload(timestamp, rawBody, secret)

      const response = await fetch(VISIONNET_INGEST_URL, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-site-id': siteId,
          'x-timestamp': timestamp,
          'x-signature': signature,
        },
        body: rawBody,
        signal: controller.signal,
      })

      clearTimeout(timeout)

      if (response.ok) {
        return
      }

      const retryable = response.status === 429 || response.status >= 500
      if (!retryable || attempt === MAX_ATTEMPTS) {
        console.warn(`[VisionNet] Event ${payload.event_type} failed with status ${response.status}`)
        return
      }
    } catch (err) {
      clearTimeout(timeout)
      if (attempt === MAX_ATTEMPTS) {
        console.warn('[VisionNet] Event delivery failed:', err instanceof Error ? err.message : err)
        return
      }
    }

    // Exponential backoff: 400ms, 800ms
    await new Promise((resolve) => setTimeout(resolve, 400 * attempt))
  }
}

/**
 * Helper to extract VisionNet attribution cookies on the server (Next.js cookies).
 */
export function extractVisionNetFromCookies(getCookie: (name: string) => string | undefined): {
  vn_ref: string | null
  visitor_id: string | null
} {
  return {
    vn_ref: getCookie('vn_ref') ?? null,
    visitor_id: getCookie('vn_vid') ?? null,
  }
}

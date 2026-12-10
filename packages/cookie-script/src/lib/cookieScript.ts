import { z } from "zod"

/** Name of the cookie where CookieScript stores the visitor's decision. */
export const consentCookieName = "CookieScriptConsent"

/** Fired by CookieScript once its bundle has initialised on the page. */
export const loadedEvent = "CookieScriptLoaded"

/** Fired by CookieScript when the visitor interacts with the banner. */
export const decisionEvents = ["CookieScriptAccept", "CookieScriptAcceptAll", "CookieScriptReject"] as const

export const cookieScriptStateSchema = z.object({
  /** Undefined until the visitor has made a choice. */
  action: z.enum(["accept", "reject"]).optional(),
  /** Array from `currentState()`, JSON-encoded string in the cookie. */
  categories: z.union([z.string(), z.array(z.string())]).optional(),
})

export type CookieScriptState = z.infer<typeof cookieScriptStateSchema>

export interface CookieScriptInstance {
  currentState(): CookieScriptState
}

declare global {
  interface Window {
    CookieScript?: { instance?: CookieScriptInstance }
  }
}

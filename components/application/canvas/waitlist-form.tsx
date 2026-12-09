"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { RiMailLine } from "@remixicon/react";

import { Button } from "@/components/base/buttons/button";
import { Input } from "@/components/base/input/input";
import {
  WAITLIST_EMAIL_PATTERN,
  WAITLIST_INITIAL_STATE,
  WAITLIST_JOINED_EVENT,
  WAITLIST_JOINED_KEY,
  WAITLIST_MESSAGES,
  type WaitlistState,
  splitMessage,
} from "./canvas-data";

/**
 * Client-side stand-in for the original's `joinCanvasWaitlist` server
 * action (boardui.com/canvas). This repo builds with static export,
 * which cannot run Server Actions, so the same contract runs here in
 * the browser: honeypot filled -> silent success, bad email -> the
 * original's invalid message, valid email -> success. Nothing is
 * stored anywhere — the original's `duplicate` status never fires.
 */
async function joinCanvasWaitlist(
  _prevState: WaitlistState,
  formData: FormData,
): Promise<WaitlistState> {
  const email = String(formData.get("email") ?? "").trim();
  const honeypot = String(formData.get("message") ?? "");

  // Brief round-trip so the "Joining" state is visible, as on the original.
  await new Promise((resolve) => window.setTimeout(resolve, 600));

  if (honeypot.trim() !== "") {
    return { status: "success", message: WAITLIST_MESSAGES.success };
  }
  if (!email || email.length > 254 || !WAITLIST_EMAIL_PATTERN.test(email)) {
    return { status: "error", message: WAITLIST_MESSAGES.invalid };
  }
  return { status: "success", message: WAITLIST_MESSAGES.success };
}

/** Read the joined flag the original persists in localStorage. */
function readJoined(): boolean {
  try {
    return window.localStorage.getItem(WAITLIST_JOINED_KEY) === "1";
  } catch {
    return false;
  }
}

function subscribeJoined(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === WAITLIST_JOINED_KEY) onChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(WAITLIST_JOINED_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(WAITLIST_JOINED_EVENT, onChange);
  };
}

/** Shared joined state: both forms (hero + CTA) and the nav button read it. */
export function useWaitlistJoined(): boolean {
  return useSyncExternalStore(subscribeJoined, readJoined, () => false);
}

/** Focus the hero waitlist input — what the nav "Join waitlist" button does on the original. */
export function focusCanvasWaitlist(): void {
  const section = document.getElementById("waitlist");
  section?.scrollIntoView({ behavior: "smooth", block: "center" });
  const input = document.getElementById("canvas-waitlist-email") as HTMLInputElement | null;
  input?.focus({ preventScroll: true });
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="primary" size="medium" disabled={pending} className="shrink-0">
      <span className={pending ? "hidden" : undefined}>Join waitlist</span>
      <span className={pending ? undefined : "hidden"}>Joining</span>
    </Button>
  );
}

/**
 * Canvas waitlist form — the original's `CanvasWaitlistForm`
 * (boardui.com/canvas, captured 2026-12-10), with its server action
 * replaced by a client-side equivalent (static export cannot run Server
 * Actions — see joinCanvasWaitlist above). Two instances share this
 * component (hero `source=canvas_hero`, CTA `source=canvas_cta`); only
 * the input id differs. Fields in the original's order: the `message`
 * honeypot (tabindex -1, hidden from assistive tech, inert) then the
 * email field (sr-only "Email address" label, mail icon, type email,
 * required, maxLength 254, placeholder "Enter your email", autocomplete
 * email). States: idle -> Joining -> joined ("You're on the list."),
 * with the original's own error messages. The joined state is shared
 * across both forms through localStorage + a storage/custom event, so
 * joining in one form flips the other too.
 */
export function WaitlistForm({ idPrefix }: { idPrefix: "hero" | "cta" }) {
  const [state, formAction] = useActionState(joinCanvasWaitlist, WAITLIST_INITIAL_STATE);
  const storedJoined = useWaitlistJoined();

  const joined = state.status === "success" || state.status === "duplicate" || storedJoined;
  const invalid = state.status === "error";
  const message = joined ? state.message || WAITLIST_MESSAGES.joined : state.message;

  useEffect(() => {
    if (state.status !== "success" && state.status !== "duplicate") return;
    if (readJoined()) return;
    try {
      window.localStorage.setItem(WAITLIST_JOINED_KEY, "1");
    } catch {
      // Storage unavailable — the joined state still renders this session.
    }
    window.dispatchEvent(new Event(WAITLIST_JOINED_EVENT));
  }, [state.status]);

  if (joined) {
    const [first, rest] = splitMessage(message);
    return (
      <p role="status" className="text-center text-headline-medium text-text-primary">
        {first}
        {rest ? <span className="block text-text-secondary">{rest}</span> : null}
      </p>
    );
  }

  const inputId = idPrefix === "hero" ? "canvas-waitlist-email" : "canvas-cta-waitlist-email";

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <form
        className="flex w-full flex-col gap-2 sm:flex-row"
        action={formAction}
        aria-label="Join the Canvas waitlist"
      >
        {/* Honeypot: the original's spam trap. Hidden from assistive tech. */}
        <div aria-hidden="true" inert className="hidden">
          <label>
            Message
            <input type="text" tabIndex={-1} autoComplete="off" name="message" defaultValue="" />
          </label>
        </div>
        <input type="hidden" name="source" value={idPrefix === "hero" ? "canvas_hero" : "canvas_cta"} />
        <label className="relative flex min-w-0 flex-1 items-center">
          <span className="sr-only">Email address</span>
          <RiMailLine className="pointer-events-none absolute left-3 size-4 shrink-0 text-text-tertiary" aria-hidden />
          <Input
            id={inputId}
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck="false"
            isRequired
            maxLength={254}
            name="email"
            placeholder="Enter your email"
            aria-label="Email address"
            className="w-full ps-9"
          />
        </label>
        <SubmitButton />
      </form>
      {invalid && message ? (
        <p role="alert" className="text-body-regular text-text-error-primary">
          {message}
        </p>
      ) : null}
    </div>
  );
}

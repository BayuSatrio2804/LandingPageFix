"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { gsap } from "gsap";
import { ArrowRightIcon, CloseIcon } from "@/components/icons";
import { validateBooking } from "@/lib/booking/validate-booking";
import type { BookingErrors, BookingInput } from "@/types/site";
import styles from "@/components/experience/experience.module.css";

interface BookingOverlayProps {
  open: boolean;
  onClose(): void;
}

const initialInput: BookingInput = {
  name: "",
  email: "",
  phone: "",
  arriving: "",
  consent: false,
};

export function BookingOverlay({ open, onClose }: BookingOverlayProps) {
  const overlay = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const closeControl = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);
  const [input, setInput] = useState<BookingInput>(initialInput);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [success, setSuccess] = useState(false);

  const requestClose = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    if (!panel.current || !scrim.current) {
      onClose();
      return;
    }
    gsap.timeline({ onComplete: onClose })
      .to(panel.current, { yPercent: 110, duration: .7, ease: "power4.inOut" }, 0)
      .to(scrim.current, { opacity: 0, duration: .7, ease: "power2.out" }, 0)
      .to(closeControl.current, { opacity: 0, scale: .75, duration: .35, ease: "power2.out" }, 0);
  }, [onClose]);

  useLayoutEffect(() => {
    if (!open || !overlay.current || !panel.current || !scrim.current) return;
    closing.current = false;
    const context = gsap.context(() => {
      gsap.fromTo(scrim.current, { opacity: 0 }, { opacity: 1, duration: 1, ease: "power2.out" });
      gsap.fromTo(panel.current, { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "power4.inOut" });
      gsap.fromTo(closeControl.current, { opacity: 0, scale: .75 }, { opacity: 1, scale: 1, duration: .6, delay: .45, ease: "back.out(1.7)" });
    }, overlay);
    return () => context.revert();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.setAttribute("data-booking-open", "");

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        requestClose();
        return;
      }
      if (event.key !== "Tab" || !panel.current) return;
      const focusable = Array.from(
        panel.current.querySelectorAll<HTMLElement>(
          'button, input, a[href], [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => !element.hasAttribute("disabled"));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    window.setTimeout(() => panel.current?.querySelector<HTMLElement>("input")?.focus(), 0);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.removeAttribute("data-booking-open");
      document.removeEventListener("keydown", onKeyDown);
      previous?.focus();
    };
  }, [open, requestClose]);

  if (!open) return null;

  const update =
    (field: keyof BookingInput) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      const value = field === "consent" ? event.target.checked : event.target.value;
      setInput((current) => ({ ...current, [field]: value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
    };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateBooking(input);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setSuccess(true);
  };

  return (
    <div ref={overlay} className={styles.overlay}>
      <div ref={scrim} className={styles.scrim} aria-hidden="true" data-testid="booking-scrim" onMouseDown={requestClose} />
      <div ref={panel} className={styles.bookingPanel} role="dialog" aria-modal="true" aria-labelledby="booking-title">
        <button ref={closeControl} className={styles.closeButton} type="button" aria-label="Close booking form" onClick={requestClose}>
          <CloseIcon />
        </button>
        {success ? (
          <div className={styles.success}>
            <div>
              <h2 id="booking-title">Inquiry received</h2>
              <p>Our flight team will contact you shortly.</p>
            </div>
          </div>
        ) : (
          <>
            <div className={styles.bookingHeading}>
              <h2 id="booking-title">Contact</h2>
            </div>
            <form className={styles.bookingForm} onSubmit={submit} noValidate>
              <Field label="Name" placeholder="Type..." value={input.name} error={errors.name} onChange={update("name")} />
              <Field label="Email" type="email" placeholder="Email..." value={input.email} error={errors.email} onChange={update("email")} />
              <Field label="Phone" type="tel" placeholder="Phone..." value={input.phone} error={errors.phone} onChange={update("phone")} />
              <Field label="Arriving" placeholder="City, Country..." value={input.arriving} error={errors.arriving} onChange={update("arriving")} />
              <label className={styles.consent}>
                <input type="checkbox" checked={input.consent} onChange={update("consent")} />
                <span>BY SUBMITTING, YOU AGREE TO OUR PRIVACY POLICY</span>
                {errors.consent && <span className={styles.error}>{errors.consent}</span>}
              </label>
              <button className={styles.submit} type="submit" aria-label="Submit booking inquiry">
                <ArrowRightIcon />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

interface FieldProps {
  label: string;
  type?: string;
  placeholder: string;
  value: string;
  error?: string;
  onChange(event: ChangeEvent<HTMLInputElement>): void;
}

function Field({ label, type = "text", placeholder, value, error, onChange }: FieldProps) {
  const id = "booking-" + label.toLowerCase();
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <input id={id} type={type} placeholder={placeholder} value={value} onChange={onChange} aria-invalid={Boolean(error)} />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}

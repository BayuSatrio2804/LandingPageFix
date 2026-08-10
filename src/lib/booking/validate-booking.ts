import type { BookingErrors, BookingInput } from "@/types/site";
export function validateBooking(_input: BookingInput): BookingErrors {
  const errors: BookingErrors = {};

  if (!_input.name.trim()) errors.name = "Name is required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(_input.email.trim())) {
    errors.email = "Enter a valid email";
  }
  if (!_input.phone.trim()) errors.phone = "Phone is required";
  if (!_input.arriving.trim()) errors.arriving = "Arriving city is required";
  if (!_input.consent) errors.consent = "Consent is required";

  return errors;
}

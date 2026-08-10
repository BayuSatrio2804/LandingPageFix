import { validateBooking } from "@/lib/booking/validate-booking";

it("requires all source fields and consent", () => {
  expect(
    validateBooking({
      name: "",
      email: "invalid",
      phone: "",
      arriving: "",
      consent: false,
    }),
  ).toEqual({
    name: "Name is required",
    email: "Enter a valid email",
    phone: "Phone is required",
    arriving: "Arriving city is required",
    consent: "Consent is required",
  });
});


import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import { BookingOverlay } from "@/components/overlays/BookingOverlay";

it("validates fields and completes a local submission", async () => {
  const user = userEvent.setup();
  render(<BookingOverlay open onClose={vi.fn()} />);

  await user.click(screen.getByRole("button", { name: "Submit booking inquiry" }));
  expect(screen.getByText("Name is required")).toBeInTheDocument();

  await user.type(screen.getByLabelText("Name"), "Ada Lovelace");
  await user.type(screen.getByLabelText("Email"), "ada@example.com");
  await user.type(screen.getByLabelText("Phone"), "+44 20 0000 0000");
  await user.type(screen.getByLabelText("Arriving"), "Dubai, UAE");
  await user.click(screen.getByLabelText(/agree to our privacy policy/i));
  await user.click(screen.getByRole("button", { name: "Submit booking inquiry" }));

  expect(await screen.findByText("Inquiry received")).toBeInTheDocument();
});

it("closes with Escape", async () => {
  const onClose = vi.fn();
  const user = userEvent.setup();
  render(<BookingOverlay open onClose={onClose} />);

  await user.keyboard("{Escape}");
  await waitFor(() => expect(onClose).toHaveBeenCalledOnce(), { timeout: 1500 });
});

it("supports close control and backdrop paths", async () => {
  const onClose = vi.fn();
  const user = userEvent.setup();
  const { rerender } = render(<BookingOverlay open onClose={onClose} />);

  await user.click(screen.getByLabelText("Close booking form"));
  await waitFor(() => expect(onClose).toHaveBeenCalledOnce(), { timeout: 1500 });

  onClose.mockClear();
  rerender(<BookingOverlay open={false} onClose={onClose} />);
  rerender(<BookingOverlay open onClose={onClose} />);
  await user.click(screen.getByTestId("booking-scrim"));
  await waitFor(() => expect(onClose).toHaveBeenCalledOnce(), { timeout: 1500 });
});

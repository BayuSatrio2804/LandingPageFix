import { render, screen } from "@testing-library/react";
import { LottieMark } from "@/components/lottie/LottieMark";

it("exposes an accessible animation container", () => {
  render(<LottieMark src="/assets/lottie/scroll-icon.json" label="Scroll down" />);

  expect(screen.getByRole("img", { name: "Scroll down" })).toHaveAttribute(
    "data-lottie-src",
    "/assets/lottie/scroll-icon.json",
  );
});

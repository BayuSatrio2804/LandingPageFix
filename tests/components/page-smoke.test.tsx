import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

it("renders Jesko Jets page identity", () => {
  render(<Home />);

  expect(screen.getByRole("main")).toHaveAttribute("data-barba", "container");
  expect(screen.getByText(/Jesko Jets/i)).toBeInTheDocument();
});

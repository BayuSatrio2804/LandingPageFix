import { render, screen } from "@testing-library/react";
import { AircraftSpecs } from "@/components/sections/AircraftSpecs";
import { siteContent } from "@/content/site-content";

it("renders every aircraft specification", () => {
  render(<AircraftSpecs aircraft={siteContent.aircraft} />);

  for (const stat of siteContent.aircraft.stats) {
    expect(screen.getByText(stat.label)).toBeInTheDocument();
    expect(screen.getByText(stat.value)).toBeInTheDocument();
  }
});

it("exposes the blueprint mask when embedded in the fleet scene", () => {
  const { container } = render(
    <AircraftSpecs aircraft={siteContent.aircraft} embedded />,
  );

  expect(container.querySelector("[data-spec-scene]")).not.toBeNull();
  expect(container.querySelector("[data-blueprint-mask]")).not.toBeNull();
});

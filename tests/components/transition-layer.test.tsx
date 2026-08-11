import { render, screen } from "@testing-library/react";

import { TransitionLayer } from "@/components/transitions/TransitionLayer";

it("renders the target preloader content and layered window", () => {
  const { container } = render(<TransitionLayer />);

  expect(screen.getByText("Jesko Jets")).toBeInTheDocument();
  expect(screen.getByText("Private jet charter worldwide")).toBeInTheDocument();
  expect(container.querySelector("[data-preloader-bg]")).not.toBeNull();
  expect(container.querySelector("[data-window-panel]")).not.toBeNull();
  expect(container.querySelector("[data-window-knob]")).not.toBeNull();
  expect(container.querySelector("[data-window-knob-2]")).not.toBeNull();
  expect(container.querySelector("[data-window-front-over]")).not.toBeNull();
});

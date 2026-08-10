import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import { ExperienceShell } from "@/components/experience/ExperienceShell";

const destroy = vi.fn();
const raf = vi.fn();
const on = vi.fn();
const off = vi.fn();

vi.mock("@/lib/motion/create-lenis", () => ({
  createLenis: () => ({ destroy, raf, on, off }),
}));

beforeEach(() => {
  destroy.mockClear();
  raf.mockClear();
  on.mockClear();
  off.mockClear();
  window.matchMedia = vi.fn().mockReturnValue({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  });
});

it("marks the experience as motion enabled", () => {
  render(<ExperienceShell>Journey</ExperienceShell>);

  expect(screen.getByTestId("experience-shell")).toHaveAttribute(
    "data-motion",
    "full",
  );
});

it("destroys Lenis when the shell unmounts", () => {
  const view = render(<ExperienceShell>Journey</ExperienceShell>);
  view.unmount();

  expect(destroy).toHaveBeenCalledOnce();
});


import Lenis, { type LenisOptions } from "lenis";

export function createLenis(options?: LenisOptions): Lenis {
  return new Lenis(options);
}

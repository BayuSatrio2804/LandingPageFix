"use client";

import { useRef, type AnchorHTMLAttributes, type ElementType } from "react";
import { useMagnetic } from "@/components/motion/useMagnetic";

interface MagneticButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  as?: ElementType;
}

export function MagneticButton({ as: Tag = "a", ...rest }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  useMagnetic(ref);

  return <Tag ref={ref} {...rest} />;
}

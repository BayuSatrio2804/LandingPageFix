import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function LogoWordmark(props: IconProps) {
  return (
    <svg viewBox="0 0 420 36" role="img" aria-label="Jesko Jets" {...props}>
      <text
        x="0"
        y="29"
        fill="currentColor"
        fontFamily="var(--font-expanded), Arial, sans-serif"
        fontSize="36"
        fontWeight="500"
        letterSpacing="-1.8"
      >
        Jesko Jets
      </text>
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" {...props}>
      <path d="M2 2.668h12v1.333H2zM2 7.335h12v1.333H2zM2 12.001h12v1.333H2z" fill="currentColor" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" {...props}>
      <path d="m8 7.058 3.3-3.3.942.943L8.942 8l3.3 3.3-.943.943L8 8.943l-3.3 3.3-.943-.943L7.057 8l-3.3-3.3.943-.942L8 7.058Z" fill="currentColor" />
    </svg>
  );
}

export function PlaneIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="m15.053 14-5.053 8H8l2.526-8h-5.36L3.5 17H2l1-4.5L2 8h1.5l1.667 3h5.36L8 3h2l5.053 8H20.5a1.5 1.5 0 0 1 0 3h-5.447Z" fill="currentColor" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" {...props}>
      <path d="m10.78 7.333-3.576-3.576.943-.943L13.333 8l-5.186 5.185-.943-.943 3.576-3.575H2.666V7.333h8.114Z" fill="currentColor" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" {...props}>
      <path d="m2.2 4.8 5.8 5.8 5.8-5.8 1.4 1.4L8 13.4.8 6.2l1.4-1.4Z" fill="currentColor" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M19 11v2h-6v6h-2v-6H5v-2h6V5h2v6h6Z" fill="currentColor" />
    </svg>
  );
}

export function MinusIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M19 11v2H5v-2h14Z" fill="currentColor" />
    </svg>
  );
}

export function DiagramLogo(props: IconProps) {
  return (
    <svg viewBox="0 0 88 32" aria-hidden="true" {...props}>
      <path d="M.87 16.575h5.662a10.4 10.4 0 0 0-.216 2.05c.036 2.516 1.097 4.637 3.183 6.363 2.121 1.69 5.213 2.535 9.276 2.535 9.528 0 14.975-3.74 16.342-11.218L38.52 0h5.61l-3.405 16.305c-.863 4.926-3.146 8.773-6.85 11.542-3.703 2.768-9.006 4.153-15.91 4.153-6.292 0-10.769-1.205-13.429-3.614C1.912 25.977.6 23.047.6 19.595c0-.935.09-1.942.27-3.02ZM87.13 15.424h-5.663c.144-.72.216-1.403.216-2.05-.036-2.517-1.096-4.638-3.182-6.364-2.121-1.69-5.213-2.535-9.276-2.535-9.528 0-14.976 3.74-16.342 11.218L49.479 32h-5.61l3.405-16.307c.863-4.925 3.146-8.773 6.85-11.541C57.827 1.383 63.13 0 70.034 0c6.292 0 10.768 1.204 13.429 3.613C86.088 6.022 87.4 8.952 87.4 12.404c0 .934-.09 1.941-.27 3.02Z" fill="currentColor" />
    </svg>
  );
}


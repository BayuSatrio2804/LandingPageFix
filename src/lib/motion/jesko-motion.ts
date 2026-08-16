const frozenTuple = <const T extends readonly unknown[]>(...values: T): Readonly<T> =>
  Object.freeze(values);

export const JESKO_MOTION = Object.freeze({
  opening: Object.freeze({
    firstVisitDelay: 3,
    repeatVisitDelay: 1,
    windowDuration: 1.2,
  }),
  hero: Object.freeze({
    backgroundScale: frozenTuple(1, 6.5),
    contentScale: frozenTuple(1, 8),
    skyY: frozenTuple("0vh", "100vh"),
  }),
  logo: Object.freeze({
    y: frozenTuple("44vh", "0vh"),
    scale: frozenTuple(1.25, 1),
  }),
  fleet: Object.freeze({
    planeScale: frozenTuple(1, 0.4),
    planeYPercent: frozenTuple(0, -15),
    planeMask: frozenTuple("100% 150%", "100% 0%"),
    blueprintMask: frozenTuple("100% 0%", "100% 150%"),
    blueprintMaskY: frozenTuple("200%", "70%"),
  }),
  global: Object.freeze({
    wrapperYPercent: frozenTuple(135, 0),
    wrapperScale: frozenTuple(2, 1),
    globeScale: 1.58,
    cityTickerSecondsPerItem: 3.5,
  }),
});

export function getOpeningDelay(hasVisited: boolean): 1 | 3 {
  return hasVisited
    ? JESKO_MOTION.opening.repeatVisitDelay
    : JESKO_MOTION.opening.firstVisitDelay;
}

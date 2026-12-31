import { SlidingNumber } from "@animate-ui/react/primitives/texts/sliding-number";

/** Monto en soles con las cifras animadas. */
export const Soles = ({ valor }: { valor: number }) => (
  <span className="soles">
    S/&nbsp;
    <SlidingNumber number={valor} thousandSeparator="," initiallyStable />
  </span>
);

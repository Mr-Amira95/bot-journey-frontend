import { useEffect, useState } from "react";
import { animate, useInView } from "framer-motion";
import { useRef } from "react";

interface AnimatedCounterProps {
  from?: number;
  to: number;
  duration?: number;
  formatter?: (value: number) => string;
  className?: string;
  delay?: number;
}

export function AnimatedCounter({
  from = 0,
  to,
  duration = 2,
  formatter = (val) => val.toLocaleString(),
  className = "",
  delay = 0,
}: AnimatedCounterProps) {
  const [value, setValue] = useState(from);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(from, to, {
      duration,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(value) {
        setValue(value);
      },
    });
    return () => controls.stop();
  }, [from, to, duration, inView, delay]);

  return (
    <span ref={ref} className={className} data-testid={`counter-${to}`}>
      {formatter(value)}
    </span>
  );
}

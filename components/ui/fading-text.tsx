"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

export type FadingTextProps = Omit<
  HTMLMotionProps<"span">,
  "children" | "initial" | "animate" | "whileInView" | "variants" | "transition"
> & {
  text: string;
  duration?: number;
  stagger?: number;
  delay?: number;
  wordClassName?: string;
  letterClassName?: string;
};

const FadingText = ({
  text,
  duration = 0.25,
  stagger = 0.03,
  delay = 0,
  viewport = { once: true, amount: 0.6 },
  wordClassName,
  letterClassName,
  ...props
}: FadingTextProps) => {
  const reduceMotion = useReducedMotion();
  const tokens = Array.from(text.matchAll(/\s+|\S+/gu), (match) => ({
    token: match[0],
    letters: Array.from(match[0]),
    start: Array.from(text.slice(0, match.index)).length,
  }));

  return (
    <motion.span
      {...props}
      key={text}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
    >
      {tokens.map(({ token, letters, start }) => (
        <span key={start} className={/\S/u.test(token) ? wordClassName : undefined}>
          {/\S/u.test(token) ? letters.map((letter, index) => (
            <motion.span
              key={index}
              className={letterClassName}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    duration: reduceMotion ? 0 : duration,
                    delay: reduceMotion ? 0 : delay + (start + index) * stagger,
                    ease: "easeOut",
                  },
                },
              }}
            >
              {letter}
            </motion.span>
          )) : token}
        </span>
      ))}
    </motion.span>
  );
};

export default FadingText;

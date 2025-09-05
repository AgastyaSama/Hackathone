"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "./utils";

export const FlipWords = ({
  words,
  duration = 3000,
  className,
}: {
  words: string[];
  duration?: number;
  className?: string;
}) => {
  const [currentWord, setCurrentWord] = useState(words[0]);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  
  // Calculate the width needed for the longest word
  const longestWord = words.reduce((a, b) => a.length > b.length ? a : b);
  const estimatedWidth = longestWord.length * 0.6; // Approximate character width in em

  const startAnimation = useCallback(() => {
    const word = words[words.indexOf(currentWord) + 1] || words[0];
    setCurrentWord(word);
    setIsAnimating(true);
  }, [currentWord, words]);

  useEffect(() => {
    if (!isAnimating)
      setTimeout(() => {
        startAnimation();
      }, duration);
  }, [isAnimating, duration, startAnimation]);

  return (
    <span 
      className={cn("inline-block", className)}
      style={{ minWidth: `${estimatedWidth}em`, textAlign: 'left' }}
    >
      <AnimatePresence
        onExitComplete={() => {
          setIsAnimating(false);
        }}
        mode="wait"
      >
        <motion.span
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.2,
            ease: "easeInOut",
          }}
          exit={{
            opacity: 0,
          }}
          className="inline-block"
          key={currentWord}
        >
          {currentWord}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};
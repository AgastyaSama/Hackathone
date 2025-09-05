"use client";

import React, { useRef, useEffect } from "react";

export interface InfiniteMovingCardsProps {
  items: Array<{
    quote: string;
    name: string;
    title: string;
    image?: string;
  }>;
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}

export const InfiniteMovingCards: React.FC<InfiniteMovingCardsProps> = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    addAnimation();
  }, []);

  const [start, setStart] = React.useState(false);

  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);

      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        if (scrollerRef.current) {
          scrollerRef.current.appendChild(duplicatedItem);
        }
      });

      getDirection();
      getSpeed();
      setStart(true);
    }
  }

  const getDirection = () => {
    if (containerRef.current) {
      if (direction === "left") {
        containerRef.current.style.setProperty("--animation-direction", "forwards");
      } else {
        containerRef.current.style.setProperty("--animation-direction", "reverse");
      }
    }
  };

  const getSpeed = () => {
    if (containerRef.current) {
      if (speed === "fast") {
        containerRef.current.style.setProperty("--animation-duration", "20s");
      } else if (speed === "normal") {
        containerRef.current.style.setProperty("--animation-duration", "40s");
      } else {
        containerRef.current.style.setProperty("--animation-duration", "80s");
      }
    }
  };

  return (
    <div
      ref={containerRef}
      className={`scroller relative z-20 max-w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)] ${className}`}
    >
      <ul
        ref={scrollerRef}
        className={`flex min-w-full shrink-0 gap-8 py-8 w-max flex-nowrap ${
          start ? "animate-scroll" : ""
        }`}
        onMouseEnter={() => {
          if (pauseOnHover && scrollerRef.current) {
            scrollerRef.current.style.animationPlayState = 'paused';
          }
        }}
        onMouseLeave={() => {
          if (pauseOnHover && scrollerRef.current) {
            scrollerRef.current.style.animationPlayState = 'running';
          }
        }}
      >
        {items.map((item, idx) => (
          <li
            key={idx}
            className="w-[420px] max-w-full relative rounded-3xl border border-green-200 flex-shrink-0 px-10 py-10 md:w-[520px] md:py-12 bg-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 min-h-[320px] md:min-h-[360px] flex flex-col"
          >
            <blockquote>
              <div
                aria-hidden="true"
                className="user-select-none -z-1 pointer-events-none absolute -left-0.5 -top-0.5 h-[calc(100%_+_4px)] w-[calc(100%_+_4px)] bg-gradient-to-r from-green-100/60 to-blue-100/60 rounded-3xl"
              ></div>
              <div className="relative z-20 flex flex-col h-full">
                <div className="flex items-center mb-8">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 rounded-full object-cover mr-6 border-4 border-green-300 shadow-lg"
                    />
                  )}
                  <div className="flex-1">
                    <div className="text-xl font-bold text-gray-900 mb-3">
                      {item.name}
                    </div>
                    <div className="text-lg text-green-600 font-semibold">
                      {item.title}
                    </div>
                  </div>
                </div>
                <div className="relative flex-1 flex items-center">
                  <span className="absolute -top-4 -left-4 text-6xl text-green-300 font-serif leading-none">"</span>
                  <p className="relative z-10 text-xl leading-relaxed text-gray-800 font-normal italic pl-8 pr-8 py-4">
                    {item.quote}
                  </p>
                  <span className="absolute -bottom-6 -right-4 text-6xl text-green-300 font-serif leading-none">"</span>
                </div>
              </div>
            </blockquote>
          </li>
        ))}
      </ul>


    </div>
  );
};
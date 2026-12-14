import { useEffect, useRef } from "react";
import type { PointerEvent, TouchEvent } from "react";

export default function useAutoScroll(speed = 30) {
  const containerRef = useRef<HTMLDivElement>(null);

  const isHovered = useRef(false);
  const isDragging = useRef(false);
  const isTouching = useRef(false);

  const startX = useRef(0);
  const startScrollLeft = useRef(0);

  // Automatic scrolling
  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    let animationFrame: number;
    let previousTime = 0;

    const animate = (time: number) => {
      if (previousTime === 0) {
        previousTime = time;
      }

      const delta = Math.min(time - previousTime, 50);
      previousTime = time;

      const isPaused =
        isHovered.current || isDragging.current || isTouching.current;

      if (!isPaused) {
        const halfWidth = container.scrollWidth / 2;

        if (halfWidth > 0) {
          container.scrollLeft += (speed * delta) / 1000;

          // Reset at the halfway point for a seamless loop
          if (container.scrollLeft >= halfWidth) {
            container.scrollLeft -= halfWidth;
          }
        }
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [speed]);

  // Pause when mouse enters
  const handleMouseEnter = () => {
    isHovered.current = true;
  };

  // Resume when mouse leaves
  const handleMouseLeave = () => {
    isHovered.current = false;
  };

  // Start dragging
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;

    const container = containerRef.current;

    if (!container) return;

    isDragging.current = true;

    startX.current = event.clientX;
    startScrollLeft.current = container.scrollLeft;

    container.setPointerCapture(event.pointerId);
  };

  // Move cards manually
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;

    const container = containerRef.current;

    if (!container) return;

    const distance = event.clientX - startX.current;

    container.scrollLeft = startScrollLeft.current - distance;
  };

  // Stop dragging
  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    isDragging.current = false;

    const container = containerRef.current;

    if (container?.hasPointerCapture(event.pointerId)) {
      container.releasePointerCapture(event.pointerId);
    }
  };

  // Pause during touch
  const handleTouchStart = (_event: TouchEvent<HTMLDivElement>) => {
    isTouching.current = true;
  };

  // Resume after touch
  const handleTouchEnd = () => {
    isTouching.current = false;
  };

  return {
    containerRef,
    handleMouseEnter,
    handleMouseLeave,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleTouchStart,
    handleTouchEnd,
  };
}

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export default function NeuralNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) return;

    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let time = 0;
    let isVisible = false;
    let particles: Particle[] = [];

    const mouse = { x: -1000, y: -1000 };
    const connectionDistance = 165;
    const connectionDistanceSquared = connectionDistance * connectionDistance;

    const createParticles = () => {
      const count = Math.min(120, Math.floor((width * height) / 7000));

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        radius: Math.random() * 2.5 + 1.8,
      }));
    };

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const nextWidth = rect.width;
      const nextHeight = rect.height;

      if (nextWidth === width && nextHeight === height) return;

      width = nextWidth;
      height = nextHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      createParticles();
    };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const animate = () => {
      context.clearRect(0, 0, width, height);
      time += 0.018;

      particles.forEach((particle) => {
        const dx = mouse.x - particle.x;
        const dy = mouse.y - particle.y;
        const distanceSquared = dx * dx + dy * dy;

        if (distanceSquared < 150 * 150 && distanceSquared > 0) {
          const distance = Math.sqrt(distanceSquared);
          particle.vx -= (dx / distance) * 0.008;
          particle.vy -= (dy / distance) * 0.008;
        }

        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vx *= 0.999;
        particle.vy *= 0.999;

        if (particle.x < 0 || particle.x > width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > height) particle.vy *= -1;

        particle.x = Math.max(0, Math.min(width, particle.x));
        particle.y = Math.max(0, Math.min(height, particle.y));
      });

      particles.forEach((particle, i) => {
        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distanceSquared = dx * dx + dy * dy;

          if (distanceSquared >= connectionDistanceSquared) continue;

          const distance = Math.sqrt(distanceSquared);
          const opacity = (1 - distance / connectionDistance) * 0.85;

          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.strokeStyle = `rgba(249, 115, 22, ${opacity})`;
          context.lineWidth = 1.2;
          context.stroke();

          if ((i * particles.length + j) % 4 === 0) {
            const pulse = (time + i * 0.17 + j * 0.09) % 1;
            const pulseX = particle.x + dx * -pulse;
            const pulseY = particle.y + dy * -pulse;

            context.beginPath();
            context.arc(pulseX, pulseY, 2.2, 0, Math.PI * 2);
            context.fillStyle = `rgba(255, 140, 0, ${Math.min(opacity * 2.5, 1)})`;
            context.shadowBlur = 8;
            context.shadowColor = "#ff8c00";
            context.fill();
            context.shadowBlur = 0;
          }
        }
      });

      particles.forEach((particle) => {
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = "#ffb347";
        context.shadowBlur = 10;
        context.shadowColor = "#ff7a18";
        context.fill();
        context.shadowBlur = 0;
      });

      animationFrame = requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (isVisible && !document.hidden && !animationFrame) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    const stopAnimation = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    };

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) startAnimation();
      else stopAnimation();
    });

    const handleVisibilityChange = () => {
      if (document.hidden) stopAnimation();
      else startAnimation();
    };

    resizeCanvas();
    visibilityObserver.observe(canvas);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", resizeCanvas);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stopAnimation();
      visibilityObserver.disconnect();
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", resizeCanvas);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full pointer-events-auto"
      aria-hidden="true"
    />
  );
}

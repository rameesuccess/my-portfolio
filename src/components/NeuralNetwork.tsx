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
    let particles: Particle[] = [];

    const mouse = {
      x: -1000,
      y: -1000,
    };

    const createParticles = () => {
      const count = Math.min(240, Math.floor((width * height) / 4500));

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
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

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

    let time = 0;

    const animate = () => {
      if (!context) return;

      context.clearRect(0, 0, width, height);

      time += 0.018;

      // Move particles
      particles.forEach((particle) => {
        const dx = mouse.x - particle.x;
        const dy = mouse.y - particle.y;
        const distanceToMouse = Math.hypot(dx, dy);

        if (distanceToMouse < 150 && distanceToMouse > 0) {
          particle.vx -= (dx / distanceToMouse) * 0.008;
          particle.vy -= (dy / distanceToMouse) * 0.008;
        }

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vx *= 0.999;
        particle.vy *= 0.999;

        if (particle.x < 0 || particle.x > width) {
          particle.vx *= -1;
        }

        if (particle.y < 0 || particle.y > height) {
          particle.vy *= -1;
        }

        particle.x = Math.max(0, Math.min(width, particle.x));
        particle.y = Math.max(0, Math.min(height, particle.y));
      });

      // Draw network connections
      particles.forEach((particle, i) => {
        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];

          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.hypot(dx, dy);

          if (distance < 210) {
            const opacity = (1 - distance / 210) * 0.85;

            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);

            context.strokeStyle = `rgba(249, 115, 22, ${opacity})`;
            context.lineWidth = 1.4;
            context.stroke();

            // Traveling light signal
            const pulse = (time + i * 0.17 + j * 0.09) % 1;

            const pulseX = particle.x + (other.x - particle.x) * pulse;

            const pulseY = particle.y + (other.y - particle.y) * pulse;

            context.beginPath();
            context.arc(pulseX, pulseY, 3, 0, Math.PI * 2);
            context.fillStyle = `rgba(100, 1000, 100, ${Math.min(opacity * 2.5, 1)})`;
            context.shadowBlur = 20;
            context.shadowColor = "#ff8c00";
            context.fill();
            context.shadowBlur = 0;
          }
        }
      });

      // Draw glowing particles
      particles.forEach((particle) => {
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);

        context.fillStyle = "#ffb347";
        context.shadowBlur = 22;
        context.shadowColor = "#ff7a18";
        context.fill();
        context.shadowBlur = 0;
      });

      animationFrame = requestAnimationFrame(animate);
    };

    resizeCanvas();

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", resizeCanvas);

    animate();

    return () => {
      cancelAnimationFrame(animationFrame);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-auto"
      aria-hidden="true"
    />
  );
}

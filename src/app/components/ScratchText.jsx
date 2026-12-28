"use client";

import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";

export default function ScratchText({ onReveal }) {
  const canvasRef = useRef(null);
  const onRevealRef = useRef(onReveal);

  useEffect(() => {
    onRevealRef.current = onReveal;
  }, [onReveal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const width = 320;
    const height = 70; // container height se match

    canvas.width = width;
    canvas.height = height;

    // ==========================
    // GOLD FOIL BACKGROUND
    // ==========================

    const drawLayer = () => {
      ctx.globalCompositeOperation = "source-over";

      const gradient = ctx.createLinearGradient(0, 0, width, height);

      gradient.addColorStop(0, "#EFAF24");
      gradient.addColorStop(0.15, "#EFAF24");
      gradient.addColorStop(0.35, "#EFAF24");
      gradient.addColorStop(0.55, "#EFAF24");
      gradient.addColorStop(0.75, "#EFAF24");
      gradient.addColorStop(1, "#EFAF24");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Metallic texture
      ctx.globalAlpha = 0.18;

      for (let i = 0; i < 5000; i++) {
        ctx.fillStyle =
          Math.random() > 0.5 ? "rgba(255,255,255,.9)" : "rgba(120,80,0,.8)";
        ctx.fillRect(Math.random() * width, Math.random() * height, 1, 1);
      }

      ctx.globalAlpha = 1;

      // Shine
      const shine = ctx.createLinearGradient(0, 0, width, 0);

      shine.addColorStop(0, "transparent");
      shine.addColorStop(0.45, "rgba(255,255,255,.15)");
      shine.addColorStop(0.5, "rgba(255,255,255,.55)");
      shine.addColorStop(0.55, "rgba(255,255,255,.15)");
      shine.addColorStop(1, "transparent");

      ctx.fillStyle = shine;
      ctx.fillRect(0, 0, width, height);

      // Border
      ctx.strokeStyle = "rgba(255,255,255,.25)";
      ctx.lineWidth = 1;
      ctx.strokeRect(0.5, 0.5, width - 1, height - 1);

      // Text
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 20px Georgia";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("✨ Scratch to Reveal ✨", width / 2, height / 2);

      ctx.globalCompositeOperation = "destination-out";
    };

    drawLayer();

    let drawing = false;
    let completed = false;
    let activePointerId = null;

    let lastX = 0;
    let lastY = 0;

    // ==========================
    // REALISTIC SCRATCH BRUSH
    // ==========================

    const scratch = (x, y) => {
      ctx.save();

      ctx.globalCompositeOperation = "destination-out";

      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 32;

      // Main scratch stroke
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(x, y);
      ctx.stroke();

      // Soft erase
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, 22);

      gradient.addColorStop(0, "rgba(0,0,0,1)");
      gradient.addColorStop(0.7, "rgba(0,0,0,.8)");
      gradient.addColorStop(1, "rgba(0,0,0,0)");

      ctx.fillStyle = gradient;

      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();

      // Random realistic chips
      for (let i = 0; i < 10; i++) {
        const rx = x + (Math.random() - 0.5) * 28;
        const ry = y + (Math.random() - 0.5) * 28;

        ctx.beginPath();
        ctx.arc(rx, ry, Math.random() * 4 + 1, 0, Math.PI * 2);
        ctx.fill();
      }

      // Tiny scratch lines
      for (let i = 0; i < 5; i++) {
        ctx.lineWidth = Math.random() * 2 + 1;

        ctx.beginPath();
        ctx.moveTo(
          x + (Math.random() - 0.5) * 20,
          y + (Math.random() - 0.5) * 20,
        );
        ctx.lineTo(
          x + (Math.random() - 0.5) * 35,
          y + (Math.random() - 0.5) * 35,
        );
        ctx.stroke();
      }

      lastX = x;
      lastY = y;

      ctx.restore();
    };

    // ==========================
    // AUTO REVEAL
    // ==========================

    const reveal = () => {
      if (completed) return;

      completed = true;

      console.log("REVEALED");
      onRevealRef.current?.(); // countdown show trigger

      confetti({
        particleCount: 300,
        spread: 100,
        startVelocity: 35,
        gravity: 0.8,
        scalar: 1,
        ticks: 250,
        origin: { x: 0.5, y: 0.5 },
        colors: [
          "#EFAF24",
          "#EFAF24",
          "#EFAF24",
          "#EFAF24",
          "#EFAF24",
          "#EFAF24",
           "#EFAF24",
          "#EFAF24",
          "#EFAF24",
        ],
      });

      setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 120,
          startVelocity: 18,
          gravity: 0.8,
          scalar: 0.6,
          origin: { x: 0.5, y: 0.5 },
          colors: ["#FFD700", "#FFF4B9", "#FFFFFF"],
        });
      }, 150);

      canvas.style.transition = "opacity .5s ease";
      canvas.style.opacity = "0";

      setTimeout(() => {
        ctx.clearRect(0, 0, width, height);
        canvas.style.display = "none";
      }, 500);
    };

    const checkScratch = () => {
      if (completed) return;

      const imageData = ctx.getImageData(0, 0, width, height);
      const pixels = imageData.data;

      let transparent = 0;

      for (let i = 3; i < pixels.length; i += 4) {
        if (pixels[i] === 0) transparent++;
      }

      const scratched = transparent / (width * height);

      // Reveal after 40%
      if (scratched > 0.4) {
        reveal();
      }
    };

    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = width / rect.width;
      const scaleY = height / rect.height;
      const point = e.touches && e.touches.length ? e.touches[0] : e;

      return {
        x: (point.clientX - rect.left) * scaleX,
        y: (point.clientY - rect.top) * scaleY,
      };
    };

    const start = (e) => {
      if (completed || !e.isPrimary) return;
      e.preventDefault();

      drawing = true;
      activePointerId = e.pointerId;
      canvas.setPointerCapture(e.pointerId);

      const pos = getPos(e);

      lastX = pos.x;
      lastY = pos.y;

      scratch(pos.x, pos.y);
      checkScratch();
    };

    const move = (e) => {
      if (!drawing || completed || e.pointerId !== activePointerId) return;

      e.preventDefault();

      const pos = getPos(e);

      scratch(pos.x, pos.y);
      checkScratch();
    };

    const end = (e) => {
      if (e.pointerId !== activePointerId) return;
      drawing = false;
      activePointerId = null;
    };

    canvas.addEventListener("pointerdown", start);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointercancel", end);

    return () => {
      canvas.removeEventListener("pointerdown", start);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", end);
      canvas.removeEventListener("pointercancel", end);
    };
  }, []);

  return (
    <div
      className="relative inline-block overflow-hidden rounded-full select-none mt-3"
      style={{
        width: "240px",
        height: "45px",
      }}
    >
      {/* Hidden Text */}
      <div
        className="absolute inset-0 flex items-center justify-center border bg-white rounded-full"
        style={{
          color: "#AF630E",
          fontFamily: "EB Garamond, serif",
          fontWeight: 600,
          fontSize: "20px",
          letterSpacing: ".5px",
          textShadow: "0 1px 6px rgba(255,215,0,.35)",
        }}
      >
        27<sup className="text-[14px] mr-2">th </sup>
        January 2027
      </div>

      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full cursor-pointer"
        style={{ touchAction: "none" }}
      />

      {/* Shine Animation */}
      <div className="absolute inset-0 pointer-events-none scratch-shine" />
    </div>
  );
}
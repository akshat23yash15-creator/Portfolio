import { useEffect } from "react";

export default function CursorTrail() {
  useEffect(() => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "999999";

    document.body.appendChild(canvas);

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const POINTS = 14;          
    const FOLLOW_FORCE = 0.4;   
    const DAMPING = 0.6;        

    const trail = Array.from({ length: POINTS }, () => ({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      vx: 0,
      vy: 0,
    }));

    let mouse = { x: trail[0].x, y: trail[0].y };
    let hue = 200; 

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener("mousemove", onMove);

    const update = () => {
      trail[0].vx += (mouse.x - trail[0].x) * FOLLOW_FORCE;
      trail[0].vy += (mouse.y - trail[0].y) * FOLLOW_FORCE;

      for (let i = 0; i < trail.length; i++) {
        const p = trail[i];

        p.vx *= DAMPING;
        p.vy *= DAMPING;
        p.x += p.vx;
        p.y += p.vy;

        if (i > 0) {
          const prev = trail[i - 1];
          p.x += (prev.x - p.x) * 0.45;
          p.y += (prev.y - p.y) * 0.45;
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const gradient = ctx.createLinearGradient(
        trail[0].x,
        trail[0].y,
        trail[trail.length - 1].x,
        trail[trail.length - 1].y
      );

      gradient.addColorStop(0, `hsl(${hue}, 100%, 60%)`);
      gradient.addColorStop(0.5, `hsl(${hue + 40}, 100%, 60%)`);
      gradient.addColorStop(1, `hsl(${hue + 80}, 100%, 60%)`);

      hue = (hue + 1) % 360;

      ctx.beginPath();
      ctx.moveTo(trail[0].x, trail[0].y);
      for (let i = 1; i < trail.length; i++) {
        ctx.lineTo(trail[i].x, trail[i].y);
      }

      ctx.strokeStyle = gradient;
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.shadowColor = "#1e6ef0";
      ctx.shadowBlur = 30;

      ctx.stroke();
    };

    const animate = () => {
      update();
      draw();
      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
      canvas.remove();
    };
  }, []);

  return null;
}

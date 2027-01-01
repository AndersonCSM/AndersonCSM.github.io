/* ==========================================================================
   Lightweight 2D Canvas Oscilloscope Telemetry — AndersonCSM.github.io
   Desenha clock digital estilo RV32I + sinal analógico sincronizado ao tema.
   ========================================================================== */

export function createTelemetryScope(canvas) {
  if (!canvas) {
    return { start() {}, stop() {}, refresh() {} };
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return { start() {}, stop() {}, refresh() {} };
  }

  let rafId = null;
  let running = false;
  let phase = 0;

  function readColors() {
    const styles = getComputedStyle(document.documentElement);
    return {
      bg: styles.getPropertyValue("--canvas-bg").trim() || "#050a0c",
      grid: styles.getPropertyValue("--canvas-grid").trim() || "rgba(34,211,238,0.12)",
      waveA: styles.getPropertyValue("--canvas-wave-a").trim() || "#f0b429",
      waveB: styles.getPropertyValue("--canvas-wave-b").trim() || "#22d3ee",
      accent: styles.getPropertyValue("--canvas-accent").trim() || "#39ff88"
    };
  }

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(260, Math.floor(rect.width || 420));
    const height = Math.max(110, Math.floor(rect.height || 126));

    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { width, height };
  }

  function drawFrame() {
    const { width, height } = resizeCanvas();
    const colors = readColors();

    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, width, height);

    // Technical oscilloscope grid
    ctx.strokeStyle = colors.grid;
    ctx.lineWidth = 1;
    const stepX = 32;
    const stepY = 24;

    ctx.beginPath();
    for (let x = 0; x <= width; x += stepX) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, height);
    }
    for (let y = 0; y <= height; y += stepY) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(width, y + 0.5);
    }
    ctx.stroke();

    // Channel A: Square digital clock trace (RV32I CLK)
    ctx.strokeStyle = colors.waveA;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    const clkTop = height * 0.2;
    const clkBot = height * 0.42;
    const period = 36;
    const shift = (phase * 28) % period;
    for (let x = 0; x <= width; x += 2) {
      const cycle = ((x + shift) % period) / period;
      const y = cycle < 0.5 ? clkTop : clkBot;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Channel B: Modulated sensor / PID signal trace (ESP32)
    ctx.strokeStyle = colors.waveB;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    const base = height * 0.72;
    for (let x = 0; x <= width; x += 2) {
      const t = x * 0.032 + phase * 1.9;
      const y = base + Math.sin(t) * 14 + Math.sin(t * 2.3) * 5;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Channel markers
    ctx.fillStyle = colors.accent;
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.fillText("CH1: RV32I_CLK", 10, 15);
    ctx.fillStyle = colors.waveB;
    ctx.fillText("CH2: ESP32_PID", 10, height - 9);
  }

  function loop() {
    if (!running) return;
    phase += 0.035;
    drawFrame();
    rafId = window.requestAnimationFrame(loop);
  }

  function start() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    drawFrame();
    if (reduced || document.hidden || running) return;
    running = true;
    rafId = window.requestAnimationFrame(loop);
  }

  function stop() {
    running = false;
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function refresh() {
    drawFrame();
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stop();
    } else if (canvas.offsetParent !== null) {
      start();
    }
  });

  window.addEventListener("resize", () => {
    if (canvas.offsetParent !== null) {
      drawFrame();
    }
  });

  return { start, stop, refresh };
}

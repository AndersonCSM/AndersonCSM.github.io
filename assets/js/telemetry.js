/* ==========================================================================
   Engineering Signal Monitor — AndersonCSM.github.io v3.0
   Tres modos uteis: RV32I CLK/ALU, resposta ao degrau PID e convergencia ML.
   ========================================================================== */

const VALID_MODES = ["rv32i", "pid", "ml"];

export function createTelemetryScope(canvas, options = {}) {
  if (!canvas) {
    return { start() {}, stop() {}, refresh() {}, setMode() {}, getMode: () => "rv32i" };
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return { start() {}, stop() {}, refresh() {}, setMode() {}, getMode: () => "rv32i" };
  }

  let mode = VALID_MODES.includes(options.initialMode) ? options.initialMode : "rv32i";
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
      accent: styles.getPropertyValue("--canvas-accent").trim() || "#39ff88",
      muted: styles.getPropertyValue("--text-muted").trim() || "#6d858a"
    };
  }

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(260, Math.floor(rect.width || 680));
    const height = Math.max(150, Math.floor(rect.height || 180));

    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { width, height };
  }

  function drawGrid(width, height, colors) {
    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = colors.grid;
    ctx.lineWidth = 1;
    const stepX = 44;
    const stepY = 28;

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
  }

  function drawSquareWave(width, colors, topY, botY, period, shift, duty, stroke, pattern) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    let prevY = null;
    for (let x = 0; x <= width; x += 2) {
      const idx = Math.floor((x + shift) / period);
      const frac = ((x + shift) % period) / period;
      const enabled = pattern ? pattern[((idx % pattern.length) + pattern.length) % pattern.length] : true;
      const y = enabled && frac < duty ? topY : botY;
      if (x === 0) {
        ctx.moveTo(x, y);
      } else {
        if (prevY !== y) ctx.lineTo(x, prevY);
        ctx.lineTo(x, y);
      }
      prevY = y;
    }
    ctx.stroke();
  }

  function drawRv32i(width, height, colors) {
    const shift = phase * 34;
    const period = 64;

    drawSquareWave(width, colors, height * 0.16, height * 0.30, period, shift, 0.5, colors.waveA, null);
    drawSquareWave(width, colors, height * 0.42, height * 0.56, period, shift, 0.85, colors.waveB, [1, 0, 1, 1, 0, 1, 0, 1]);
    drawSquareWave(width, colors, height * 0.68, height * 0.82, period, shift, 0.42, colors.accent, [1, 0, 0, 1, 1, 0, 1, 0]);

    ctx.font = '600 10.5px "JetBrains Mono", monospace';
    ctx.fillStyle = colors.waveA;
    ctx.fillText("CH1: RV32I_CLK (50% DUTY)", 12, height * 0.14);
    ctx.fillStyle = colors.waveB;
    ctx.fillText("CH2: ALU_EN (DECODE/EXEC)", 12, height * 0.40);
    ctx.fillStyle = colors.accent;
    ctx.fillText("CH3: REG_WR (WRITEBACK)", 12, height * 0.66);
  }

  function drawPid(width, height, colors) {
    const padX = 28;
    const padTop = 30;
    const padBot = 28;
    const plotW = width - padX * 2;
    const plotH = height - padTop - padBot;

    const baselineY = padTop + plotH * 0.92;
    const setpointY = padTop + plotH * 0.28;

    // Reference setpoint dashed line
    ctx.save();
    ctx.setLineDash([6, 5]);
    ctx.strokeStyle = colors.waveA;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(padX, setpointY);
    ctx.lineTo(width - padX, setpointY);
    ctx.stroke();
    ctx.restore();

    // Animated disturbance pulse marker
    const sweepX = padX + ((phase * 48) % plotW);
    const omega = 5.6;
    const zeta = 0.34;
    const wd = omega * Math.sqrt(1 - zeta * zeta);

    // Damped second-order step response
    ctx.strokeStyle = colors.waveB;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i <= plotW; i += 2) {
      const t = (i / plotW) * 3.8;
      const env = Math.exp(-zeta * omega * t);
      const yNorm = 1 - env * (Math.cos(wd * t) + (zeta / Math.sqrt(1 - zeta * zeta)) * Math.sin(wd * t));
      const x = padX + i;
      const y = baselineY - yNorm * (baselineY - setpointY);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Live cursor on the response curve
    const tCur = ((sweepX - padX) / plotW) * 3.8;
    const envCur = Math.exp(-zeta * omega * tCur);
    const yNormCur = 1 - envCur * (Math.cos(wd * tCur) + (zeta / Math.sqrt(1 - zeta * zeta)) * Math.sin(wd * tCur));
    const curY = baselineY - yNormCur * (baselineY - setpointY);

    ctx.strokeStyle = colors.accent;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(sweepX, padTop);
    ctx.lineTo(sweepX, height - padBot);
    ctx.stroke();

    ctx.fillStyle = colors.accent;
    ctx.beginPath();
    ctx.arc(sweepX, curY, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '600 10.5px "JetBrains Mono", monospace';
    ctx.fillStyle = colors.waveA;
    ctx.fillText("REF: SETPOINT (1.0)", padX, setpointY - 7);
    ctx.fillStyle = colors.waveB;
    ctx.fillText("ESP32_PID: STEP RESPONSE (ZETA=0.34)", padX, 17);
    ctx.fillStyle = colors.accent;
    ctx.fillText(`t=${tCur.toFixed(2)}s  y=${yNormCur.toFixed(2)}`, Math.max(padX, width - 165), height - 10);
  }

  function drawMl(width, height, colors) {
    const padX = 28;
    const padTop = 30;
    const padBot = 28;
    const plotW = width - padX * 2;
    const plotH = height - padTop - padBot;

    const epochs = 50;
    const activeEpoch = Math.floor(((phase * 6) % epochs) + 1);

    // Axes
    ctx.strokeStyle = colors.muted;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(padX, padTop);
    ctx.lineTo(padX, height - padBot);
    ctx.lineTo(width - padX, height - padBot);
    ctx.stroke();

    // Train loss curve
    ctx.strokeStyle = colors.accent;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    for (let e = 0; e <= epochs; e++) {
      const ratio = e / epochs;
      const loss = 0.08 + 0.9 * Math.exp(-ratio * 4.4);
      const x = padX + ratio * plotW;
      const y = height - padBot - loss * plotH;
      if (e === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Validation loss curve
    ctx.strokeStyle = colors.waveA;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    for (let e = 0; e <= epochs; e++) {
      const ratio = e / epochs;
      const ripple = Math.sin(e * 0.65) * 0.022 * Math.exp(-ratio * 1.4);
      const loss = 0.14 + 0.84 * Math.exp(-ratio * 3.5) + ripple;
      const x = padX + ratio * plotW;
      const y = height - padBot - Math.min(1, Math.max(0.02, loss)) * plotH;
      if (e === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Epoch cursor
    const curRatio = activeEpoch / epochs;
    const curX = padX + curRatio * plotW;
    const curTrain = 0.08 + 0.9 * Math.exp(-curRatio * 4.4);
    const curVal = 0.14 + 0.84 * Math.exp(-curRatio * 3.5);

    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = colors.waveB;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(curX, padTop);
    ctx.lineTo(curX, height - padBot);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = colors.accent;
    ctx.beginPath();
    ctx.arc(curX, height - padBot - curTrain * plotH, 3.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = colors.waveA;
    ctx.beginPath();
    ctx.arc(curX, height - padBot - curVal * plotH, 3.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '600 10.5px "JetBrains Mono", monospace';
    ctx.fillStyle = colors.accent;
    ctx.fillText("TRAIN_LOSS", padX + 8, 17);
    ctx.fillStyle = colors.waveA;
    ctx.fillText("VAL_LOSS", padX + 100, 17);
    ctx.fillStyle = colors.waveB;
    ctx.fillText(`EPOCH ${String(activeEpoch).padStart(2, "0")}/${epochs}  TR=${curTrain.toFixed(2)}  VL=${curVal.toFixed(2)}`, Math.max(padX, width - 255), height - 10);
  }

  function drawFrame() {
    const { width, height } = resizeCanvas();
    const colors = readColors();
    drawGrid(width, height, colors);

    if (mode === "pid") {
      drawPid(width, height, colors);
    } else if (mode === "ml") {
      drawMl(width, height, colors);
    } else {
      drawRv32i(width, height, colors);
    }
  }

  function loop() {
    if (!running) return;
    phase += 0.032;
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

  function setMode(nextMode) {
    if (!VALID_MODES.includes(nextMode)) return;
    mode = nextMode;
    drawFrame();
  }

  function getMode() {
    return mode;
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

  return { start, stop, refresh, setMode, getMode };
}

/* ==========================================================================
   Multi-Instance Embedded Telemetry Manager — AndersonCSM.github.io v0.7
   Loop RAF compartilhado (~30 FPS com deltaMs), ResizeObserver sem layout
   thrashing, cache de paleta CSS e suporte ao top-layer de dialogos para os
   6 modos: rv32i, pid, ml, data, cloud e systems.
   ========================================================================== */

const VALID_MODES = ["rv32i", "pid", "ml", "data", "cloud", "systems"];
const FRAME_INTERVAL_MS = 33;
const PHASE_RATE_PER_SEC = 1.92;

function readColors() {
  const styles = getComputedStyle(document.documentElement);
  return {
    bg: styles.getPropertyValue("--canvas-bg").trim() || "#050a0c",
    grid: styles.getPropertyValue("--canvas-grid").trim() || "rgba(34,211,238,0.12)",
    waveA: styles.getPropertyValue("--canvas-wave-a").trim() || "#f0b429",
    waveB: styles.getPropertyValue("--canvas-wave-b").trim() || "#22d3ee",
    accent: styles.getPropertyValue("--canvas-accent").trim() || "#39ff88",
    alert: styles.getPropertyValue("--accent-alert").trim() || "#ff4d5a",
    muted: styles.getPropertyValue("--text-muted").trim() || "#6d858a"
  };
}

function isEntryRendered(entry) {
  return Boolean(entry && entry.canvas && entry.canvas.isConnected && entry.width > 0 && entry.height > 0);
}

function isCanvasInViewport(canvas) {
  if (!canvas || !canvas.isConnected) return false;
  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return false;
  return (
    rect.bottom > 0 &&
    rect.top < window.innerHeight &&
    rect.right > 0 &&
    rect.left < window.innerWidth
  );
}

function syncEntrySizeFromRect(entry) {
  if (!entry || !entry.canvas || !entry.canvas.isConnected) return false;
  const rect = entry.canvas.getBoundingClientRect();
  entry.width = Math.max(0, Math.floor(rect.width));
  entry.height = Math.max(0, Math.floor(rect.height));
  return entry.width > 0 && entry.height > 0;
}

function resizeCanvas(canvas, ctx, cachedWidth, cachedHeight) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.max(200, Math.floor(cachedWidth || 320));
  const height = Math.max(76, Math.floor(cachedHeight || 92));

  const targetW = Math.floor(width * dpr);
  const targetH = Math.floor(height * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { width, height };
}

function drawGrid(ctx, width, height, colors) {
  ctx.fillStyle = colors.bg;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = colors.grid;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x <= width; x += 36) {
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, height);
  }
  for (let y = 0; y <= height; y += 22) {
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(width, y + 0.5);
  }
  ctx.stroke();
}

function drawBlock(ctx, x, y, w, h, label, strokeColor, fillColor, textColor, fontSize = 8) {
  ctx.fillStyle = fillColor;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.1;
  ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);

  ctx.font = `700 ${fontSize}px "JetBrains Mono", monospace`;
  ctx.fillStyle = textColor;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x + w / 2, y + h / 2 + 0.5);
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}

function drawChamferBlock(ctx, x, y, w, h, cut, label, strokeColor, fillColor, textColor, ledColor, fontSize = 8) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w - cut, y);
  ctx.lineTo(x + w, y + cut);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x + cut, y + h);
  ctx.lineTo(x, y + h - cut);
  ctx.closePath();

  ctx.fillStyle = fillColor;
  ctx.fill();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.25;
  ctx.stroke();

  if (ledColor) {
    const ledSize = Math.max(2.5, Math.min(4, h * 0.11));
    ctx.fillStyle = ledColor;
    ctx.fillRect(x + 4, y + 4, ledSize, ledSize);
  }

  ctx.font = `700 ${fontSize}px "JetBrains Mono", monospace`;
  ctx.fillStyle = textColor;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x + w / 2, y + h / 2 + 0.5);
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}

function drawArrowHead(ctx, x, y, size, color, angle = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-size, -size * 0.65);
  ctx.lineTo(-size, size * 0.65);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawPulseOnPath(ctx, points, t, color, radius = 2.6) {
  if (points.length < 2) return;
  let totalLen = 0;
  const segLens = [];
  for (let i = 0; i < points.length - 1; i += 1) {
    const dx = points[i + 1][0] - points[i][0];
    const dy = points[i + 1][1] - points[i][1];
    const len = Math.hypot(dx, dy);
    segLens.push(len);
    totalLen += len;
  }
  if (totalLen === 0) return;

  let dist = Math.max(0, Math.min(1, t)) * totalLen;
  let px = points[0][0];
  let py = points[0][1];
  for (let i = 0; i < segLens.length; i += 1) {
    if (dist <= segLens[i] || i === segLens.length - 1) {
      const ratio = segLens[i] > 0 ? dist / segLens[i] : 0;
      px = points[i][0] + (points[i + 1][0] - points[i][0]) * ratio;
      py = points[i][1] + (points[i + 1][1] - points[i][1]) * ratio;
      break;
    }
    dist -= segLens[i];
  }

  ctx.save();
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 6;
  ctx.beginPath();
  ctx.arc(px, py, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawRv32i(ctx, width, height, colors, phase) {
  const labelPx = height >= 140 ? 11 : 9;
  const nodePx = height >= 140 ? 9.5 : 7.5;
  const stages = ["IF", "ID", "EX", "MEM", "WB"];
  const instructions = [
    "ADD x3,x1,x2",
    "LW x5,0(x1)",
    "SUB x4,x3,x2"
  ];
  const speed = 0.22;
  const rawStep = phase * speed;
  const stageIdx = Math.floor(rawStep) % stages.length;
  const t = rawStep % 1;
  const stage = stages[stageIdx];
  const instr = instructions[Math.floor(rawStep / stages.length) % instructions.length];

  const activeByStage = {
    IF: ["PC", "IMEM"],
    ID: ["IMEM", "CTRL", "REG"],
    EX: ["REG", "ALU", "CTRL"],
    MEM: ["ALU", "MEM"],
    WB: ["MEM", "REG"]
  };
  const activeSet = new Set(activeByStage[stage]);

  const topY = height >= 140 ? 28 : 18;
  const botMargin = Math.max(12, height * 0.12);
  const usableH = height - topY - botMargin;
  const boxH = Math.max(20, Math.min(38, usableH * 0.34));
  const rowTopY = topY + usableH * 0.05;
  const rowBotY = topY + usableH - boxH - usableH * 0.04;

  const padX = Math.max(12, width * 0.035);
  const gap = Math.max(10, width * 0.032);
  const spanW = width - padX * 2;
  const unitW = (spanW - gap * 4) / 5;
  const boxW = Math.max(30, Math.min(72, unitW));
  const stepX = (spanW - boxW) / 4;

  const blocks = {
    PC: { x: padX, y: rowBotY, w: boxW, h: boxH, label: "PC" },
    IMEM: { x: padX + stepX, y: rowBotY, w: boxW, h: boxH, label: "IMEM" },
    CTRL: { x: padX + stepX * 2, y: rowTopY, w: boxW, h: boxH, label: "CTRL" },
    REG: { x: padX + stepX * 2, y: rowBotY, w: boxW, h: boxH, label: "REG" },
    ALU: { x: padX + stepX * 3, y: rowBotY, w: boxW, h: boxH, label: "ALU" },
    MEM: { x: padX + stepX * 4, y: rowBotY, w: boxW, h: boxH, label: "MEM" }
  };

  const midY = rowBotY + boxH / 2;
  const wbY = Math.min(height - 5, rowBotY + boxH + Math.max(7, usableH * 0.12));

  const buses = [
    { name: "IF", pts: [[blocks.PC.x + boxW, midY], [blocks.IMEM.x, midY]], color: colors.waveB },
    { name: "ID_CTRL", pts: [[blocks.IMEM.x + boxW / 2, blocks.IMEM.y], [blocks.IMEM.x + boxW / 2, rowTopY + boxH / 2], [blocks.CTRL.x, rowTopY + boxH / 2]], color: colors.waveA },
    { name: "ID_REG", pts: [[blocks.IMEM.x + boxW, midY], [blocks.REG.x, midY]], color: colors.waveB },
    { name: "CTRL_ALU", pts: [[blocks.CTRL.x + boxW, rowTopY + boxH / 2], [blocks.ALU.x + boxW / 2, rowTopY + boxH / 2], [blocks.ALU.x + boxW / 2, blocks.ALU.y]], color: colors.waveA },
    { name: "EX_OP", pts: [[blocks.REG.x + boxW, midY], [blocks.ALU.x, midY]], color: colors.waveB },
    { name: "MEM_ADDR", pts: [[blocks.ALU.x + boxW, midY], [blocks.MEM.x, midY]], color: colors.waveB },
    { name: "WB_RET", pts: [[blocks.MEM.x + boxW / 2, blocks.MEM.y + boxH], [blocks.MEM.x + boxW / 2, wbY], [blocks.REG.x + boxW / 2, wbY], [blocks.REG.x + boxW / 2, blocks.REG.y + boxH]], color: colors.accent }
  ];

  buses.forEach((bus) => {
    ctx.strokeStyle = "rgba(162, 184, 188, 0.28)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    bus.pts.forEach((pt, idx) => {
      if (idx === 0) ctx.moveTo(pt[0], pt[1]);
      else ctx.lineTo(pt[0], pt[1]);
    });
    ctx.stroke();
  });

  const stageBuses = {
    IF: ["IF"],
    ID: ["ID_CTRL", "ID_REG"],
    EX: ["CTRL_ALU", "EX_OP"],
    MEM: ["MEM_ADDR"],
    WB: ["WB_RET"]
  };

  const activeBusNames = new Set(stageBuses[stage]);
  buses.forEach((bus) => {
    if (!activeBusNames.has(bus.name)) return;
    ctx.strokeStyle = bus.color;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    bus.pts.forEach((pt, idx) => {
      if (idx === 0) ctx.moveTo(pt[0], pt[1]);
      else ctx.lineTo(pt[0], pt[1]);
    });
    ctx.stroke();
    drawPulseOnPath(ctx, bus.pts, t, bus.color, height >= 140 ? 3.2 : 2.7);
  });

  const blockFont = Math.max(nodePx, Math.min(11, Math.floor(boxW / 5.1)));
  Object.entries(blocks).forEach(([key, b]) => {
    const isActive = activeSet.has(key);
    const stroke = isActive ? (key === "CTRL" ? colors.waveA : key === "MEM" || stage === "WB" ? colors.accent : colors.waveB) : "rgba(162, 184, 188, 0.38)";
    const fill = isActive ? (key === "CTRL" ? "rgba(240, 180, 41, 0.20)" : stage === "WB" ? "rgba(57, 255, 136, 0.16)" : "rgba(34, 211, 238, 0.18)") : "rgba(14, 21, 25, 0.88)";
    const text = isActive ? "#e8f1ef" : colors.muted;
    drawBlock(ctx, b.x, b.y, b.w, b.h, b.label, stroke, fill, text, blockFont);
  });

  const headerBaseline = height >= 140 ? 15 : 12;
  ctx.font = `600 ${labelPx}px "JetBrains Mono", monospace`;
  ctx.fillStyle = colors.waveA;
  ctx.fillText(instr, 10, headerBaseline);
  ctx.fillStyle = stage === "WB" ? colors.accent : colors.waveB;
  ctx.textAlign = "right";
  ctx.fillText(`[${stage}]`, width - 10, headerBaseline);
  ctx.textAlign = "left";
}

function drawPid(ctx, width, height, colors, phase) {
  const labelPx = height >= 140 ? 11 : 9;
  const padX = 14;
  const padTop = height >= 140 ? 24 : 18;
  const padBot = 16;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBot;

  const baselineY = padTop + plotH * 0.92;
  const setpointY = padTop + plotH * 0.28;

  ctx.save();
  ctx.setLineDash([5, 4]);
  ctx.strokeStyle = colors.waveA;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(padX, setpointY);
  ctx.lineTo(width - padX, setpointY);
  ctx.stroke();
  ctx.restore();

  const omega = 5.6;
  const zeta = 0.34;
  const wd = omega * Math.sqrt(1 - zeta * zeta);

  ctx.strokeStyle = colors.waveB;
  ctx.lineWidth = 2;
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

  const sweepX = padX + ((phase * 42) % plotW);
  const tCur = ((sweepX - padX) / plotW) * 3.8;
  const envCur = Math.exp(-zeta * omega * tCur);
  const yNormCur = 1 - envCur * (Math.cos(wd * tCur) + (zeta / Math.sqrt(1 - zeta * zeta)) * Math.sin(wd * tCur));
  const curY = baselineY - yNormCur * (baselineY - setpointY);

  ctx.fillStyle = colors.accent;
  ctx.beginPath();
  ctx.arc(sweepX, curY, height >= 140 ? 4 : 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = `600 ${labelPx}px "JetBrains Mono", monospace`;
  ctx.fillStyle = colors.waveA;
  ctx.fillText("REF=1.0", padX, setpointY - 5);
  ctx.fillStyle = colors.accent;
  ctx.textAlign = "right";
  ctx.fillText(`y=${yNormCur.toFixed(2)}`, width - padX, height - 6);
  ctx.textAlign = "left";
}

function drawMl(ctx, width, height, colors, phase) {
  const labelPx = height >= 140 ? 11 : 9;
  const padX = 14;
  const padTop = height >= 140 ? 24 : 18;
  const padBot = 14;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBot;
  const epochs = 50;
  const activeEpoch = Math.floor(((phase * 7) % epochs) + 1);

  ctx.strokeStyle = colors.muted;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padX, padTop);
  ctx.lineTo(padX, height - padBot);
  ctx.lineTo(width - padX, height - padBot);
  ctx.stroke();

  ctx.strokeStyle = colors.accent;
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  for (let e = 0; e <= epochs; e += 1) {
    const ratio = e / epochs;
    const loss = 0.08 + 0.9 * Math.exp(-ratio * 4.4);
    const x = padX + ratio * plotW;
    const y = height - padBot - loss * plotH;
    if (e === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  ctx.strokeStyle = colors.waveA;
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  for (let e = 0; e <= epochs; e += 1) {
    const ratio = e / epochs;
    const ripple = Math.sin(e * 0.65) * 0.025 * Math.exp(-ratio * 1.4);
    const loss = 0.14 + 0.84 * Math.exp(-ratio * 3.5) + ripple;
    const x = padX + ratio * plotW;
    const y = height - padBot - Math.min(1, Math.max(0.02, loss)) * plotH;
    if (e === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  const curRatio = activeEpoch / epochs;
  const curX = padX + curRatio * plotW;
  const curTrain = 0.08 + 0.9 * Math.exp(-curRatio * 4.4);
  const curVal = 0.14 + 0.84 * Math.exp(-curRatio * 3.5);

  ctx.fillStyle = colors.accent;
  ctx.beginPath();
  ctx.arc(curX, height - padBot - curTrain * plotH, height >= 140 ? 3.8 : 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = colors.waveA;
  ctx.beginPath();
  ctx.arc(curX, height - padBot - curVal * plotH, height >= 140 ? 3.8 : 3, 0, Math.PI * 2);
  ctx.fill();

  const headerBaseline = height >= 140 ? 15 : 12;
  ctx.font = `600 ${labelPx}px "JetBrains Mono", monospace`;
  ctx.fillStyle = colors.accent;
  ctx.fillText("TRAIN", padX + 4, headerBaseline);
  ctx.fillStyle = colors.waveA;
  ctx.fillText("VAL", padX + (height >= 140 ? 54 : 44), headerBaseline);
  ctx.fillStyle = colors.waveB;
  ctx.textAlign = "right";
  ctx.fillText(`EP ${String(activeEpoch).padStart(2, "0")}`, width - padX, headerBaseline);
  ctx.textAlign = "left";
}

function drawData(ctx, width, height, colors, phase) {
  const labelPx = height >= 140 ? 11 : 9;
  const nodePx = height >= 140 ? 9.5 : 7.5;
  const headerBaseline = height >= 140 ? 15 : 12;

  const padX = 12;
  const padTop = height >= 140 ? 26 : 20;
  const padBot = 12;
  const pipeW = Math.floor((width - padX * 2) * 0.48);
  const dashX = padX + pipeW + 12;
  const dashW = Math.max(84, width - padX - dashX);
  const zoneH = Math.max(46, height - padTop - padBot);

  // Master synchronized cycle
  const rawCycle = phase * 0.14;
  const cycleIdx = Math.floor(rawCycle);
  const cycle = rawCycle % 1;
  const stage = cycle < 1 / 3 ? 0 : cycle < 2 / 3 ? 1 : 2;
  const stageT = (cycle * 3) % 1;
  const ease = stageT * stageT * (3 - 2 * stageT);

  // Left zone: Cyclic ACQUIRE -> PROCESS -> SELL chamfered pipeline
  const boxGap = Math.max(10, Math.floor(pipeW * 0.065));
  const boxW = Math.max(32, Math.floor((pipeW - boxGap * 2) / 3));
  const boxH = Math.max(24, Math.min(44, zoneH * 0.42));
  const boxY = padTop + (zoneH - boxH) * 0.36;
  const midY = boxY + boxH / 2;
  const cut = Math.max(5, Math.min(9, Math.floor(boxH * 0.24)));

  const stageSpecs = [
    {
      label: boxW < 44 ? "ACQ" : "ACQUIRE",
      activeColor: colors.alert,
      activeFill: "rgba(255, 77, 90, 0.22)"
    },
    {
      label: boxW < 44 ? "PROC" : "PROCESS",
      activeColor: colors.waveB,
      activeFill: "rgba(34, 211, 238, 0.22)"
    },
    {
      label: "SELL",
      activeColor: colors.accent,
      activeFill: "rgba(57, 255, 136, 0.22)"
    }
  ];

  const nodes = stageSpecs.map((spec, idx) => ({
    x: padX + idx * (boxW + boxGap),
    spec
  }));

  const retY = Math.min(padTop + zoneH - 5, boxY + boxH + Math.max(10, zoneH * 0.22));
  const seg1 = [
    [nodes[0].x + boxW, midY],
    [nodes[1].x, midY]
  ];
  const seg2 = [
    [nodes[1].x + boxW, midY],
    [nodes[2].x, midY]
  ];
  const seg3 = [
    [nodes[2].x + boxW / 2, boxY + boxH],
    [nodes[2].x + boxW / 2, retY],
    [nodes[0].x + boxW / 2, retY],
    [nodes[0].x + boxW / 2, boxY + boxH]
  ];

  [
    { seg: seg1, color: stage === 0 ? colors.alert : colors.waveB, angle: 0 },
    { seg: seg2, color: stage === 2 ? colors.accent : colors.waveB, angle: 0 },
    { seg: seg3, color: stage === 2 && stageT > 0.45 ? colors.accent : "rgba(162, 184, 188, 0.48)", angle: -Math.PI / 2 }
  ].forEach(({ seg, color, angle }) => {
    ctx.strokeStyle = seg === seg3 && stage === 2 && stageT > 0.45 ? colors.accent : "rgba(162, 184, 188, 0.36)";
    ctx.lineWidth = seg === seg3 && stage === 2 && stageT > 0.45 ? 1.6 : 1.35;
    ctx.beginPath();
    seg.forEach((pt, idx) => {
      if (idx === 0) ctx.moveTo(pt[0], pt[1]);
      else ctx.lineTo(pt[0], pt[1]);
    });
    ctx.stroke();
    const end = seg[seg.length - 1];
    drawArrowHead(ctx, end[0], end[1], 4.5, color, angle);
  });

  if (stage === 0) {
    drawPulseOnPath(ctx, seg1, ease, colors.alert, height >= 140 ? 3.2 : 2.6);
  } else if (stage === 1) {
    drawPulseOnPath(ctx, seg1, stageT, colors.waveB, height >= 140 ? 3.0 : 2.4);
    drawPulseOnPath(ctx, seg2, stageT, colors.waveB, height >= 140 ? 3.0 : 2.4);
  } else if (stageT <= 0.45) {
    const localT = stageT / 0.45;
    const localEase = localT * localT * (3 - 2 * localT);
    drawPulseOnPath(ctx, seg2, localEase, colors.accent, height >= 140 ? 3.2 : 2.6);
  } else {
    const retT = (stageT - 0.45) / 0.55;
    drawPulseOnPath(ctx, seg3, retT, colors.accent, height >= 140 ? 3.2 : 2.6);
  }

  const blockFont = Math.max(7, Math.min(nodePx, Math.floor(boxW / (boxW < 44 ? 3.6 : 5.4))));
  nodes.forEach((node, idx) => {
    const hot = idx === stage;
    const stroke = hot ? node.spec.activeColor : "rgba(162, 184, 188, 0.38)";
    const fill = hot ? node.spec.activeFill : "rgba(14, 21, 25, 0.90)";
    const text = hot ? "#e8f1ef" : colors.muted;
    const led = hot ? node.spec.activeColor : "rgba(109, 133, 138, 0.45)";
    drawChamferBlock(ctx, node.x, boxY, boxW, boxH, cut, node.spec.label, stroke, fill, text, led, blockFont);
  });

  // Right zone: synchronized BI / Cashflow KPI bar chart
  ctx.fillStyle = "rgba(14, 21, 25, 0.72)";
  ctx.fillRect(dashX, padTop, dashW, zoneH);
  ctx.strokeStyle = "rgba(162, 184, 188, 0.28)";
  ctx.lineWidth = 1;
  ctx.strokeRect(dashX + 0.5, padTop + 0.5, dashW - 1, zoneH - 1);

  const barCount = 6;
  const innerPad = height >= 140 ? 10 : 6;
  const innerW = dashW - innerPad * 2;
  const innerH = zoneH - innerPad * 2;
  const step = innerW / barCount;
  const barW = Math.max(5, step * 0.56);
  const trendPts = [];
  const baseBottomY = padTop + zoneH - innerPad;

  // Baseline rule
  ctx.strokeStyle = "rgba(162, 184, 188, 0.22)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(dashX + innerPad, baseBottomY + 0.5);
  ctx.lineTo(dashX + dashW - innerPad, baseBottomY + 0.5);
  ctx.stroke();

  const baseVal = 0.48 + 0.16 * Math.sin(cycleIdx * 1.3);
  const lowVal = Math.max(0.16, baseVal - 0.30);
  const highVal = Math.min(0.92, baseVal + 0.26);

  let activeBarVal = baseVal;
  let activeColor = colors.waveB;
  let activeFill = "rgba(34, 211, 238, 0.30)";
  let statusReadout = "PROC // ETL";
  let statusColor = colors.waveB;

  if (stage === 0) {
    activeBarVal = baseVal - 0.30 * ease;
    activeColor = colors.alert;
    activeFill = "rgba(255, 77, 90, 0.32)";
    statusReadout = `BUY // CASH -${Math.round(4 + 14 * ease)}%`;
    statusColor = colors.alert;
  } else if (stage === 1) {
    const ripple = Math.sin(stageT * Math.PI * 2) * 0.015;
    activeBarVal = Math.max(0.14, lowVal + ripple);
    activeColor = colors.waveB;
    activeFill = "rgba(34, 211, 238, 0.32)";
    statusReadout = "PROC // ETL";
    statusColor = colors.waveB;
  } else {
    activeBarVal = lowVal + (highVal - lowVal) * ease;
    activeColor = colors.accent;
    activeFill = "rgba(57, 255, 136, 0.34)";
    statusReadout = `SELL // CASH +${Math.round(6 + 22 * ease)}%`;
    statusColor = colors.accent;
  }

  for (let i = 0; i < barCount; i += 1) {
    let val;
    let barStroke;
    let barFill;

    if (i < barCount - 1) {
      val = 0.34 + 0.42 * (0.5 + 0.5 * Math.sin((cycleIdx - (5 - i)) * 1.65 + i * 0.85));
      barStroke = i % 2 === 0 ? colors.waveB : colors.waveA;
      barFill = i % 2 === 0 ? "rgba(34, 211, 238, 0.24)" : "rgba(240, 180, 41, 0.20)";
    } else {
      val = activeBarVal;
      barStroke = activeColor;
      barFill = activeFill;
    }

    const clamped = Math.min(0.92, Math.max(0.14, val));
    const h = clamped * innerH;
    const x = dashX + innerPad + i * step + (step - barW) / 2;
    const y = baseBottomY - h;

    ctx.fillStyle = barFill;
    ctx.fillRect(x, y, barW, h);
    ctx.fillStyle = barStroke;
    ctx.fillRect(x, y, barW, 2.5);
    trendPts.push([x + barW / 2, Math.max(padTop + innerPad + 2, y - 4)]);
  }

  ctx.strokeStyle = colors.waveA;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  trendPts.forEach((pt, idx) => {
    if (idx === 0) ctx.moveTo(pt[0], pt[1]);
    else ctx.lineTo(pt[0], pt[1]);
  });
  ctx.stroke();

  trendPts.forEach((pt, idx) => {
    ctx.fillStyle = idx === trendPts.length - 1 ? activeColor : colors.waveA;
    ctx.beginPath();
    ctx.arc(pt[0], pt[1], idx === trendPts.length - 1 ? 2.8 : 1.9, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.font = `600 ${labelPx}px "JetBrains Mono", monospace`;
  ctx.fillStyle = colors.waveB;
  ctx.fillText("DATA CYCLE // BI KPI", padX, headerBaseline);
  ctx.fillStyle = statusColor;
  ctx.textAlign = "right";
  ctx.fillText(statusReadout, width - padX, headerBaseline);
  ctx.textAlign = "left";
}

function drawCloud(ctx, width, height, colors, phase) {
  const labelPx = height >= 140 ? 11 : 9;
  const nodePx = height >= 140 ? 9.5 : 7.5;
  const headerBaseline = height >= 140 ? 15 : 12;

  const padX = Math.max(26, width * 0.085);
  const topY = Math.max(26, height * 0.28);
  const botY = Math.max(topY + 26, height - Math.max(18, height * 0.19));
  const midY = (topY + botY) / 2;

  const usableW = width - padX * 2;
  const nodes = {
    CLIENT: { x: padX, y: midY, label: "CLIENT", color: colors.waveB },
    GATEWAY: { x: padX + usableW * 0.30, y: midY, label: "GATEWAY", color: colors.waveA },
    SVCA: { x: padX + usableW * 0.66, y: topY, label: "SVC-A", color: colors.waveB },
    SVCB: { x: padX + usableW * 0.66, y: botY, label: "SVC-B", color: colors.accent },
    DB: { x: padX + usableW, y: midY, label: "DB", color: colors.accent }
  };

  const links = [
    ["CLIENT", "GATEWAY"],
    ["GATEWAY", "SVCA"],
    ["GATEWAY", "SVCB"],
    ["SVCA", "DB"],
    ["SVCB", "DB"]
  ];

  links.forEach(([aKey, bKey]) => {
    const a = nodes[aKey];
    const b = nodes[bKey];
    ctx.strokeStyle = "rgba(162, 184, 188, 0.32)";
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  });

  const pulseNodes = new Set();
  const packetDefs = [
    { from: "CLIENT", to: "GATEWAY", offset: 0.0, speed: 0.16, color: colors.waveB },
    { from: "GATEWAY", to: "SVCA", offset: 0.35, speed: 0.16, color: colors.waveB },
    { from: "SVCA", to: "DB", offset: 0.7, speed: 0.16, color: colors.waveB },
    { from: "DB", to: "SVCB", offset: 0.2, speed: 0.15, color: colors.accent },
    { from: "SVCB", to: "GATEWAY", offset: 0.55, speed: 0.15, color: colors.waveA },
    { from: "GATEWAY", to: "CLIENT", offset: 0.82, speed: 0.15, color: colors.waveA }
  ];

  packetDefs.forEach((pkt) => {
    const prog = (phase * pkt.speed + pkt.offset) % 1;
    const from = nodes[pkt.from];
    const to = nodes[pkt.to];
    drawPulseOnPath(ctx, [[from.x, from.y], [to.x, to.y]], prog, pkt.color, height >= 140 ? 3.2 : 2.5);
    if (prog > 0.85) pulseNodes.add(pkt.to);
    if (prog < 0.15) pulseNodes.add(pkt.from);
  });

  const radius = Math.max(6.5, Math.min(11, height * 0.075));
  Object.entries(nodes).forEach(([key, n]) => {
    const pulsing = pulseNodes.has(key);
    if (pulsing) {
      ctx.strokeStyle = n.color;
      ctx.globalAlpha = 0.48;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(n.x, n.y, radius + 4.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    ctx.fillStyle = "#0e1519";
    ctx.beginPath();
    ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = n.color;
    ctx.lineWidth = pulsing ? 1.8 : 1.25;
    ctx.stroke();

    ctx.fillStyle = n.color;
    ctx.beginPath();
    ctx.arc(n.x, n.y, 2.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = `700 ${nodePx}px "JetBrains Mono", monospace`;
    ctx.fillStyle = pulsing ? "#e8f1ef" : colors.muted;
    ctx.textAlign = "center";
    const labelY = key === "SVCA" ? n.y - radius - 6 : n.y + radius + (height >= 140 ? 12 : 10);
    ctx.fillText(n.label, n.x, labelY);
    ctx.textAlign = "left";
  });

  ctx.font = `600 ${labelPx}px "JetBrains Mono", monospace`;
  ctx.fillStyle = colors.waveB;
  ctx.fillText("NET // RPC", 10, headerBaseline);
  ctx.fillStyle = colors.waveA;
  ctx.textAlign = "right";
  ctx.fillText("REQ / RES", width - 10, headerBaseline);
  ctx.textAlign = "left";
}

function drawSystems(ctx, width, height, colors, phase) {
  const labelPx = height >= 140 ? 11 : 9;
  const headerBaseline = height >= 140 ? 15 : 12;
  const padX = 12;
  const plotW = width - padX * 2;
  const bitTop = Math.max(24, Math.floor(height * 0.22));
  const bitH = Math.max(18, Math.floor(height * 0.26));
  const cellW = height >= 140 ? 18 : 14;
  const shift = Math.floor(phase * 2.4);
  const pattern = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 0, 1, 0, 1];

  const count = Math.ceil(plotW / cellW);
  for (let i = 0; i < count; i += 1) {
    const bit = pattern[(i + shift) % pattern.length];
    const x = padX + i * cellW;
    if (x + cellW - 2 > width - padX) break;
    if (bit) {
      ctx.fillStyle = "rgba(57, 255, 136, 0.28)";
      ctx.fillRect(x, bitTop, cellW - 3, bitH);
      ctx.strokeStyle = colors.accent;
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, bitTop + 0.5, cellW - 4, bitH - 1);
    } else {
      ctx.fillStyle = "rgba(240, 180, 41, 0.14)";
      ctx.fillRect(x, bitTop + bitH * 0.45, cellW - 3, bitH * 0.55);
    }
  }

  const base = height * 0.78;
  ctx.strokeStyle = colors.waveA;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  for (let i = 0; i <= plotW; i += 3) {
    const t = i * 0.045 + phase * 0.65;
    const y = base + Math.sin(t) * (height >= 140 ? 11 : 7) + Math.cos(t * 2.1) * (height >= 140 ? 6 : 4);
    if (i === 0) ctx.moveTo(padX + i, y);
    else ctx.lineTo(padX + i, y);
  }
  ctx.stroke();

  const ratio = (48 + 14 * Math.sin(phase * 0.35)).toFixed(0);
  ctx.font = `600 ${labelPx}px "JetBrains Mono", monospace`;
  ctx.fillStyle = colors.accent;
  ctx.fillText("BITS", padX, headerBaseline);
  ctx.fillStyle = colors.waveA;
  ctx.textAlign = "right";
  ctx.fillText(`-${ratio}%`, width - padX, headerBaseline);
  ctx.textAlign = "left";
}

function drawEntry(entry, colors, phase) {
  const { canvas, ctx, mode, width: cachedW, height: cachedH } = entry;
  const { width, height } = resizeCanvas(canvas, ctx, cachedW, cachedH);
  drawGrid(ctx, width, height, colors);

  if (mode === "pid") drawPid(ctx, width, height, colors, phase);
  else if (mode === "ml") drawMl(ctx, width, height, colors, phase);
  else if (mode === "data") drawData(ctx, width, height, colors, phase);
  else if (mode === "cloud") drawCloud(ctx, width, height, colors, phase);
  else if (mode === "systems") drawSystems(ctx, width, height, colors, phase);
  else drawRv32i(ctx, width, height, colors, phase);
}

export function createTelemetryManager() {
  const entries = new Map();
  let rafId = null;
  let phase = 0;
  let lastFrameTime = 0;
  let running = false;
  let cachedColors = readColors();

  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function hasVisibleCanvas() {
    if (document.hidden) return false;
    for (const entry of entries.values()) {
      if (entry.visible && isEntryRendered(entry)) {
        return true;
      }
    }
    return false;
  }

  function stopLoop() {
    running = false;
    lastFrameTime = 0;
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function tick(now) {
    if (!running) return;
    if (!hasVisibleCanvas()) {
      stopLoop();
      return;
    }

    if (lastFrameTime === 0) {
      lastFrameTime = now;
    }

    const deltaMs = now - lastFrameTime;
    if (deltaMs >= FRAME_INTERVAL_MS) {
      phase += (Math.min(deltaMs, 100) / 1000) * PHASE_RATE_PER_SEC;
      lastFrameTime = now;
      entries.forEach((entry) => {
        if (entry.visible && isEntryRendered(entry)) {
          drawEntry(entry, cachedColors, phase);
        }
      });
    }

    rafId = window.requestAnimationFrame(tick);
  }

  function startLoop() {
    if (running || reducedMotion() || !hasVisibleCanvas()) return;
    running = true;
    lastFrameTime = 0;
    rafId = window.requestAnimationFrame(tick);
  }

  const resizeObserver = typeof ResizeObserver === "function"
    ? new ResizeObserver((items) => {
      items.forEach((item) => {
        const entry = entries.get(item.target);
        if (!entry) return;
        const nextW = Math.max(0, Math.floor(item.contentRect.width));
        const nextH = Math.max(0, Math.floor(item.contentRect.height));
        const changed = nextW !== entry.width || nextH !== entry.height;
        entry.width = nextW;
        entry.height = nextH;
        if (changed && isEntryRendered(entry)) {
          drawEntry(entry, cachedColors, phase);
        }
      });
      if (hasVisibleCanvas() && !reducedMotion()) {
        startLoop();
      }
    })
    : null;

  const observer = typeof IntersectionObserver === "function"
    ? new IntersectionObserver(
      (items) => {
        items.forEach((item) => {
          const entry = entries.get(item.target);
          if (entry) {
            if (item.isIntersecting) {
              syncEntrySizeFromRect(entry);
            }
            entry.visible = item.isIntersecting || (isEntryRendered(entry) && isCanvasInViewport(entry.canvas));
          }
        });
        if (hasVisibleCanvas() && !reducedMotion()) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    )
    : null;

  function register(canvas, mode = "rv32i") {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const validMode = VALID_MODES.includes(mode) ? mode : "rv32i";
    const entry = {
      canvas,
      ctx,
      mode: validMode,
      width: 0,
      height: 0,
      visible: false
    };

    syncEntrySizeFromRect(entry);
    entry.visible = observer ? isCanvasInViewport(canvas) : isEntryRendered(entry);

    entries.set(canvas, entry);
    if (resizeObserver) {
      resizeObserver.observe(canvas);
    }
    if (observer) {
      observer.observe(canvas);
    }

    if (isEntryRendered(entry)) {
      drawEntry(entry, cachedColors, phase);
    }

    if (hasVisibleCanvas() && !reducedMotion()) {
      startLoop();
    }
  }

  function unregister(canvas) {
    if (!canvas) return;
    if (resizeObserver) resizeObserver.unobserve(canvas);
    if (observer) observer.unobserve(canvas);
    entries.delete(canvas);
    if (!hasVisibleCanvas()) stopLoop();
  }

  function unregisterIn(container) {
    if (!container) return;
    const canvases = container.querySelectorAll("canvas");
    canvases.forEach((canvas) => unregister(canvas));
  }

  function setMode(canvas, nextMode) {
    const entry = entries.get(canvas);
    if (!entry || !VALID_MODES.includes(nextMode)) return;
    entry.mode = nextMode;
    if (!isEntryRendered(entry)) {
      syncEntrySizeFromRect(entry);
    }
    if (isEntryRendered(entry)) {
      drawEntry(entry, cachedColors, phase);
    }
  }

  function refreshAll() {
    cachedColors = readColors();
    entries.forEach((entry) => {
      if (isEntryRendered(entry)) {
        drawEntry(entry, cachedColors, phase);
      }
    });
  }

  function syncVisibility() {
    cachedColors = readColors();
    entries.forEach((entry) => {
      if (!entry.canvas.isConnected) {
        unregister(entry.canvas);
        return;
      }
      if (syncEntrySizeFromRect(entry)) {
        entry.visible = isCanvasInViewport(entry.canvas);
        drawEntry(entry, cachedColors, phase);
      } else {
        entry.visible = false;
      }
    });

    if (hasVisibleCanvas() && !reducedMotion()) {
      startLoop();
    } else {
      stopLoop();
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopLoop();
    } else {
      syncVisibility();
    }
  });

  window.addEventListener("resize", () => {
    entries.forEach((entry) => {
      if (entry.canvas.isConnected) {
        syncEntrySizeFromRect(entry);
      }
    });
    refreshAll();
  });

  return {
    register,
    unregister,
    unregisterIn,
    setMode,
    refreshAll,
    syncVisibility
  };
}

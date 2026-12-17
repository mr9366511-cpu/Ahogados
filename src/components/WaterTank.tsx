import React, { useEffect, useRef } from 'react';

export type TankGameState =
  | 'TITLE_MENU'
  | 'PLAYING'
  | 'PAUSED'
  | 'VICTORY'
  | 'GAME_OVER';

interface WaterTankProps {
  gameState: TankGameState;
  roundId: number;
  fillDurationSeconds: number;
  waterPenaltyTotal: number;
  forceFullOnLoss: boolean;
  onLevelTick: (roundedPercent: number) => void;
  onOverflow: () => void;
  onDangerBubble: () => void;
}

interface Bubble {
  x: number;
  y: number;
  r: number;
  vy: number;
  wobblePhase: number;
  alpha: number;
}

interface Droplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

export const WaterTank: React.FC<WaterTankProps> = ({
  gameState,
  roundId,
  fillDurationSeconds,
  waterPenaltyTotal,
  forceFullOnLoss,
  onLevelTick,
  onOverflow,
  onDangerBubble,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Synced props for the 60fps RAF loop (prevents React re-renders per frame)
  const gameStateRef = useRef<TankGameState>(gameState);
  const fillDurationRef = useRef<number>(fillDurationSeconds);
  const forceFullRef = useRef<boolean>(forceFullOnLoss);
  const callbacksRef = useRef({ onLevelTick, onOverflow, onDangerBubble });

  gameStateRef.current = gameState;
  fillDurationRef.current = fillDurationSeconds;
  forceFullRef.current = forceFullOnLoss;
  callbacksRef.current = { onLevelTick, onOverflow, onDangerBubble };

  // Simulation state refs
  const actualLevelRef = useRef<number>(0);
  const visualLevelRef = useRef<number>(0);
  const lastReportedPctRef = useRef<number>(-1);
  const overflowFiredRef = useRef<boolean>(false);
  const prevRoundIdRef = useRef<number>(roundId);
  const prevPenaltyTotalRef = useRef<number>(waterPenaltyTotal);

  const waveEnergyRef = useRef<number>(0);
  const timeRef = useRef<number>(0);
  const dangerSoundTimerRef = useRef<number>(0);
  const bubblesRef = useRef<Bubble[]>([]);
  const dropletsRef = useRef<Droplet[]>([]);

  // Reset simulation on new round
  useEffect(() => {
    if (prevRoundIdRef.current !== roundId) {
      prevRoundIdRef.current = roundId;
      actualLevelRef.current = 0;
      visualLevelRef.current = 0;
      lastReportedPctRef.current = 0;
      overflowFiredRef.current = false;
      prevPenaltyTotalRef.current = waterPenaltyTotal;
      waveEnergyRef.current = 0;
      dangerSoundTimerRef.current = 0;
      bubblesRef.current = [];
      dropletsRef.current = [];
      callbacksRef.current.onLevelTick(0);
    }
  }, [roundId, waterPenaltyTotal]);

  // Trigger water surge & splash whenever waterPenaltyTotal increases (+8% error or +10% extra hint)
  useEffect(() => {
    if (waterPenaltyTotal > prevPenaltyTotalRef.current) {
      const addedPct = waterPenaltyTotal - prevPenaltyTotalRef.current;
      prevPenaltyTotalRef.current = waterPenaltyTotal;

      if (
        gameStateRef.current === 'PLAYING' ||
        gameStateRef.current === 'GAME_OVER' ||
        gameStateRef.current === 'VICTORY'
      ) {
        actualLevelRef.current = Math.min(100, actualLevelRef.current + addedPct);
        waveEnergyRef.current = Math.min(1.8, waveEnergyRef.current + 1.25);

        for (let i = 0; i < 20; i++) {
          dropletsRef.current.push({
            x: 0.1 + Math.random() * 0.8,
            y: 0,
            vx: (Math.random() - 0.5) * 0.7,
            vy: -(0.58 + Math.random() * 0.9),
            r: 2.2 + Math.random() * 3.4,
            alpha: 0.92,
          });
        }
        for (let i = 0; i < 16; i++) {
          bubblesRef.current.push({
            x: 0.08 + Math.random() * 0.84,
            y: Math.random() * Math.max(0.06, visualLevelRef.current / 100),
            r: 2 + Math.random() * 4.8,
            vy: 0.2 + Math.random() * 0.26,
            wobblePhase: Math.random() * Math.PI * 2,
            alpha: 0.45 + Math.random() * 0.45,
          });
        }
      }
    }
  }, [waterPenaltyTotal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth;
    let height = container.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!container || !canvas) return;
      width = Math.max(200, container.clientWidth);
      height = Math.max(200, container.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId = 0;
    let lastTime = performance.now();

    const drawCharacter = (
      c: CanvasRenderingContext2D,
      cx: number,
      feetY: number,
      charHeight: number,
      waterPct: number,
      state: TankGameState,
      t: number
    ) => {
      const headR = charHeight * 0.145;
      const bodyH = charHeight * 0.34;
      const legH = charHeight * 0.28;
      const shoulderW = charHeight * 0.26;
      const hipW = charHeight * 0.2;

      const isDrowned = state === 'GAME_OVER' || waterPct >= 100;
      const isVictory = state === 'VICTORY';
      const isHoldingBreath = !isDrowned && !isVictory && waterPct >= 76;
      const isNervous = !isDrowned && !isVictory && waterPct >= 41 && waterPct < 76;

      let bobY = 0;
      if (isDrowned) {
        bobY = -charHeight * 0.05 + Math.sin(t * 1.4) * 3;
      } else if (isVictory) {
        bobY = Math.abs(Math.sin(t * 5.2)) * -5;
      } else if (isHoldingBreath) {
        bobY = Math.sin(t * 2.1) * 1.5;
      } else if (isNervous) {
        bobY = Math.sin(t * 4.5) * 1.6;
      } else {
        bobY = Math.sin(t * 2.0) * 1.8;
      }

      const baseFeetY = feetY + bobY;
      const hipY = baseFeetY - legH;
      const shoulderY = hipY - bodyH;
      const headCenterY = shoulderY - headR * 1.12;

      c.save();

      // Ground shadow
      c.fillStyle = 'rgba(15, 23, 42, 0.28)';
      c.beginPath();
      c.ellipse(cx, feetY + 1, charHeight * 0.16, 4, 0, 0, Math.PI * 2);
      c.fill();

      // Legs
      const legGap = hipW * 0.36;
      c.lineCap = 'round';
      c.strokeStyle = '#1E293B';
      c.lineWidth = Math.max(4, charHeight * 0.058);

      c.beginPath();
      c.moveTo(cx - legGap, hipY);
      c.lineTo(cx - legGap - 3, baseFeetY - 4);
      c.stroke();

      c.beginPath();
      c.moveTo(cx + legGap, hipY);
      c.lineTo(cx + legGap + 3, baseFeetY - 4);
      c.stroke();

      // Shoes
      c.fillStyle = '#0F172A';
      c.beginPath();
      c.ellipse(cx - legGap - 5, baseFeetY - 2, charHeight * 0.05, charHeight * 0.024, 0, 0, Math.PI * 2);
      c.ellipse(cx + legGap + 5, baseFeetY - 2, charHeight * 0.05, charHeight * 0.024, 0, 0, Math.PI * 2);
      c.fill();

      // Backpack behind torso
      c.fillStyle = '#B45309';
      c.beginPath();
      c.roundRect(
        cx - shoulderW * 0.62,
        shoulderY + 2,
        shoulderW * 1.24,
        bodyH * 0.72,
        charHeight * 0.05
      );
      c.fill();

      // Torso (school sweater)
      const breathScale = isHoldingBreath
        ? 1.05
        : 1 + Math.sin(t * (isNervous ? 4.5 : 2.2)) * 0.025;

      c.save();
      c.translate(cx, shoulderY + bodyH * 0.5);
      c.scale(breathScale, 1);
      c.translate(-cx, -(shoulderY + bodyH * 0.5));

      c.fillStyle = '#F59E0B';
      c.strokeStyle = '#92400E';
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(cx - shoulderW * 0.5, shoulderY);
      c.lineTo(cx + shoulderW * 0.5, shoulderY);
      c.lineTo(cx + hipW * 0.58, hipY + 3);
      c.lineTo(cx - hipW * 0.58, hipY + 3);
      c.closePath();
      c.fill();
      c.stroke();

      // White collar & tie
      c.fillStyle = '#F8FAFC';
      c.beginPath();
      c.moveTo(cx - shoulderW * 0.24, shoulderY);
      c.lineTo(cx + shoulderW * 0.24, shoulderY);
      c.lineTo(cx, shoulderY + bodyH * 0.2);
      c.closePath();
      c.fill();

      c.fillStyle = '#0284C7';
      c.beginPath();
      c.moveTo(cx - 3, shoulderY + 3);
      c.lineTo(cx + 3, shoulderY + 3);
      c.lineTo(cx + 4, shoulderY + bodyH * 0.34);
      c.lineTo(cx, shoulderY + bodyH * 0.42);
      c.lineTo(cx - 4, shoulderY + bodyH * 0.34);
      c.closePath();
      c.fill();
      c.restore();

      // Arms
      c.strokeStyle = '#F59E0B';
      c.lineWidth = Math.max(4, charHeight * 0.052);
      c.lineCap = 'round';

      let leftArmAngle = 0.25;
      let rightArmAngle = -0.25;

      if (isVictory) {
        leftArmAngle = -2.35 + Math.sin(t * 8) * 0.18;
        rightArmAngle = 2.35 - Math.sin(t * 8) * 0.18;
      } else if (isDrowned) {
        leftArmAngle = -0.95 + Math.sin(t * 1.5) * 0.12;
        rightArmAngle = 0.95 - Math.sin(t * 1.5) * 0.12;
      } else if (isHoldingBreath) {
        leftArmAngle = -0.85 + Math.sin(t * 3.5) * 0.18;
        rightArmAngle = 0.85 - Math.sin(t * 3.5) * 0.18;
      } else if (isNervous) {
        leftArmAngle = -1.45 + Math.sin(t * 8.5) * 0.45;
        rightArmAngle = 1.45 + Math.cos(t * 8.5) * 0.45;
      } else {
        leftArmAngle = 0.28 + Math.sin(t * 2) * 0.05;
        rightArmAngle = -0.28 - Math.sin(t * 2) * 0.05;
      }

      const armLen = charHeight * 0.24;
      const lShoulderX = cx - shoulderW * 0.48;
      const rShoulderX = cx + shoulderW * 0.48;
      const armY = shoulderY + 5;

      const lHandX = lShoulderX - Math.sin(leftArmAngle) * armLen;
      const lHandY = armY + Math.cos(leftArmAngle) * armLen;
      const rHandX = rShoulderX - Math.sin(rightArmAngle) * armLen;
      const rHandY = armY + Math.cos(rightArmAngle) * armLen;

      c.beginPath();
      c.moveTo(lShoulderX, armY);
      c.lineTo(lHandX, lHandY);
      c.stroke();

      c.beginPath();
      c.moveTo(rShoulderX, armY);
      c.lineTo(rHandX, rHandY);
      c.stroke();

      // Hands
      c.fillStyle = '#FDBA74';
      c.beginPath();
      c.arc(lHandX, lHandY, charHeight * 0.032, 0, Math.PI * 2);
      c.arc(rHandX, rHandY, charHeight * 0.032, 0, Math.PI * 2);
      c.fill();

      // Neck
      c.fillStyle = '#FDBA74';
      c.fillRect(cx - headR * 0.25, headCenterY + headR * 0.65, headR * 0.5, headR * 0.5);

      // Head
      const headLookUpOffset = isNervous ? -headR * 0.08 : 0;
      c.fillStyle = '#FDBA74';
      c.strokeStyle = '#C2410C';
      c.lineWidth = 1.4;
      c.beginPath();
      c.arc(cx, headCenterY, headR, 0, Math.PI * 2);
      c.fill();
      c.stroke();

      // Hair
      c.fillStyle = '#1E293B';
      c.beginPath();
      c.arc(cx, headCenterY - headR * 0.14, headR * 1.03, Math.PI * 1.02, Math.PI * 1.98);
      c.quadraticCurveTo(cx + headR * 0.5, headCenterY - headR * 0.55, cx, headCenterY - headR * 0.72);
      c.quadraticCurveTo(cx - headR * 0.55, headCenterY - headR * 0.5, cx - headR * 1.01, headCenterY - headR * 0.1);
      c.fill();

      // Puffed cheeks (76% - 99%)
      if (isHoldingBreath) {
        const puffPulse = 1 + Math.sin(t * 5) * 0.06;
        c.fillStyle = '#FB923C';
        c.beginPath();
        c.arc(cx - headR * 0.48, headCenterY + headR * 0.22, headR * 0.34 * puffPulse, 0, Math.PI * 2);
        c.arc(cx + headR * 0.48, headCenterY + headR * 0.22, headR * 0.34 * puffPulse, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = 'rgba(244, 63, 94, 0.35)';
        c.beginPath();
        c.arc(cx - headR * 0.46, headCenterY + headR * 0.22, headR * 0.22 * puffPulse, 0, Math.PI * 2);
        c.arc(cx + headR * 0.46, headCenterY + headR * 0.22, headR * 0.22 * puffPulse, 0, Math.PI * 2);
        c.fill();
      }

      // Eyes
      const eyeOffsetX = headR * 0.34;
      const eyeY = headCenterY - headR * 0.05 + headLookUpOffset;
      const blink = !isDrowned && !isHoldingBreath && (t % 3.8 > 3.66);

      if (isDrowned) {
        c.strokeStyle = '#0F172A';
        c.lineWidth = 2;
        const rX = headR * 0.14;
        [-eyeOffsetX, eyeOffsetX].forEach((ox) => {
          c.beginPath();
          c.moveTo(cx + ox - rX, eyeY - rX);
          c.lineTo(cx + ox + rX, eyeY + rX);
          c.moveTo(cx + ox + rX, eyeY - rX);
          c.lineTo(cx + ox - rX, eyeY + rX);
          c.stroke();
        });
      } else if (blink) {
        c.strokeStyle = '#0F172A';
        c.lineWidth = 2;
        [-eyeOffsetX, eyeOffsetX].forEach((ox) => {
          c.beginPath();
          c.moveTo(cx + ox - headR * 0.14, eyeY);
          c.lineTo(cx + ox + headR * 0.14, eyeY);
          c.stroke();
        });
      } else {
        const eyeRadius = isHoldingBreath ? headR * 0.2 : headR * 0.16;
        [-eyeOffsetX, eyeOffsetX].forEach((ox) => {
          c.fillStyle = '#FFFFFF';
          c.beginPath();
          c.arc(cx + ox, eyeY, eyeRadius, 0, Math.PI * 2);
          c.fill();

          const pupilShiftY = isNervous ? -eyeRadius * 0.38 : 0;
          c.fillStyle = '#0F172A';
          c.beginPath();
          c.arc(cx + ox, eyeY + pupilShiftY, eyeRadius * 0.56, 0, Math.PI * 2);
          c.fill();
        });
      }

      // Eyebrows
      c.strokeStyle = '#1E293B';
      c.lineWidth = 1.8;
      if (isNervous || isHoldingBreath) {
        c.beginPath();
        c.moveTo(cx - eyeOffsetX - headR * 0.18, eyeY - headR * 0.24);
        c.lineTo(cx - eyeOffsetX + headR * 0.15, eyeY - headR * 0.34);
        c.moveTo(cx + eyeOffsetX - headR * 0.15, eyeY - headR * 0.34);
        c.lineTo(cx + eyeOffsetX + headR * 0.18, eyeY - headR * 0.24);
        c.stroke();
      } else if (!isDrowned) {
        c.beginPath();
        c.moveTo(cx - eyeOffsetX - headR * 0.16, eyeY - headR * 0.28);
        c.lineTo(cx - eyeOffsetX + headR * 0.16, eyeY - headR * 0.28);
        c.moveTo(cx + eyeOffsetX - headR * 0.16, eyeY - headR * 0.28);
        c.lineTo(cx + eyeOffsetX + headR * 0.16, eyeY - headR * 0.28);
        c.stroke();
      }

      // Mouth
      c.strokeStyle = '#7C2D12';
      c.lineWidth = 2;
      const mouthY = headCenterY + headR * 0.36;
      if (isDrowned) {
        c.beginPath();
        c.moveTo(cx - headR * 0.22, mouthY);
        c.quadraticCurveTo(cx - headR * 0.1, mouthY - 4, cx, mouthY);
        c.quadraticCurveTo(cx + headR * 0.1, mouthY + 4, cx + headR * 0.22, mouthY);
        c.stroke();
      } else if (isHoldingBreath) {
        c.beginPath();
        c.moveTo(cx - headR * 0.18, mouthY);
        c.lineTo(cx + headR * 0.18, mouthY);
        c.stroke();
        c.beginPath();
        c.moveTo(cx - headR * 0.18, mouthY - 3);
        c.lineTo(cx - headR * 0.18, mouthY + 3);
        c.moveTo(cx + headR * 0.18, mouthY - 3);
        c.lineTo(cx + headR * 0.18, mouthY + 3);
        c.stroke();
      } else if (isNervous) {
        c.fillStyle = '#7C2D12';
        c.beginPath();
        c.ellipse(cx, mouthY + 2, headR * 0.14, headR * 0.11, 0, 0, Math.PI * 2);
        c.fill();
      } else if (isVictory) {
        c.fillStyle = '#FFFFFF';
        c.beginPath();
        c.arc(cx, mouthY - 2, headR * 0.28, 0, Math.PI);
        c.closePath();
        c.fill();
        c.stroke();
      } else {
        c.beginPath();
        c.arc(cx, mouthY - 3, headR * 0.22, 0.15 * Math.PI, 0.85 * Math.PI);
        c.stroke();
      }

      // Sweat drop when nervous
      if (isNervous) {
        const dropY = headCenterY - headR * 0.35 + ((t * 14) % 8);
        c.fillStyle = '#7DD3FC';
        c.beginPath();
        c.moveTo(cx + headR * 0.78, dropY - 5);
        c.quadraticCurveTo(cx + headR * 0.94, dropY + 2, cx + headR * 0.78, dropY + 5);
        c.quadraticCurveTo(cx + headR * 0.62, dropY + 2, cx + headR * 0.78, dropY - 5);
        c.fill();
      }

      c.restore();
    };

    const tick = (now: number) => {
      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(Math.max(rawDt, 0), 0.05);
      timeRef.current += dt;

      const state = gameStateRef.current;

      if (state === 'PLAYING') {
        actualLevelRef.current += (100 / fillDurationRef.current) * dt;
        if (actualLevelRef.current >= 100) {
          actualLevelRef.current = 100;
          if (!overflowFiredRef.current) {
            overflowFiredRef.current = true;
            callbacksRef.current.onOverflow();
          }
        }
        if (actualLevelRef.current >= 75 && actualLevelRef.current < 100) {
          dangerSoundTimerRef.current += dt;
          if (dangerSoundTimerRef.current >= 0.95) {
            dangerSoundTimerRef.current = 0;
            callbacksRef.current.onDangerBubble();
          }
        }
      } else if (state === 'VICTORY') {
        actualLevelRef.current = Math.max(0, actualLevelRef.current - dt * 115);
      } else if (state === 'GAME_OVER') {
        if (forceFullRef.current && actualLevelRef.current < 102) {
          actualLevelRef.current = Math.min(102, actualLevelRef.current + dt * 110);
        }
      }

      const diff = actualLevelRef.current - visualLevelRef.current;
      visualLevelRef.current += diff * Math.min(1, dt * 10);
      waveEnergyRef.current = Math.max(0, waveEnergyRef.current - dt * 1.45);

      const clampedPct = Math.min(100, Math.max(0, Math.round(visualLevelRef.current)));
      if (state !== 'TITLE_MENU' && clampedPct !== lastReportedPctRef.current) {
        lastReportedPctRef.current = clampedPct;
        callbacksRef.current.onLevelTick(clampedPct);
      }

      // Render canvas
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const padX = Math.max(12, width * 0.06);
      const padTop = 14;
      const padBottom = 22;
      const tankW = Math.min(width - padX * 2, 370);
      const tankX = (width - tankW) / 2;
      const tankTop = padTop;
      const tankBottom = height - padBottom;
      const tankH = tankBottom - tankTop;

      const limitY = tankTop + tankH * 0.11;
      const fillH = tankBottom - limitY;

      // Danger subtle aura around tank when >= 75%
      if (state === 'PLAYING' && visualLevelRef.current >= 75) {
        const pulse = 0.14 + Math.sin(timeRef.current * 6) * 0.07;
        ctx.save();
        ctx.strokeStyle = `rgba(239, 68, 68, ${pulse})`;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.roundRect(tankX - 2, tankTop - 2, tankW + 4, tankH + 4, [10, 10, 18, 18]);
        ctx.stroke();
        ctx.restore();
      }

      // Glass interior backdrop
      const glassGrad = ctx.createLinearGradient(tankX, tankTop, tankX + tankW, tankBottom);
      glassGrad.addColorStop(0, 'rgba(226, 232, 240, 0.13)');
      glassGrad.addColorStop(0.5, 'rgba(148, 163, 184, 0.05)');
      glassGrad.addColorStop(1, 'rgba(226, 232, 240, 0.15)');

      ctx.fillStyle = glassGrad;
      ctx.beginPath();
      ctx.roundRect(tankX, tankTop, tankW, tankH, [8, 8, 16, 16]);
      ctx.fill();

      // Clip interior
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(tankX + 2, tankTop + 2, tankW - 4, tankH - 4, [6, 6, 14, 14]);
      ctx.clip();

      const charHeight = fillH * 0.75;
      drawCharacter(
        ctx,
        tankX + tankW * 0.5,
        tankBottom - 4,
        charHeight,
        visualLevelRef.current,
        state,
        timeRef.current
      );

      // Water waves
      const waterFrac = Math.max(0, visualLevelRef.current / 100);
      const surfaceY = tankBottom - waterFrac * fillH;

      if (waterFrac > 0.002) {
        const t = timeRef.current;
        const dangerAmp = visualLevelRef.current >= 75 ? 2.2 : 0;
        const waveAmp = 3.2 + waveEnergyRef.current * 9 + dangerAmp;

        ctx.fillStyle = 'rgba(2, 132, 199, 0.45)';
        ctx.beginPath();
        ctx.moveTo(tankX, tankBottom + 4);
        for (let x = 0; x <= tankW; x += 6) {
          const y =
            surfaceY +
            Math.sin((x / tankW) * Math.PI * 3.2 - t * 3.1) * (waveAmp * 0.75) +
            Math.cos((x / tankW) * Math.PI * 5 + t * 1.9) * (waveAmp * 0.25);
          ctx.lineTo(tankX + x, y);
        }
        ctx.lineTo(tankX + tankW, tankBottom + 4);
        ctx.closePath();
        ctx.fill();

        const waterGrad = ctx.createLinearGradient(0, surfaceY, 0, tankBottom);
        waterGrad.addColorStop(0, 'rgba(56, 189, 248, 0.54)');
        waterGrad.addColorStop(0.45, 'rgba(14, 165, 233, 0.68)');
        waterGrad.addColorStop(1, 'rgba(3, 105, 161, 0.84)');

        ctx.fillStyle = waterGrad;
        ctx.beginPath();
        ctx.moveTo(tankX, tankBottom + 4);
        for (let x = 0; x <= tankW; x += 5) {
          const y =
            surfaceY +
            Math.sin((x / tankW) * Math.PI * 2.6 + t * 3.6) * waveAmp +
            Math.sin((x / tankW) * Math.PI * 6 - t * 2.4) * (waveAmp * 0.22);
          ctx.lineTo(tankX + x, y);
        }
        ctx.lineTo(tankX + tankW, tankBottom + 4);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = 'rgba(186, 230, 253, 0.88)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let x = 0; x <= tankW; x += 5) {
          const y =
            surfaceY +
            Math.sin((x / tankW) * Math.PI * 2.6 + t * 3.6) * waveAmp +
            Math.sin((x / tankW) * Math.PI * 6 - t * 2.4) * (waveAmp * 0.22);
          if (x === 0) ctx.moveTo(tankX + x, y);
          else ctx.lineTo(tankX + x, y);
        }
        ctx.stroke();

        const spawnProb =
          state === 'VICTORY'
            ? 0.45
            : visualLevelRef.current >= 75
              ? 0.36
              : 0.16;
        if (Math.random() < spawnProb && bubblesRef.current.length < 48) {
          const fromMouth = visualLevelRef.current >= 76 && Math.random() < 0.45;
          bubblesRef.current.push({
            x: fromMouth
              ? 0.47 + (Math.random() - 0.5) * 0.08
              : 0.08 + Math.random() * 0.84,
            y: fromMouth ? 0.56 : 0.02,
            r: fromMouth ? 1.8 + Math.random() * 2.6 : 2 + Math.random() * 4.2,
            vy: 0.14 + Math.random() * 0.24,
            wobblePhase: Math.random() * Math.PI * 2,
            alpha: 0.45 + Math.random() * 0.4,
          });
        }
      }

      // Bubbles
      const nextBubbles: Bubble[] = [];
      for (const b of bubblesRef.current) {
        b.y += b.vy * dt;
        b.wobblePhase += dt * 4.5;
        const bx = tankX + (b.x + Math.sin(b.wobblePhase) * 0.015) * tankW;
        const by = tankBottom - b.y * fillH;

        if (by > surfaceY + b.r && b.y < 1.05) {
          ctx.fillStyle = `rgba(224, 242, 254, ${b.alpha * 0.45})`;
          ctx.strokeStyle = `rgba(255, 255, 255, ${b.alpha * 0.75})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(bx, by, b.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          nextBubbles.push(b);
        }
      }
      bubblesRef.current = nextBubbles;

      // Splash Droplets
      const nextDroplets: Droplet[] = [];
      for (const d of dropletsRef.current) {
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.vy += 2.3 * dt;
        d.alpha -= dt * 1.1;

        const dx = tankX + d.x * tankW;
        const dy = surfaceY + d.y * fillH * 0.4;
        if (d.alpha > 0.05 && dy < tankBottom) {
          ctx.fillStyle = `rgba(125, 211, 252, ${d.alpha})`;
          ctx.beginPath();
          ctx.arc(dx, dy, d.r, 0, Math.PI * 2);
          ctx.fill();
          nextDroplets.push(d);
        }
      }
      dropletsRef.current = nextDroplets;

      // Graduation ticks
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      [25, 50, 75].forEach((mark) => {
        const my = tankBottom - (mark / 100) * fillH;
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.34)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(tankX + 4, my);
        ctx.lineTo(tankX + 14, my);
        ctx.stroke();

        ctx.fillStyle = 'rgba(226, 232, 240, 0.58)';
        ctx.fillText(`${mark}%`, tankX + 18, my + 3);
      });

      // Red LÍMITE line
      const isNearLimit = visualLevelRef.current >= 75;
      ctx.save();
      ctx.strokeStyle = isNearLimit ? '#EF4444' : '#F87171';
      ctx.lineWidth = isNearLimit ? 2.8 : 2.2;
      ctx.setLineDash([8, 5]);
      ctx.beginPath();
      ctx.moveTo(tankX + 2, limitY);
      ctx.lineTo(tankX + tankW - 2, limitY);
      ctx.stroke();
      ctx.setLineDash([]);

      const tagW = 58;
      const tagH = 18;
      const tagX = tankX + tankW - tagW - 8;
      const tagY = limitY - tagH / 2;
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.roundRect(tagX, tagY, tagW, tagH, 4);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('LÍMITE', tagX + tagW / 2, tagY + tagH / 2 + 0.5);
      ctx.restore();

      // Glass highlight
      const streakGrad = ctx.createLinearGradient(tankX, 0, tankX + 28, 0);
      streakGrad.addColorStop(0, 'rgba(255, 255, 255, 0.2)');
      streakGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = streakGrad;
      ctx.fillRect(tankX + 6, tankTop + 10, 22, tankH - 24);

      ctx.restore(); // end clip

      // Outer crystal frame
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.6)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(tankX, tankTop, tankW, tankH, [8, 8, 16, 16]);
      ctx.stroke();

      // Top rim
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(tankX - 6, tankTop - 6, tankW + 12, 11, 5);
      ctx.fill();
      ctx.stroke();

      // Bottom base & drain valve
      const drainW = 36;
      const drainX = tankX + tankW * 0.5 - drainW / 2;
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(tankX - 4, tankBottom - 2, tankW + 8, 12, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = state === 'VICTORY' ? '#0EA5E9' : '#334155';
      ctx.fillRect(drainX, tankBottom + 10, drainW, 11);

      if (state === 'VICTORY' && visualLevelRef.current > 1) {
        ctx.fillStyle = 'rgba(56, 189, 248, 0.8)';
        ctx.fillRect(drainX + 7, tankBottom + 10, drainW - 14, 15);
      }

      ctx.restore();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full select-none"
      aria-label="Tanque de agua animado con personaje"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};

/** Kit de cena reutilizável deste episódio (atalhos para escrever cenas rápido e consistente). */
import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, CamKey } from "../../src/camera/Camera";
import * as S from "../../src/scenes";
import { PhoneDevice } from "../../src/ui/screens";
import { CAST } from "../../src/characters/cast";
import { clamp, EASE, noise } from "../../src/core/anim";
import { PAL } from "../../src/core/color";
import { FONT_TITLE, FONT_UI } from "../../src/fonts";

export const buzzAt = (f: number, starts: number[]) =>
  starts.some((s) => f >= s && f < s + 27) ? Math.sin(f * 2.2) * (Math.sin(((f % 13) / 13) * Math.PI) > 0.2 ? 1 : 0) : 0;

/** Celular em tela cheia sobre fundo colorido. */
export const PhoneShot: React.FC<{ frame: number; dur: number; color?: string; color2?: string; shakes?: { at: number; amp?: number }[]; children: React.ReactNode; over?: React.ReactNode }> = ({
  frame: f, dur, color = "#18454a", color2 = "#21616a", shakes = [], children, over,
}) => {
  const enter = EASE.backOut(clamp(f / 14));
  return (
    <Camera frame={f} keys={[{ f: 0, zoom: 1 }, { f: dur, zoom: 1.08, ease: "linear" }]} shakes={shakes}>
      <S.GraphicBg frame={f} color={color} color2={color2}>
        <PhoneDevice enter={enter} tilt={-3 + noise(f / 40, 2) * 1.5} hand={CAST.voce.skin}>{children}</PhoneDevice>
        {over}
      </S.GraphicBg>
    </Camera>
  );
};

/** Fundo gráfico de explicação com câmera respirando. */
export const GraphicShot: React.FC<{ frame: number; dur: number; color?: string; color2?: string; keys?: CamKey[]; shakes?: { at: number; amp?: number; dur?: number }[]; children: React.ReactNode }> = ({
  frame: f, dur, color, color2, keys, shakes = [], children,
}) => (
  <Camera frame={f} keys={keys ?? [{ f: 0, zoom: 1 }, { f: dur, zoom: 1.06, ease: "linear" }]} shakes={shakes}>
    <S.GraphicBg frame={f} color={color} color2={color2}>{children}</S.GraphicBg>
  </Camera>
);

/** Tela dividida (diagonal). */
export const Split: React.FC<{ left: React.ReactNode; right: React.ReactNode; p?: number }> = ({ left, right, p = 1 }) => (
  <AbsoluteFill>
    <AbsoluteFill style={{ clipPath: `polygon(0 0, ${52 * p + 100 * (1 - p)}% 0, ${48 * p + 100 * (1 - p)}% 100%, 0 100%)` }}>{left}</AbsoluteFill>
    <AbsoluteFill style={{ clipPath: `polygon(${52 * p + 100 * (1 - p)}% 0, 100% 0, 100% 100%, ${48 * p + 100 * (1 - p)}% 100%)` }}>{right}</AbsoluteFill>
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <line x1={1920 * (0.52 * p + (1 - p))} y1={0} x2={1920 * (0.48 * p + (1 - p))} y2={1080} stroke="#fff" strokeWidth={14} />
      <line x1={1920 * (0.52 * p + (1 - p))} y1={0} x2={1920 * (0.48 * p + (1 - p))} y2={1080} stroke={PAL.ink} strokeWidth={4} />
    </svg>
  </AbsoluteFill>
);

/** Título grande com contorno (texto de tela). */
export const BigText: React.FC<{ x: number; y: number; text: string; size?: number; color?: string; anchor?: "start" | "middle" | "end"; opacity?: number }> = ({ x, y, text, size = 80, color = "#fff", anchor = "middle", opacity = 1 }) => (
  <g opacity={opacity}>
    <text x={x} y={y} textAnchor={anchor} fontFamily={FONT_TITLE} fontWeight={700} fontSize={size} fill={PAL.ink} stroke={PAL.ink} strokeWidth={size * 0.16} strokeLinejoin="round">{text}</text>
    <text x={x} y={y} textAnchor={anchor} fontFamily={FONT_TITLE} fontWeight={700} fontSize={size} fill={color}>{text}</text>
  </g>
);

export const SmallText: React.FC<{ x: number; y: number; text: string; size?: number; color?: string; anchor?: "start" | "middle" | "end"; opacity?: number }> = ({ x, y, text, size = 34, color = "#cfd6ff", anchor = "middle", opacity = 1 }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={FONT_UI} fontWeight={800} fontSize={size} fill={color} opacity={opacity}>{text}</text>
);

/** Ícone simples de casa e carro para gráficos. */
export const HouseIcon: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-60} y={-80} width={120} height={80} fill={PAL.wallWarm} stroke={PAL.ink} strokeWidth={5} />
    <path d="M-80,-76 L0,-140 L80,-76 Z" fill="#d9734a" stroke={PAL.ink} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-16} y={-46} width={32} height={46} fill={PAL.wood} stroke={PAL.ink} strokeWidth={4} />
  </g>
);

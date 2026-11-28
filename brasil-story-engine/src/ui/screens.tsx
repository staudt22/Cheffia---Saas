/**
 * Celular genérico em tela cheia + telas de app fictícias, telejornal e gráficos de explicação.
 * Tela do celular: coordenadas 0..600 (x) × 0..1140 (y).
 */
import React from "react";
import { PAL, shade } from "../core/color";
import { FONT_TITLE, FONT_UI } from "../fonts";
import { clamp, pop, prog, springAt, EASE, noise } from "../core/anim";
import { Character } from "../characters/Character";
import type { CharacterDef } from "../characters/types";

const INK = PAL.ink;

export const PhoneDevice: React.FC<{ x?: number; y?: number; scale?: number; tilt?: number; enter?: number; children?: React.ReactNode; hand?: string }> = ({
  x = 960, y = 560, scale = 0.8, tilt = 0, enter = 1, children, hand,
}) => (
  <g transform={`translate(${x},${y + (1 - enter) * 1200}) rotate(${tilt}) scale(${scale})`}>
    <rect x={-330} y={-560} width={660} height={1220} rx={80} fill="#2d2a38" stroke={INK} strokeWidth={10} />
    <clipPath id="phscr"><rect x={-300} y={-520} width={600} height={1140} rx={56} /></clipPath>
    <g clipPath="url(#phscr)">
      <rect x={-300} y={-520} width={600} height={1140} fill="#f6f3ee" />
      <g transform="translate(-300,-520)">{children}</g>
    </g>
    <rect x={-80} y={-540} width={160} height={30} rx={15} fill="#2d2a38" />
    {hand && (
      <g transform="translate(300,560) rotate(-12)">
        <ellipse cx={0} cy={0} rx={110} ry={160} fill={hand} stroke={INK} strokeWidth={10} />
        <ellipse cx={-90} cy={-90} rx={42} ry={74} transform="rotate(-30,-90,-90)" fill={hand} stroke={INK} strokeWidth={10} />
      </g>
    )}
  </g>
);

const AppHeader: React.FC<{ title: string; color: string; sub?: string }> = ({ title, color, sub }) => (
  <g>
    <rect width={600} height={210} fill={color} />
    <text x={40} y={70} fontFamily={FONT_UI} fontWeight={800} fontSize={28} fill="#fff" opacity={0.9}>09:41</text>
    <text x={40} y={150} fontFamily={FONT_TITLE} fontWeight={700} fontSize={50} fill="#fff">{title}</text>
    {sub && <text x={40} y={190} fontFamily={FONT_UI} fontWeight={600} fontSize={26} fill="#fff" opacity={0.85}>{sub}</text>}
  </g>
);

/** App de compras: itens entram no carrinho em `times`. */
export const ShopApp: React.FC<{ frame: number; items: { name: string; price: string; icon: React.ReactNode; at: number }[]; total?: string }> = ({ frame, items, total }) => (
  <g>
    <AppHeader title="CompraJá" color="#ff8a3d" sub="Seu carrinho" />
    {items.map((it, i) => {
      const s = pop(frame, it.at);
      if (s <= 0.01) return null;
      return (
        <g key={i} transform={`translate(300,${300 + i * 170}) scale(${s}) translate(-300,0)`}>
          <rect x={30} y={-60} width={540} height={140} rx={24} fill="#fff" stroke="#e0dbd2" strokeWidth={4} />
          <g transform="translate(110,20)">{it.icon}</g>
          <text x={200} y={0} fontFamily={FONT_UI} fontWeight={800} fontSize={32} fill={INK}>{it.name}</text>
          <text x={200} y={44} fontFamily={FONT_UI} fontWeight={800} fontSize={30} fill={PAL.teal}>{it.price}</text>
        </g>
      );
    })}
    {total && (
      <g transform="translate(0,980)">
        <rect x={30} y={0} width={540} height={110} rx={55} fill="#ff8a3d" />
        <text x={300} y={70} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={44} fill="#fff">{total}</text>
      </g>
    )}
  </g>
);

export const ErrorScreen: React.FC<{ frame: number; at: number; title?: string; body?: string; icon?: string }> = ({ frame, at, title = "Ops!", body = "Muita gente comprando ao mesmo tempo. Tente mais tarde.", icon = "!" }) => {
  const s = pop(frame, at);
  return (
    <g opacity={clamp((frame - at) / 4)}>
      <rect width={600} height={1140} fill="#fff4ec" />
      <g transform={`translate(300,420) scale(${s})`}>
        <circle r={110} fill="#ffd9c2" stroke={INK} strokeWidth={6} />
        <text y={45} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={140} fill={PAL.red}>{icon}</text>
      </g>
      <text x={300} y={640} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={64} fill={INK}>{title}</text>
      {wrap(body, 26).map((l, i) => (
        <text key={i} x={300} y={720 + i * 46} textAnchor="middle" fontFamily={FONT_UI} fontWeight={600} fontSize={34} fill="#5a5466">{l}</text>
      ))}
    </g>
  );
};

/** Tela de informação grande (entrega, boleto, conversão): título + valor gigante + subtítulo. */
export const BigInfoScreen: React.FC<{ frame: number; at: number; header: string; color: string; label: string; value: string; sub?: string; valueColor?: string; stamp?: string; stampAt?: number }> = ({
  frame, at, header, color, label, value, sub, valueColor = INK, stamp, stampAt = 1e9,
}) => {
  const s = pop(frame, at);
  const st = frame >= stampAt ? 2 - springAt(frame, stampAt, { stiffness: 260, damping: 15 }) : 0;
  return (
    <g>
      <AppHeader title={header} color={color} />
      <text x={300} y={380} textAnchor="middle" fontFamily={FONT_UI} fontWeight={700} fontSize={36} fill="#8a8494">{label}</text>
      <g transform={`translate(300,520) scale(${s})`}>
        <text textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={value.length > 10 ? 74 : 96} fill={valueColor}>{value}</text>
      </g>
      {sub && wrap(sub, 28).map((l, i) => (
        <text key={i} x={300} y={640 + i * 44} textAnchor="middle" fontFamily={FONT_UI} fontWeight={600} fontSize={32} fill="#5a5466">{l}</text>
      ))}
      {stamp && frame >= stampAt && (
        <g transform={`translate(300,880) rotate(-8) scale(${st})`}>
          <rect x={-230} y={-60} width={460} height={110} rx={16} fill="none" stroke={PAL.red} strokeWidth={10} />
          <text y={24} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={66} fill={PAL.red}>{stamp}</text>
        </g>
      )}
    </g>
  );
};

/** Lista de contas sendo quitadas (riscadas). */
export const DebtList: React.FC<{ frame: number; items: { name: string; value: string; at: number }[] }> = ({ frame, items }) => (
  <g>
    <AppHeader title="Banco Bairro" color={PAL.teal} sub="Pagamentos" />
    {items.map((it, i) => {
      const done = frame >= it.at;
      const p = prog(frame, it.at, it.at + 10, "out");
      return (
        <g key={i} transform={`translate(0,${320 + i * 150})`}>
          <rect x={30} y={-70} width={540} height={120} rx={24} fill={done ? "#e9f8ef" : "#fff"} stroke={done ? PAL.money : "#e0dbd2"} strokeWidth={4} />
          <text x={60} y={-10} fontFamily={FONT_UI} fontWeight={800} fontSize={32} fill={INK}>{it.name}</text>
          <text x={60} y={32} fontFamily={FONT_UI} fontWeight={700} fontSize={28} fill="#c4452f" opacity={done ? 0.4 : 1}>{it.value}</text>
          {done && <line x1={60} y1={22} x2={60 + 220 * p} y2={22} stroke="#c4452f" strokeWidth={5} />}
          {done && (
            <g transform={`translate(500,-10) scale(${pop(frame, it.at)})`}>
              <circle r={34} fill={PAL.money} stroke={INK} strokeWidth={4} />
              <path d="M-14,0 L-4,12 L16,-12" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
        </g>
      );
    })}
  </g>
);

/** Telejornal fictício ("Jornal do Bairro") com apresentador e faixa de plantão. */
export const NewsBroadcast: React.FC<{ frame: number; anchor: CharacterDef; headline: string; talking: boolean; urgent?: boolean; expr?: string }> = ({ frame, anchor, headline, talking, urgent = true, expr = "neutral" }) => {
  const blink = urgent && Math.floor(frame / 12) % 2 === 0;
  return (
    <g>
      <defs>
        <linearGradient id="studio" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1f2a5a" />
          <stop offset="1" stopColor="#3a4f9a" />
        </linearGradient>
      </defs>
      <rect x={-200} y={-200} width={2320} height={1480} fill="url(#studio)" />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={1200 + i * 90} y={120 + (i % 2) * 40} width={60} height={600} fill="#4f66b8" opacity={0.35} />
      ))}
      <circle cx={1500} cy={360} r={220} fill="none" stroke="#7f95e0" strokeWidth={14} opacity={0.5} transform={`rotate(${frame * 0.6},1500,360)`} strokeDasharray="60 30" />
      <text x={1500} y={385} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={64} fill="#fff" opacity={0.9}>JB</text>
      <Character def={anchor} frame={frame} x={700} y={1180} scale={1.45} view="front" pose={{ base: "idle", armF: [30, 70], armB: [-30, -70] }} expr={expr as never} talking={talking} gaze={[0, 0]} shadow={false} />
      {/* bancada */}
      <path d="M180,860 L1240,860 L1300,1100 L120,1100 Z" fill="#e9e6ef" stroke={INK} strokeWidth={6} />
      <rect x={180} y={860} width={1060} height={30} fill="#c9c4cf" />
      {/* faixa */}
      <g transform="translate(0,900)">
        <rect x={0} y={0} width={1920} height={150} fill="#fff" />
        <rect x={0} y={0} width={360} height={150} fill={blink ? PAL.red : "#b8362d"} />
        <text x={180} y={96} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={58} fill="#fff">PLANTÃO</text>
        <text x={400} y={96} fontFamily={FONT_UI} fontWeight={800} fontSize={50} fill={INK}>{headline}</text>
      </g>
      <rect x={1640} y={40} width={240} height={70} rx={10} fill={PAL.red} />
      <text x={1760} y={92} textAnchor="middle" fontFamily={FONT_UI} fontWeight={800} fontSize={40} fill="#fff">AO VIVO</text>
    </g>
  );
};

/** Item de checklist que entra com mola. */
export const CheckItem: React.FC<{ frame: number; at: number; x: number; y: number; text: string; color?: string }> = ({ frame, at, x, y, text, color = PAL.money }) => {
  const s = pop(frame, at);
  if (s <= 0.01) return null;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-40} y={-50} width={1100} height={100} rx={50} fill="#ffffff" opacity={0.12} />
      <circle cx={10} cy={0} r={38} fill={color} stroke={INK} strokeWidth={5} />
      <path d="M-6,0 L6,14 L28,-12" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      <text x={80} y={18} fontFamily={FONT_TITLE} fontWeight={700} fontSize={56} fill="#fff">{text}</text>
    </g>
  );
};

/** Gangorra: tilt em graus (+ = lado direito desce). */
export const Seesaw: React.FC<{ x: number; y: number; tilt: number; left: React.ReactNode; right: React.ReactNode; leftLabel: string; rightLabel: string }> = ({ x, y, tilt, left, right, leftLabel, rightLabel }) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M-80,160 L0,0 L80,160 Z" fill="#c4673f" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <g transform={`rotate(${tilt})`}>
      <rect x={-640} y={-26} width={1280} height={36} rx={12} fill={PAL.wood} stroke={INK} strokeWidth={6} />
      <g transform="translate(-500,-26)">{left}</g>
      <g transform="translate(500,-26)">{right}</g>
      <text x={-500} y={70} textAnchor="middle" fontFamily={FONT_UI} fontWeight={800} fontSize={40} fill="#fff">{leftLabel}</text>
      <text x={500} y={70} textAnchor="middle" fontFamily={FONT_UI} fontWeight={800} fontSize={40} fill="#fff">{rightLabel}</text>
    </g>
  </g>
);

/** Cédula estilizada de moeda histórica (desenho original, sem reproduzir a cédula real). */
export const OldNote: React.FC<{ name: string; year: string; color: string; scale?: number }> = ({ name, year, color, scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <rect x={-150} y={-80} width={300} height={160} rx={10} fill={color} stroke={INK} strokeWidth={5} />
    <rect x={-136} y={-66} width={272} height={132} rx={6} fill="none" stroke={shade(color, 0.6)} strokeWidth={3} />
    <circle cx={-80} cy={0} r={40} fill={shade(color, 1.25)} stroke={shade(color, 0.6)} strokeWidth={3} />
    <text x={40} y={-10} textAnchor="middle" fontFamily={FONT_UI} fontWeight={800} fontSize={30} fill={shade(color, 0.4)}>{name}</text>
    <text x={40} y={34} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={36} fill={shade(color, 0.4)}>{year}</text>
  </g>
);

export const wrap = (t: string, n: number) => {
  const out: string[] = [];
  let cur = "";
  for (const w of t.split(" ")) {
    if ((cur + " " + w).trim().length > n && cur) {
      out.push(cur);
      cur = w;
    } else cur = (cur + " " + w).trim();
  }
  if (cur) out.push(cur);
  return out;
};

export { EASE, noise };

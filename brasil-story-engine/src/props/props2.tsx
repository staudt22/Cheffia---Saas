/** Mais objetos: carrinho, maquininha de remarcar, saco de lixo, fogos, lancha, ovos, biscoito, videogame, botijão, pacotes. */
import React from "react";
import { PAL, shade } from "../core/color";
import { FONT_UI } from "../fonts";

const INK = PAL.ink;

export const ShoppingCart: React.FC<{ fill?: number; wheelRot?: number; seed?: number }> = ({ fill = 0, wheelRot = 0, seed = 1 }) => (
  <g>
    {fill > 0 &&
      Array.from({ length: Math.round(fill * 9) }).map((_, i) => (
        <rect key={i} x={-110 + (i % 5) * 42} y={-200 - Math.floor(i / 5) * 46 - ((i * seed) % 3) * 6} width={36} height={50} rx={5}
          fill={["#e5574d", "#ffd34d", "#4f7fbf", "#2aa79b", "#ff8a3d", "#a684d6"][(i + seed) % 6]} stroke={INK} strokeWidth={3} />
      ))}
    <path d="M-130,-160 L110,-160 L90,-60 L-110,-60 Z" fill="none" stroke="#9aa0a8" strokeWidth={8} strokeLinejoin="round" />
    {[-90, -50, -10, 30, 70].map((x) => <line key={x} x1={x} y1={-160} x2={x + 4} y2={-60} stroke="#9aa0a8" strokeWidth={4} />)}
    <line x1={-120} y1={-110} x2={100} y2={-110} stroke="#9aa0a8" strokeWidth={4} />
    <path d="M110,-160 L150,-200 L176,-200" fill="none" stroke={PAL.red} strokeWidth={10} strokeLinecap="round" />
    <path d="M-110,-60 L-100,-24 L80,-24" fill="none" stroke="#9aa0a8" strokeWidth={6} />
    {[-90, 70].map((x) => (
      <g key={x} transform={`translate(${x},-12) rotate(${wheelRot})`}>
        <circle r={13} fill="#2d2a38" stroke={INK} strokeWidth={3} />
        <line x1={-8} y1={0} x2={8} y2={0} stroke="#9aa0a8" strokeWidth={3} />
      </g>
    ))}
  </g>
);

/** Maquininha de remarcar preço (etiquetadora). Na mão: (0,0) = empunhadura. */
export const PriceGun: React.FC<{ squeeze?: number }> = ({ squeeze = 0 }) => (
  <g transform="translate(-10,-20)">
    <path d="M-10,0 L60,0 Q80,0 80,20 L80,40 L-10,40 Z" fill="#e5574d" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x={0} y={40} width={22} height={46} rx={8} fill="#2d2a38" stroke={INK} strokeWidth={4} />
    <rect x={28} y={42 - squeeze * 8} width={10} height={34} rx={4} fill="#9aa0a8" stroke={INK} strokeWidth={3} />
    <rect x={70} y={10} width={30} height={22} fill="#fff" stroke={INK} strokeWidth={3} />
    <circle cx={20} cy={18} r={10} fill="#fff" stroke={INK} strokeWidth={3} />
  </g>
);

export const TrashBag: React.FC<{ s?: number; color?: string }> = ({ s = 1, color = "#2d2a38" }) => (
  <g transform={`scale(${s})`}>
    <path d="M-50,0 Q-64,-60 -30,-86 Q0,-100 30,-86 Q64,-60 50,0 Z" fill={color} stroke={INK} strokeWidth={4} />
    <path d="M-12,-90 L0,-116 L12,-90" fill={color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-30,-60 Q-20,-40 -26,-20" fill="none" stroke={shade(color, 1.6)} strokeWidth={4} opacity={0.6} />
  </g>
);

/** Rojão/fogos explodindo no céu (t = frames desde o lançamento). */
export const Firework: React.FC<{ x: number; y: number; t: number; color?: string }> = ({ x, y, t, color = PAL.gold }) => {
  if (t < 0 || t > 40) return null;
  if (t < 10) return <line x1={x} y1={y + 300 - t * 30} x2={x} y2={y + 330 - t * 30} stroke="#fff6c8" strokeWidth={5} strokeLinecap="round" />;
  const p = (t - 10) / 30;
  return (
    <g opacity={1 - p}>
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const r = 30 + p * 140;
        return <circle key={i} cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r + p * p * 40} r={6 * (1 - p) + 2} fill={i % 2 ? color : "#fff"} />;
      })}
    </g>
  );
};

export const Speedboat: React.FC = () => (
  <g>
    <path d="M-200,0 L180,0 Q230,-10 250,-60 L-210,-60 Z" fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-200,-20 L230,-20" stroke={PAL.teal} strokeWidth={10} />
    <path d="M-80,-60 L-40,-120 L80,-120 L100,-60 Z" fill="#bfe6f7" stroke={INK} strokeWidth={4} />
    <rect x={-240} y={-90} width={30} height={60} rx={6} fill="#2d2a38" stroke={INK} strokeWidth={3} />
  </g>
);

export const EggCarton: React.FC = () => (
  <g>
    <path d="M-80,0 L80,0 L90,-40 L-90,-40 Z" fill="#c9b48a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {[-60, -30, 0, 30, 60].map((x) => <ellipse key={x} cx={x} cy={-46} rx={13} ry={17} fill="#fff6e6" stroke={INK} strokeWidth={3} />)}
  </g>
);

export const CookiePack: React.FC<{ color?: string }> = ({ color = "#e5574d" }) => (
  <g>
    <rect x={-60} y={-40} width={120} height={40} rx={14} fill={color} stroke={INK} strokeWidth={4} />
    <circle cx={-20} cy={-20} r={12} fill="#a86f48" stroke={INK} strokeWidth={2} />
    <circle cx={10} cy={-20} r={12} fill="#a86f48" stroke={INK} strokeWidth={2} />
    <path d="M-66,-36 L-60,-20 L-66,-4 M66,-36 L60,-20 L66,-4" stroke={INK} strokeWidth={3} fill="none" />
  </g>
);

export const GameConsole: React.FC = () => (
  <g>
    <rect x={-70} y={-36} width={140} height={46} rx={10} fill="#2d2a38" stroke={INK} strokeWidth={4} />
    <rect x={-30} y={-28} width={60} height={30} rx={4} fill="#4f7fbf" />
    <circle cx={-48} cy={-12} r={8} fill="#9aa0a8" />
    <circle cx={50} cy={-18} r={5} fill={PAL.red} />
    <circle cx={50} cy={-4} r={5} fill={PAL.gold} />
  </g>
);

export const GasCylinder: React.FC = () => (
  <g>
    <rect x={-46} y={-130} width={92} height={130} rx={30} fill="#e5574d" stroke={INK} strokeWidth={5} />
    <rect x={-20} y={-160} width={40} height={30} rx={6} fill="#9aa0a8" stroke={INK} strokeWidth={4} />
    <rect x={-46} y={-80} width={92} height={12} fill={shade("#e5574d", 0.75)} />
  </g>
);

export const GroceryPack: React.FC<{ label: string; color: string }> = ({ label, color }) => (
  <g>
    <path d="M-44,0 L44,0 L40,-90 L-40,-90 Z" fill={color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-34} y={-66} width={68} height={28} rx={4} fill="#fff" />
    <text y={-45} textAnchor="middle" fontFamily={FONT_UI} fontWeight={800} fontSize={16} fill={INK}>{label}</text>
  </g>
);

export const TVSet: React.FC<{ w?: number; h?: number; children?: React.ReactNode }> = ({ w = 1500, h = 860, children }) => (
  <g>
    <rect x={-w / 2 - 30} y={-h / 2 - 30} width={w + 60} height={h + 60} rx={40} fill="#2d2a38" stroke={INK} strokeWidth={8} />
    <clipPath id="tvclip"><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} /></clipPath>
    <g clipPath="url(#tvclip)">{children}</g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill="none" stroke="#111" strokeWidth={6} />
  </g>
);

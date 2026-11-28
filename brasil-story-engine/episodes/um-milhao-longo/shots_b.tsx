/** ATOS D–E: Escalada · Consequências inesperadas */
import React from "react";
import { Camera, ScreenLayer } from "../../src/camera/Camera";
import { Character } from "../../src/characters/Character";
import { CAST, extra } from "../../src/characters/cast";
import { poseTrack, exprTrack, walkBetween, jumpAt } from "../../src/characters/library";
import { useLine, useSpeaking } from "../../src/core/timeline";
import { clamp, prog, sec, track, pop, springAt } from "../../src/core/anim";
import { PAL } from "../../src/core/color";
import * as S from "../../src/scenes";
import { Phone, PriceTag, Bread, MoneyStack, Car } from "../../src/props/props";
import { TrashBag, ShoppingCart } from "../../src/props/props2";
import { NotifBubble, Stamp, ImpactLines, Counter, CompareBar } from "../../src/ui/overlays";
import { Seesaw } from "../../src/ui/screens";
import { GraphicShot, Split, BigText, SmallText, HouseIcon } from "./kit";
import { FONT_TITLE } from "../../src/fonts";
import type { ShotComponent } from "../../src/episode/types";

const Umbrella = () => (
  <g><rect x={-6} y={-200} width={12} height={240} fill={PAL.woodDark} stroke={PAL.ink} strokeWidth={3} /><path d="M-90,-190 Q0,-260 90,-190 Z" fill="#ffd34d" stroke={PAL.ink} strokeWidth={5} /></g>
);

// ------------------------------------------------------------ s15 ponto de ônibus vazio
const s15: ShotComponent = ({ frame: f, dur }) => {
  const l20 = useLine("l020");
  const l21 = useLine("l021");
  const rafa = walkBetween(f, l21.start - sec(0.3), dur + sec(1.5), 2150, 2620);
  const look = [sec(0.4), sec(1.4), sec(2.4)].filter((t) => f >= t).length % 2 === 0 ? 1 : -1;
  const follow = f > l21.start;
  return (
    <Camera frame={f} keys={[{ f: 0, x: 2700, y: 560, zoom: 1.0 }, { f: l20.end, x: 2720, y: 640, zoom: 1.45 }, { f: l21.start + sec(0.6), x: 2560, y: 620, zoom: 1.25 }, { f: dur, x: 2560, y: 620, zoom: 1.3 }]}>
      <S.Street frame={f} time="day">
        <Character def={CAST.voce} frame={f} x={2700} y={905} facing={follow ? -1 : (look as 1 | -1)} pose={f < l21.start ? "sitLean" : "sit"}
          expr={f < l20.end ? { base: "sleepy", lid: 0.5 } : follow ? "confused" : "neutral"} gaze={[0.7, 0]} shadow={false} />
        <g transform={`translate(${track(f, [[0, 2300], [dur, 3100, "linear"]])},${880 + Math.sin(f / 9) * 30}) rotate(${Math.sin(f / 7) * 30})`} opacity={0.9}>
          <path d="M-24,-20 Q0,-34 24,-20 L30,18 Q0,30 -30,18 Z" fill="#f4f1ea" stroke={PAL.ink} strokeWidth={3} />
        </g>
        {f > l21.start - sec(0.3) && <Character def={CAST.rafa} frame={f} x={rafa.x} y={S.STREET_WALK + 30} walk={rafa} pose={{ base: "holdFront" }} expr="smug" holdF={<Umbrella />} />}
      </S.Street>
      <ScreenLayer>
        <g transform="translate(1720,140)" opacity={clamp(1 - prog(f, l20.end, l20.end + 10))}>
          <circle r={70} fill="#fff" stroke={PAL.ink} strokeWidth={7} />
          <line x1={0} y1={0} x2={0} y2={-48} stroke={PAL.ink} strokeWidth={7} strokeLinecap="round" transform={`rotate(${Math.floor(f / 30) * 30})`} />
        </g>
      </ScreenLayer>
    </Camera>
  );
};

// ------------------------------------------------------------ s16 Rafa: hoje é praia
const s16: ShotComponent = ({ frame: f, dur }) => {
  const talk = useSpeaking("rafa", f);
  const l = useLine("l022");
  const away = walkBetween(f, l.end, dur + sec(2), 2560, 3200);
  return (
    <Camera frame={f} keys={[{ f: 0, x: 2700, y: 600, zoom: 1.75 }, { f: dur, x: 2740, y: 600, zoom: 1.65, ease: "linear" }]}>
      <S.Street frame={f} time="day">
        <Character def={CAST.voce} frame={f} x={2860} y={905} facing={-1} pose="sit" expr="confused" gaze={[0.7, -0.3]} shadow={false} />
        <Character def={CAST.rafa} frame={f} x={away.x} y={S.STREET_WALK + 30} walk={away} facing={f < l.end ? 1 : 1} pose={f < l.end ? { base: "wave", handB: "hold", armB: [20, 40] } : { base: "holdFront" }}
          wave={f < l.end ? 1 : 0} holdB={f < l.end ? <Umbrella /> : undefined} holdF={f >= l.end ? <Umbrella /> : undefined} expr={f < l.end ? "joy" : "happy"} talking={talk} />
        {f > 8 && <g transform={`translate(2600,${S.STREET_WALK - 560})`}><Stamp frame={f} at={8} x={0} y={0} text="FOLGA ETERNA" size={54} color="#fff" bg={PAL.teal} rot={-3} /></g>}
      </S.Street>
    </Camera>
  );
};

// ------------------------------------------------------------ s16b ruas entopem de carro
const s16b: ShotComponent = ({ frame: f, dur }) => {
  const b = useLine("l022b");
  const c = useLine("l022c");
  const jam = prog(f, b.start + sec(1.8), b.end, "out");
  const colors = ["#e5574d", "#4f7fbf", "#ffd34d", "#f4f1ea", "#2aa79b", "#a684d6", "#ff8a3d", "#2d2a38"];
  const cars = Array.from({ length: 10 }).map((_, i) => ({ x: -200 + i * 470 + (1 - jam) * (i % 2 ? 1800 : -1800), color: colors[i % colors.length], flip: i % 2 === 1 }));
  return (
    <Camera frame={f} keys={[{ f: 0, x: 1400, y: 620, zoom: 0.9 }, { f: dur, x: 2000, y: 680, zoom: 1.0, ease: "linear" }]} shakes={[{ at: b.start + sec(3.0), amp: 6 }]}>
      <S.Street frame={f} time="day" cars={cars}>
        <Character def={CAST.voce} frame={f} x={1850} y={S.STREET_WALK} facing={1} pose={f < c.start ? "handsOnHead" : "shrug"} expr={f < c.start ? "disbelief" : "smug"} gaze={[0.6, 0.6]} />
        <Character def={extra(7)} frame={f} x={2250} y={S.STREET_WALK} facing={-1} pose={{ base: "carry" }} expr="worried" holdF={<g transform="translate(-30,-40)"><rect x={-20} y={-30} width={140} height={70} rx={10} fill="#2d2a38" stroke={PAL.ink} strokeWidth={4} /><text x={50} y={14} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={28} fill="#fff">VAGA?</text></g>} />
      </S.Street>
      <ScreenLayer>
        <Stamp frame={f} at={b.start + sec(1.5)} x={1420} y={200} text="CONCESSIONÁRIAS: ESGOTADO" size={64} color="#fff" bg={PAL.red} rot={3} />
      </ScreenLayer>
    </Camera>
  );
};

// ------------------------------------------------------------ s17 cidade vazia
const s17: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l023");
  const half = l.start + Math.round((l.end - l.start) * 0.5);
  return (
    <Camera frame={f} keys={[{ f: 0, x: 700, y: 560, zoom: 1.15 }, { f: dur, x: 1250, y: 560, zoom: 1.05, ease: "linear" }]}>
      <S.City frame={f} time="morning" traffic={0}>
        <g transform={`translate(${900 + f * 3},${S.CITY_GROUND - 20})`}><Character def={extra(10)} frame={f} x={0} y={0} walk={{ phase: f / 18, amount: 1 }} pose={{ base: "holdFront" }} holdF={<Umbrella />} expr="joy" /></g>
      </S.City>
      <ScreenLayer>
        <g opacity={clamp((f - 6) / 8)}>
          <rect x={60} y={60} width={460} height={110} rx={20} fill="#1d2347" opacity={0.85} />
          <text x={290} y={135} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={56} fill="#fff">SEGUNDA, 8:00</text>
        </g>
        <Stamp frame={f} at={half} x={1350} y={900} text="50% NÃO FOI TRABALHAR" size={64} color="#fff" bg={PAL.red} rot={-2} />
      </ScreenLayer>
    </Camera>
  );
};

// ------------------------------------------------------------ s18 profissões
const s18: ShotComponent = ({ frame: f, dur }) => {
  const a = useLine("l024");
  const b = useLine("l025");
  const tagAt = a.start + Math.round((a.end - a.start) * 0.75);
  const jobs = [
    { d: { ...extra(4), id: "lixeiro", shirt: { style: "polo" as const, color: "#ff8a3d" }, accessories: { cap: "#ff8a3d" } }, label: "Lixeiro", prop: <TrashBag s={0.6} /> },
    { d: { ...extra(13), id: "caixa", shirt: { style: "polo" as const, color: "#e5574d" } }, label: "Caixa", prop: undefined },
    { d: { ...extra(16), id: "entregador", shirt: { style: "jacket" as const, color: "#ffd34d" }, accessories: { cap: "#e5574d" } }, label: "Entregador", prop: <g transform="translate(0,-30)"><rect x={-40} y={-40} width={80} height={70} fill="#c9a27a" stroke={PAL.ink} strokeWidth={4} /></g> },
    { d: { ...extra(19), id: "pedreiro", shirt: { style: "tank" as const, color: "#f4f1ea" }, accessories: { cap: "#ffd34d" } }, label: "Pedreiro", prop: <rect x={-30} y={-30} width={60} height={34} fill="#c4673f" stroke={PAL.ink} strokeWidth={4} /> },
  ];
  const sleepy = f > b.start + 6;
  return (
    <GraphicShot frame={f} dur={dur} color="#24304f" color2="#2f3d63">
      {jobs.map((j, i) => {
        const x = 330 + i * 420;
        const at = a.start + sec([0.2, 1.0, 2.0, 2.9][i]);
        const s = pop(f, at);
        if (s < 0.01) return null;
        return (
          <g key={i}>
            <Character def={j.d} frame={f + i * 13} x={x} y={900} scale={0.95 * s} pose={sleepy ? "sad" : j.prop ? { base: "holdFront" } : "wave"} holdF={j.prop} wave={!sleepy && !j.prop ? 1 : 0} expr={sleepy ? "sleepy" : f > tagAt ? "ecstatic" : "happy"} />
            <SmallText x={x} y={980} text={j.label} color="#fff" size={44} />
            {f > tagAt && (
              <g transform={`translate(${x},430) scale(${pop(f, tagAt + i * 3)})`}>
                <rect x={-90} y={-36} width={180} height={64} rx={20} fill={PAL.money} stroke={PAL.ink} strokeWidth={5} />
                <text textAnchor="middle" y={12} fontFamily={FONT_TITLE} fontWeight={700} fontSize={36} fill="#fff">R$ 1 mi</text>
              </g>
            )}
          </g>
        );
      })}
      {sleepy && (
        <g transform={`translate(960,220) scale(${pop(f, b.start + 6)}) rotate(${Math.sin(f * 1.3) * 6})`}>
          <circle r={90} fill="#fff" stroke={PAL.ink} strokeWidth={8} />
          <circle cx={-60} cy={-80} r={26} fill={PAL.red} stroke={PAL.ink} strokeWidth={5} />
          <circle cx={60} cy={-80} r={26} fill={PAL.red} stroke={PAL.ink} strokeWidth={5} />
          <text y={30} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={70} fill={PAL.ink}>5:00</text>
          <line x1={-110} y1={-110} x2={110} y2={110} stroke={PAL.red} strokeWidth={16} strokeLinecap="round" opacity={clamp((f - b.start - 20) / 6)} />
        </g>
      )}
    </GraphicShot>
  );
};

// ------------------------------------------------------------ s19 lixo acumula / entrega cancelada
const s19: ShotComponent = ({ frame: f, dur }) => {
  const a = useLine("l026");
  const b = useLine("l027");
  const bags = Array.from({ length: 14 }).map((_, i) => ({ x: 400 + (i % 7) * 120 + (i > 6 ? 60 : 0), y: S.STREET_WALK - 30 - (i > 6 ? 50 : 0), at: a.start + sec(0.5) + i * 4 }));
  const flies = f > a.end;
  return (
    <Camera frame={f} keys={[{ f: 0, x: 760, y: 640, zoom: 1.2 }, { f: b.start, x: 820, y: 660, zoom: 1.35 }, { f: dur, x: 900, y: 600, zoom: 1.7, ease: "inOut" }]}>
      <S.Street frame={f} time="day">
        {bags.map((bg, i) => f > bg.at && <g key={i} transform={`translate(${bg.x},${bg.y + 40}) scale(${pop(f, bg.at)})`}><TrashBag s={0.9} color={i % 3 ? "#2d2a38" : "#3d4a66"} /></g>)}
        {flies && Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={700 + Math.sin((f + i * 20) / 5) * 140} cy={S.STREET_WALK - 160 + Math.cos((f + i * 13) / 4) * 40} r={4} fill={PAL.ink} />)}
        <Character def={CAST.voce} frame={f} x={1080} y={S.STREET_WALK} facing={-1} pose={f < b.start ? { base: "facepalm" } : { base: "holdPhone" }} holdF={f >= b.start ? <Phone glow={0.6} /> : undefined}
          expr={f < b.start ? "worried" : f < b.start + sec(1.5) ? "neutral" : "sad"} gaze={f < b.start ? [0.8, 0.5] : [0.5, 0.8]} />
        <NotifBubble frame={f} at={b.start + sec(1.5)} x={1080} y={420} title="CompraJá" body="Entrega CANCELADA" scale={0.7} color={PAL.red} />
      </S.Street>
    </Camera>
  );
};

// ------------------------------------------------------------ s19b Bia tenta desfazer a demissão
const s19b: ShotComponent = ({ frame: f, dur }) => {
  const d = useLine("l027d");
  const talk = useSpeaking("bia", f);
  const closed = d.start + Math.round((d.end - d.start) * 0.55);
  return (
    <Camera frame={f} keys={[{ f: 0, x: 980, y: 600, zoom: 1.5 }, { f: d.start, x: 1000, y: 580, zoom: 1.75, ease: "inOut" }, { f: dur, x: 1000, y: 580, zoom: 1.8 }]}>
      <S.Kitchen frame={f}>
        <Character def={CAST.bia} frame={f} x={1000} y={S.KITCHEN_FLOOR + 30} facing={1} pose={{ base: "phoneUp", armF: [20, 160] }} holdF={<Phone />} expr={f < d.start ? "nervous" : "crying"} talking={talk} gaze={[0.3, 0.4]} />
      </S.Kitchen>
      <ScreenLayer>
        {f > closed && (
          <g transform={`translate(1400,420) rotate(-4) scale(${pop(f, closed)})`}>
            <rect x={-330} y={-170} width={660} height={300} rx={20} fill="#fff6dd" stroke={PAL.ink} strokeWidth={8} />
            <text y={-60} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={84} fill={PAL.red}>FECHADO</text>
            <text y={20} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={40} fill={PAL.ink}>O dono ficou</text>
            <text y={74} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={40} fill={PAL.ink}>milionário. Tchau!</text>
          </g>
        )}
      </ScreenLayer>
    </Camera>
  );
};

// ------------------------------------------------------------ s20 mercado lotado
const s20: ShotComponent = ({ frame: f, dur }) => {
  const b = useLine("l029");
  const fill = 1 - 0.85 * prog(f, b.start + sec(3.0), b.end, "inOut");
  const shoppers = [0, 1, 2, 3, 4].map((i) => {
    const per = sec(3.2 + i * 0.4);
    const t = ((f + i * 23) % per) / per;
    const dirR = Math.floor((f + i * 23) / per) % 2 === 0;
    const x = dirR ? 200 + t * 1300 : 1500 - t * 1300;
    return { x, facing: (dirR ? 1 : -1) as 1 | -1, phase: (f + i * 23) / 14, i };
  });
  return (
    <Camera frame={f} keys={[{ f: 0, x: 900, y: 560, zoom: 1.0 }, { f: b.start, x: 900, y: 600, zoom: 1.05 }, { f: dur, x: 700, y: 620, zoom: 1.35, ease: "inOut" }]}>
      <S.Supermarket frame={f} fill={fill}
        behind={shoppers.slice(0, 2).map((s) => <g key={s.i}><Character def={extra(s.i + 21)} frame={f} x={s.x} y={S.MARKET_FLOOR - 60} scale={0.85} facing={s.facing} walk={{ phase: s.phase, amount: 1, run: 0.3 }} pose={{ base: "carry" }} expr="determined" /><g transform={`translate(${s.x + s.facing * 120},${S.MARKET_FLOOR - 60}) scale(${s.facing * 0.85},0.85)`}><ShoppingCart fill={1} seed={s.i} /></g></g>)}>
        {shoppers.slice(2).map((s) => (
          <g key={s.i}>
            <Character def={extra(s.i + 30)} frame={f} x={s.x} y={S.MARKET_FLOOR + 50} facing={s.facing} walk={{ phase: s.phase, amount: 1, run: 0.4 }} pose={{ base: "carry" }} expr={s.i % 2 ? "greedy" : "determined"} />
            <g transform={`translate(${s.x + s.facing * 130},${S.MARKET_FLOOR + 50}) scale(${s.facing},1)`}><ShoppingCart fill={1} seed={s.i} wheelRot={f * 10} /></g>
          </g>
        ))}
        <Character def={CAST.voce} frame={f} x={760} y={S.MARKET_FLOOR + 90} facing={1} pose={fill > 0.6 ? "shocked" : "handsOnHead"} expr={fill > 0.6 ? "surprised" : "nervous"} gaze={[0.6, -0.3]} />
        <g transform={`translate(920,${S.MARKET_FLOOR + 90})`}><ShoppingCart fill={0} /></g>
      </S.Supermarket>
    </Camera>
  );
};

// ------------------------------------------------------------ s21 Seu Valdir faz as contas
const s21: ShotComponent = ({ frame: f, dur }) => {
  const a = useLine("l030");
  const b = useLine("l031");
  const talk = useSpeaking("valdir", f);
  return (
    <Camera frame={f} keys={[{ f: 0, x: 1150, y: 560, zoom: 1.05 }, { f: b.start, x: 1010, y: 520, zoom: 1.7, ease: "inOut" }, { f: dur, x: 1010, y: 520, zoom: 1.85 }]}>
      <S.Bakery frame={f}
        behind={<Character def={CAST.valdir} frame={f} x={1000} y={S.BAKERY_FLOOR - 20} pose={poseTrack(f, [[0, "think"], [b.start, { base: "holdFront", armF: [60, 70] }], [b.end - sec(1.2), "shrug"]])} holdF={<g transform="translate(-10,-50)"><rect x={-26} y={-40} width={52} height={76} rx={8} fill="#2d2a38" stroke={PAL.ink} strokeWidth={4} /><rect x={-18} y={-32} width={36} height={18} fill="#7cf0a8" /></g>}
          expr={f < b.start ? { base: "confused", lid: 0.3 } : f < b.end - sec(1.2) ? "worried" : "smug"} talking={talk} gaze={f < b.start ? [0.3, 0.8] : [0.8, 0]} />}>
        <Character def={CAST.voce} frame={f} x={1600} y={S.BAKERY_FLOOR + 40} facing={-1} pose="relaxed" expr={f < b.end - sec(1.2) ? "neutral" : "worried"} gaze={[0.9, 0]} />
      </S.Bakery>
      <ScreenLayer>
        {f > a.start + sec(0.8) && f < b.start + 10 && ["?", "+", "÷"].map((c, i) => <BigText key={i} x={830 + i * 140} y={300 - ((f + i * 10) % 40)} text={c} size={70 * pop(f, a.start + sec(0.8) + i * 6)} color={PAL.gold} />)}
      </ScreenLayer>
    </Camera>
  );
};

// ------------------------------------------------------------ s22 a lousa sobe
const s22: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l032");
  const p1 = l.start + sec(2.3);
  const p2 = l.end - sec(0.6);
  const price = f < p1 ? "R$ 0,80" : f < p2 ? "R$ 5,00" : "R$ 50,00";
  return (
    <Camera frame={f} keys={[{ f: 0, x: 280, y: 380, zoom: 1.9 }, { f: dur, x: 280, y: 380, zoom: 2.2, ease: "linear" }]} shakes={[{ at: p1, amp: 10 }, { at: p2, amp: 14 }]}>
      <S.Bakery frame={f} prices={[{ item: "Pão francês", price, highlight: f > p1 ? 0.7 + 0.3 * Math.sin(f / 3) : 0 }, { item: "Pão de queijo", price: f < p2 ? "R$ 2,50" : "R$ 150,00" }, { item: "Cafezinho", price: f < p2 ? "R$ 3,00" : "R$ 180,00" }, { item: "Sonho", price: f < p2 ? "R$ 5,00" : "R$ 300,00" }]} />
    </Camera>
  );
};

// ------------------------------------------------------------ s23 pão a 900
const s23: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l033");
  const hit = l.end - sec(0.4);
  const talk = useSpeaking("valdir", f);
  return (
    <Camera frame={f} keys={[{ f: 0, x: 1010, y: 520, zoom: 1.75 }, { f: hit - 2, x: 1010, y: 520, zoom: 1.8 }, { f: hit + 4, x: 1600, y: 560, zoom: 2.6, ease: "snap" }, { f: dur, x: 1600, y: 560, zoom: 2.8 }]} shakes={[{ at: hit + 4, amp: 22, dur: 16 }]}>
      <S.Bakery frame={f} prices={[{ item: "Pão francês", price: "R$ 900,00", highlight: 1 }, { item: "Pão de queijo", price: "R$ 2.800,00" }, { item: "Cafezinho", price: "R$ 3.500,00" }, { item: "Sonho", price: "R$ 6.000,00" }]}
        behind={<Character def={CAST.valdir} frame={f} x={1000} y={S.BAKERY_FLOOR - 20} pose={{ base: "point", armF: [70, 10] }} expr={{ base: "smug", mouthCurve: 0.5 }} talking={talk} gaze={[0.8, 0]} />}
        onCounter={<g transform={`translate(800,${S.BAKERY_COUNTER.top - 14})`}><Bread /></g>}>
        <Character def={CAST.voce} frame={f} x={1600 + (f > hit ? 40 * clamp((f - hit) / 6) : 0)} y={S.BAKERY_FLOOR + 40} facing={-1} pose={f < hit ? "relaxed" : "jumpBack"} expr={f < hit ? "surprised" : "shocked"} gaze={[0.9, 0]} shake={f > hit + 6 ? 0.6 : 0} />
        <ImpactLines frame={f} at={hit + 4} x={1600} y={S.BAKERY_FLOOR - 330} r={200} />
      </S.Bakery>
    </Camera>
  );
};

// ------------------------------------------------------------ s24 ninguém tem um milhão
const s24: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l034");
  const ninguem = l.start + Math.round((l.end - l.start) * 0.55);
  const people = [1, 2, 4, 5, 6, 9, 10];
  return (
    <GraphicShot frame={f} dur={dur}>
      {people.map((id, i) => {
        const x = 300 + i * 220;
        const p = pop(f, 2 + i * 3);
        return (
          <g key={id}>
            <Character def={extra(id)} frame={f + i * 11} x={x} y={930} scale={0.62 * p} pose={f < ninguem ? "cheer" : "shrug"} expr={f < ninguem ? "happy" : "confused"} />
            <g transform={`translate(${x},560) scale(${p})`} opacity={f < ninguem ? 1 : 0.35}>
              <rect x={-90} y={-36} width={180} height={64} rx={20} fill={f < ninguem ? PAL.money : "#8a8494"} stroke={PAL.ink} strokeWidth={5} />
              <text textAnchor="middle" y={12} fontFamily={FONT_TITLE} fontWeight={700} fontSize={36} fill="#fff">R$ 1 mi</text>
            </g>
          </g>
        );
      })}
      <Stamp frame={f} at={ninguem} x={960} y={300} text="= NINGUÉM TEM" size={110} color="#fff" bg={PAL.red} rot={-3} />
    </GraphicShot>
  );
};

// ------------------------------------------------------------ s25 213 trilhões vs PIB
const s25: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l035");
  const barsIn = l.start + sec(4.4);
  return (
    <GraphicShot frame={f} dur={dur}>
      <Counter frame={f} to={213.4} f0={l.start + 4} f1={l.start + sec(3.0)} x={960} y={250} size={150} fmt={(v) => `R$ ${v.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} TRILHÕES`} color={PAL.gold} />
      <SmallText x={960} y={330} text="213,4 milhões de pessoas × R$ 1 milhão" size={40} />
      <CompareBar frame={f} at={barsIn} x={180} y={530} w={60} color="#7fa8c0" label="Tudo que o Brasil produziu em 2025 (PIB)" value="R$ 12,7 tri" />
      <CompareBar frame={f} at={barsIn + 14} x={180} y={770} w={1010} color={PAL.money} label="Dinheiro que surgiu do nada" value="R$ 213 tri" />
      <Stamp frame={f} at={barsIn + 30} x={1650} y={680} text="≈17×" size={130} color={PAL.gold} rot={6} />
      <SmallText x={1880} y={1050} text="Fontes: IBGE (população 2025, PIB 2025)" size={24} anchor="end" color="#9aa6e0" />
    </GraphicShot>
  );
};

// ------------------------------------------------------------ s26 mesma quantidade → inflação
const s26: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l036");
  const infl = l.end - sec(0.75);
  const icons = [
    { n: "pão", el: <g transform="scale(2.4)"><Bread /></g> },
    { n: "casa", el: <HouseIcon s={1.3} /> },
    { n: "carro", el: <g transform="scale(0.55)"><Car color="#4f7fbf" /></g> },
    { n: "gente", el: <Character def={extra(12)} frame={f} x={0} y={0} scale={0.5} pose="idle" expr="neutral" /> },
  ];
  return (
    <GraphicShot frame={f} dur={dur} shakes={[{ at: infl, amp: 26, dur: 18 }]}>
      <BigText x={960} y={230} text="MESMA QUANTIDADE" size={90} color="#fff" opacity={clamp((f - l.start - sec(0.8)) / 6)} />
      {icons.map((ic, i) => (
        <g key={i} transform={`translate(${360 + i * 400},${620}) scale(${pop(f, l.start + sec(1.0 + i * 0.6))})`}>
          {ic.el}
          <SmallText x={0} y={110} text={ic.n} color="#fff" size={42} />
        </g>
      ))}
      <Stamp frame={f} at={infl} x={960} y={900} text="INFLAÇÃO" size={150} color="#fff" bg={PAL.red} rot={-2} />
    </GraphicShot>
  );
};

// ------------------------------------------------------------ s27 gangorra
const s27: ShotComponent = ({ frame: f, dur }) => {
  const a = useLine("l037");
  const b = useLine("l038");
  const grow = prog(f, a.start + sec(2.4), a.end, "out");
  const tilt = -14 * springAt(f, a.start + sec(2.6), { stiffness: 60, damping: 7 }) * clamp(grow * 2);
  const priceUp = prog(f, b.start + sec(0.9), b.end, "out");
  return (
    <GraphicShot frame={f} dur={dur} color="#203a3f" color2="#2a4d53" shakes={[{ at: b.start + sec(0.9), amp: 12 }]}>
      <BigText x={960} y={200} text="A GANGORRA" size={90} color={PAL.gold} opacity={clamp(f / 8)} />
      <Seesaw x={960} y={700} tilt={tilt} leftLabel="DINHEIRO" rightLabel="COISAS"
        left={<g transform={`scale(${1 + grow * 0.8})`}><MoneyStack layers={Math.round(3 + grow * 9)} scale={1.2} /></g>}
        right={<g><g transform="translate(-60,-10) scale(1.6)"><Bread /></g><g transform="translate(60,0)"><HouseIcon s={0.8} /></g></g>} />
      {priceUp > 0 && [0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${1300 + i * 170},${560 - priceUp * (220 + i * 60)}) scale(0.8)`} opacity={clamp(priceUp * 3)}>
          <PriceTag price={["R$ 90", "R$ 900", "R$ 9 mil"][i]} color={PAL.red} swing={Math.sin((f + i * 9) / 6) * 8} />
        </g>
      ))}
    </GraphicShot>
  );
};

// ------------------------------------------------------------ s27b quem ganha e quem perde
const s27b: ShotComponent = ({ frame: f, dur }) => {
  const c = useLine("l038c");
  const d = useLine("l038d");
  const shrink = prog(f, d.start + sec(1.6), d.end, "inOut");
  return (
    <GraphicShot frame={f} dur={dur}>
      <BigText x={960} y={170} text="QUEM GANHA × QUEM PERDE" size={80} color="#fff" opacity={clamp((f - 4) / 8)} />
      <line x1={960} y1={240} x2={960} y2={1020} stroke="#fff" strokeWidth={6} opacity={0.35} />
      <g opacity={clamp((f - c.start) / 8)}>
        <SmallText x={480} y={300} text="QUEM DEVIA" color={PAL.money} size={54} />
        <Character def={extra(18)} frame={f} x={480} y={900} scale={0.95} pose={f > c.start + sec(1.5) ? "cheer" : "idle"} expr={f > c.start + sec(1.5) ? "joy" : "neutral"} />
        <g transform={`translate(700,${560 - prog(f, c.start + sec(2.4), c.end) * 120})`}>
          <path d="M0,-60 L50,0 L20,0 L20,80 L-20,80 L-20,0 L-50,0 Z" fill={PAL.money} stroke={PAL.ink} strokeWidth={5} />
        </g>
      </g>
      <g opacity={clamp((f - d.start) / 8)}>
        <SmallText x={1440} y={300} text="QUEM GUARDOU" color="#ff8f85" size={54} />
        <Character def={CAST.joao} frame={f} x={1440} y={900} scale={1} pose={f > d.start + sec(1.6) ? "sad" : "holdFront"} expr={f > d.start + sec(1.6) ? "sad" : "neutral"}
          holdF={f <= d.start + sec(1.6) ? undefined : undefined} />
        <g transform={`translate(1660,560) scale(${1 - shrink * 0.6})`}>
          <ellipse cx={0} cy={0} rx={80} ry={60} fill="#f2a0b4" stroke={PAL.ink} strokeWidth={6} />
          <circle cx={60} cy={-10} r={20} fill="#f2a0b4" stroke={PAL.ink} strokeWidth={5} />
          <rect x={-20} y={-66} width={40} height={10} rx={4} fill={PAL.ink} />
          <text y={24} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={30} fill={PAL.ink}>poupança</text>
        </g>
        <g transform={`translate(1660,${760 + shrink * 80})`} opacity={shrink}>
          <path d="M0,60 L50,0 L20,0 L20,-80 L-20,-80 L-20,0 L-50,0 Z" fill={PAL.red} stroke={PAL.ink} strokeWidth={5} />
        </g>
      </g>
    </GraphicShot>
  );
};

// ------------------------------------------------------------ s27c o resto do mundo / importados
const s27c: ShotComponent = ({ frame: f, dur }) => {
  const e = useLine("l038e");
  const g = useLine("l038f");
  const realScale = 1 - 0.55 * prog(f, e.start + sec(2.5), e.end, "inOut");
  const items = ["Celular", "Remédio", "Peça de carro"];
  return (
    <GraphicShot frame={f} dur={dur} color="#1f3550" color2="#2a4568">
      <g transform="translate(560,520)">
        <circle r={260} fill="#3f8fd1" stroke={PAL.ink} strokeWidth={8} />
        <path d="M-180,-80 Q-120,-160 -40,-120 Q0,-60 -60,0 Q-140,40 -180,-80 Z M40,40 Q120,0 180,60 Q160,160 80,180 Q20,120 40,40 Z M60,-200 Q140,-180 160,-120 Q100,-100 60,-200 Z" fill={PAL.grass} stroke={PAL.ink} strokeWidth={5} transform={`rotate(${f * 0.4})`} />
        {["US$", "€", "¥"].map((c, i) => (
          <g key={c} transform={`rotate(${f * 1.2 + i * 120}) translate(320,0) rotate(${-f * 1.2 - i * 120})`}>
            <circle r={56} fill={PAL.gold} stroke={PAL.ink} strokeWidth={6} />
            <text y={16} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={40} fill={PAL.ink}>{c}</text>
          </g>
        ))}
        <g transform={`translate(0,0) scale(${realScale})`}>
          <circle r={90} fill={PAL.money} stroke={PAL.ink} strokeWidth={7} />
          <text y={22} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={64} fill="#fff">R$</text>
        </g>
      </g>
      {items.map((it, i) => {
        const at = g.start + sec(1.0 + i);
        const up = prog(f, at, at + 20, "out");
        return f > at - 10 && (
          <g key={it} transform={`translate(1350,${330 + i * 230})`} opacity={clamp((f - at + 10) / 6)}>
            <SmallText x={-40} y={20} text={it} color="#fff" size={48} anchor="end" />
            <g transform={`translate(160,${-up * 30})`}><PriceTag price={up > 0.5 ? "↑↑↑" : "R$"} color={up > 0.5 ? PAL.red : PAL.gold} scale={0.8} swing={Math.sin((f + i * 7) / 6) * 6} /></g>
          </g>
        );
      })}
    </GraphicShot>
  );
};

export const SHOTS_B = { s15, s16, s16b, s17, s18, s19, s19b, s20, s21, s22, s23, s24, s25, s26, s27, s27b, s27c };
export { Split, poseTrack, exprTrack, jumpAt };

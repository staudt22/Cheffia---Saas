/** ATOS F–I: Problema central · Clímax · Conclusão · Última surpresa */
import React from "react";
import { Camera, ScreenLayer } from "../../src/camera/Camera";
import { Character } from "../../src/characters/Character";
import { CAST, extra } from "../../src/characters/cast";
import { poseTrack, exprTrack, walkBetween } from "../../src/characters/library";
import { useLine, useSpeaking } from "../../src/core/timeline";
import { clamp, prog, sec, track, pop, noise } from "../../src/core/anim";
import { PAL } from "../../src/core/color";
import * as S from "../../src/scenes";
import { Phone, Bread, BreadBag, Chair, Mug, Bus } from "../../src/props/props";
import { PriceGun, EggCarton, CookiePack, GameConsole, GasCylinder, GroceryPack, ShoppingCart } from "../../src/props/props2";
import { NotifBubble, PhoneScreen, Stamp, Counter, ImpactLines } from "../../src/ui/overlays";
import { NewsBroadcast, BigInfoScreen, OldNote } from "../../src/ui/screens";
import { buzzAt, PhoneShot, GraphicShot, BigText, SmallText } from "./kit";
import { FONT_TITLE, FONT_UI } from "../../src/fonts";
import type { ShotComponent } from "../../src/episode/types";

// ------------------------------------------------------------ s28 boleto do aluguel chega
const s28: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l039");
  const buzz = buzzAt(f, [l.end - sec(0.6)]);
  return (
    <Camera frame={f} keys={[{ f: 0, x: 1500, y: 600, zoom: 1.2 }, { f: dur, x: 1650, y: 560, zoom: 1.6, ease: "inOut" }]}>
      <S.Kitchen frame={f} time="day">
        <g transform={`translate(1880,${S.KITCHEN_FLOOR})`}><Chair /></g>
        <Character def={CAST.voce} frame={f} x={1820} y={S.KITCHEN_FLOOR + 10} facing={-1} pose={{ base: "sitLean", handF: "hold" }} holdF={f < l.end - sec(0.6) ? <Mug /> : <Phone glow={buzz ? 1 : 0.6} buzz={buzz} />}
          expr={f < l.end - sec(0.6) ? "calm" : "surprised"} gaze={[0.6, 0.6]} shadow={false} />
      </S.Kitchen>
    </Camera>
  );
};

// ------------------------------------------------------------ s29 trezentos mil
const s29: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l040");
  return (
    <PhoneShot frame={f} dur={dur} color="#4a1d1d" color2="#6a2a2a" shakes={[{ at: l.start, amp: 18 }]}>
      <BigInfoScreen frame={f} at={l.start} header="Boleto" color="#c4452f" label="Aluguel — vence amanhã" value="R$ 300.000,00" valueColor={PAL.red} sub="Reajuste de 24.900% (sim, você leu certo)" />
    </PhoneShot>
  );
};

// ------------------------------------------------------------ s30 a ficha cai
const s30: ShotComponent = ({ frame: f, dur }) => {
  const a = useLine("l041");
  const b = useLine("l042");
  return (
    <Camera frame={f} keys={[{ f: 0, x: 1700, y: 560, zoom: 1.5 }, { f: dur, x: 1760, y: 520, zoom: 2.2, ease: "linear" }]}>
      <S.Kitchen frame={f} time="day">
        <g transform={`translate(1880,${S.KITCHEN_FLOOR})`}><Chair /></g>
        <Character def={CAST.voce} frame={f} x={1820} y={S.KITCHEN_FLOOR + 10} facing={-1} pose={f < b.start ? { base: "sitLean", handF: "hold" } : { base: "sitLean", armF: [55, 140], handF: "open", headTilt: 14 }}
          holdF={f < b.start ? <Phone glow={0.5} /> : undefined} expr={f < a.mid ? "worried" : f < b.start ? "sad" : "crying"} gaze={[0.6, 0.7]} shadow={false} />
      </S.Kitchen>
      <ScreenLayer>
        {f > b.start && (
          <g transform="translate(700,330)" opacity={clamp((f - b.start) / 8)}>
            <rect x={-520} y={-170} width={1040} height={330} rx={30} fill="#1d2347" opacity={0.88} />
            <text x={-260} y={-70} textAnchor="middle" fontFamily={FONT_UI} fontWeight={800} fontSize={38} fill="#cfd6ff">HOJE</text>
            <text x={260} y={-70} textAnchor="middle" fontFamily={FONT_UI} fontWeight={800} fontSize={38} fill="#cfd6ff">SEMANA PASSADA</text>
            <text x={-260} y={40} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={66} fill={PAL.gold}>R$ 1 milhão</text>
            <text x={0} y={40} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={66} fill="#fff">=</text>
            <text x={260} y={40} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={66} fill={PAL.gold}>R$ 20 mil</text>
            <text x={0} y={120} textAnchor="middle" fontFamily={FONT_UI} fontWeight={700} fontSize={30} fill="#cfd6ff">em poder de compra</text>
          </g>
        )}
      </ScreenLayer>
    </Camera>
  );
};

// ------------------------------------------------------------ s31 Seu João já viu esse filme
const s31: ShotComponent = ({ frame: f, dur }) => {
  const a = useLine("l043");
  const b = useLine("l044");
  const talk = useSpeaking("joao", f);
  const w = walkBetween(f, 0, a.end, 1650, 1300);
  return (
    <Camera frame={f} keys={[{ f: 0, x: 1350, y: 640, zoom: 1.3 }, { f: b.start, x: 1180, y: 640, zoom: 1.6, ease: "inOut" }, { f: dur, x: 1160, y: 600, zoom: 1.9, ease: "linear" }]}>
      <S.Street frame={f} time="day">
        <g transform={`translate(1080,${S.STREET_WALK})`}><Chair color="#2aa79b" /></g>
        <Character def={CAST.joao} frame={f} x={1060} y={S.STREET_WALK - 8} facing={1} pose={f < b.start ? "sitLean" : poseTrack(f, [[b.start, { base: "sit", armF: [70, 60], handF: "point" }], [b.start + sec(3.5), { base: "sit", armF: [40, 90] }]])}
          expr={f < b.start ? "calm" : "suspicious"} talking={talk} gaze={[0.8, -0.2]} shadow={false} />
        <Character def={CAST.voce} frame={f} x={w.x} y={S.STREET_WALK} facing={-1} walk={w} pose="relaxed" expr={f < b.start ? "sad" : "neutral"} gaze={[0.9, 0.2]} />
      </S.Street>
    </Camera>
  );
};

// ------------------------------------------------------------ s32 flashback: a maquininha (sépia)
const s32: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l045");
  const clicks = [3.4, 3.7, 6.0, 6.3].map((t) => l.start + sec(t));
  const n = clicks.filter((c) => f >= c).length;
  const tags = [["CR$ 1.200", "CR$ 1.900", "CR$ 2.600", "CR$ 3.300", "CR$ 4.100"][n], "CR$ 890", "CR$ 3.450", "CR$ 640"];
  const squeeze = clicks.some((c) => f >= c && f < c + 4) ? 1 : 0;
  const lady = walkBetween(f, l.start + sec(4.2), dur, 300, 1250, { run: 0.6 });
  return (
    <Camera frame={f} keys={[{ f: 0, x: 760, y: 560, zoom: 1.15 }, { f: dur, x: 760, y: 560, zoom: 1.45, ease: "linear" }]}>
      <S.Supermarket frame={f} sepia tags={tags} tagHighlight={squeeze ? 0 : -1} title="SUPERMERCADO">
        <Character def={{ ...extra(22), id: "remarcador", shirt: { style: "polo", color: "#c9a27a" }, accessories: { cap: "#7a3b1e" } }} frame={f} x={1020} y={S.MARKET_FLOOR + 50} facing={-1}
          pose={{ base: "point", armF: [100, 20], handF: "hold" }} holdF={<PriceGun squeeze={squeeze} />} expr="determined" gaze={[0.8, -0.3]} />
        {f > l.start + sec(4.2) && (
          <g>
            <Character def={{ ...extra(25), id: "dona", hair: { style: "bun", color: "#3a2418" } }} frame={f} x={lady.x} y={S.MARKET_FLOOR + 110} walk={lady} facing={1} pose={{ base: "carry" }} expr="worried" />
            <g transform={`translate(${lady.x + 140},${S.MARKET_FLOOR + 110})`}><ShoppingCart fill={0.8} seed={3} wheelRot={f * 9} /></g>
          </g>
        )}
      </S.Supermarket>
    </Camera>
  );
};

// ------------------------------------------------------------ s33 inflação de 1993
const s33: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l046");
  return (
    <GraphicShot frame={f} dur={dur} color="#4a3a22" color2="#5c4a2c" shakes={[{ at: l.end - sec(0.3), amp: 16 }]}>
      <SmallText x={960} y={260} text="INFLAÇÃO NO BRASIL EM 1993" color="#fff6dd" size={56} />
      <Counter frame={f} to={2477} f0={l.start + sec(0.5)} f1={l.end - sec(0.4)} x={960} y={600} size={230} fmt={(v) => `${Math.round(v).toLocaleString("pt-BR")}%`} color={PAL.gold} />
      <SmallText x={960} y={720} text="em um único ano" color="#fff6dd" size={44} />
      <SmallText x={1880} y={1050} text="Fonte: IBGE — IPCA 1993" color="#d9c39a" size={26} anchor="end" />
    </GraphicShot>
  );
};

// ------------------------------------------------------------ s34 corrida pra gastar
const s34: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l047");
  const rush = l.start + sec(2.0);
  const fill = 1 - 0.9 * prog(f, rush, dur, "in");
  const runners = [0, 1, 2, 3, 4, 5];
  return (
    <Camera frame={f} keys={[{ f: 0, x: 900, y: 560, zoom: 1.0 }, { f: rush, x: 900, y: 560, zoom: 1.0 }, { f: rush + 10, x: 1000, y: 620, zoom: 1.2, ease: "snap" }, { f: dur, x: 1100, y: 620, zoom: 1.3 }]} shakes={[{ at: rush, amp: 10 }]}>
      <S.Supermarket frame={f} fill={fill}>
        {f > rush && runners.map((i) => {
          const per = sec(2.6 + (i % 3) * 0.3);
          const t0 = rush + i * 9 + Math.floor(Math.max(0, f - rush - i * 9) / per) * per;
          const r = walkBetween(f, t0, t0 + per, -300 - (i % 3) * 120, 2100, { run: 1 });
          return (
            <g key={i}>
              <Character def={i === 3 ? CAST.voce : extra(i + 40)} frame={f} x={r.x} y={S.MARKET_FLOOR + 40 + (i % 2) * 70} walk={r} facing={1} pose={{ base: "carry" }} expr={i === 3 ? "scared" : "determined"} />
              <g transform={`translate(${r.x + 130},${S.MARKET_FLOOR + 40 + (i % 2) * 70})`}><ShoppingCart fill={0.6} seed={i} wheelRot={f * 14} /></g>
            </g>
          );
        })}
      </S.Supermarket>
      <ScreenLayer>
        <g transform="translate(1720,150)">
          <circle r={70} fill="#fff" stroke={PAL.ink} strokeWidth={7} />
          <line x1={0} y1={0} x2={0} y2={-48} stroke={PAL.ink} strokeWidth={7} strokeLinecap="round" transform={`rotate(${f * 18})`} />
          <line x1={0} y1={0} x2={32} y2={0} stroke={PAL.ink} strokeWidth={7} strokeLinecap="round" transform={`rotate(${f * 1.5})`} />
        </g>
      </ScreenLayer>
    </Camera>
  );
};

// ------------------------------------------------------------ s35 escambo da Neide
const s35: ShotComponent = ({ frame: f, dur }) => {
  const b = useLine("l049");
  const talk = useSpeaking("neide", f);
  return (
    <Camera frame={f} keys={[{ f: 0, x: 1450, y: 600, zoom: 1.2 }, { f: b.start, x: 1520, y: 620, zoom: 1.65, ease: "inOut" }, { f: dur, x: 1520, y: 620, zoom: 1.7 }]}>
      <S.Street frame={f} time="day">
        <g transform={`translate(1700,${S.STREET_WALK - 300})`}>
          <rect x={-110} y={-80} width={220} height={140} rx={8} fill="#fff6dd" stroke={PAL.ink} strokeWidth={5} />
          <text y={-14} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={44} fill={PAL.red}>TROCO</text>
          <text y={36} textAnchor="middle" fontFamily={FONT_UI} fontWeight={800} fontSize={26} fill={PAL.ink}>(não aceito Pix)</text>
        </g>
        <Character def={CAST.neide} frame={f} x={1530} y={S.STREET_WALK} facing={-1} pose={f < b.start ? { base: "holdFront" } : { base: "phoneUp", armF: [120, 10], handF: "hold" }} holdF={<EggCarton />}
          expr={f < b.start ? "determined" : "happy"} talking={talk} gaze={[0.8, 0]} />
        <Character def={extra(26)} frame={f} x={1250} y={S.STREET_WALK} facing={1} pose={f < b.end ? "think" : "point"} expr={f < b.end ? "confused" : "happy"} gaze={[0.6, -0.4]} />
      </S.Street>
    </Camera>
  );
};

// ------------------------------------------------------------ s36 Théo troca o videogame
const s36: ShotComponent = ({ frame: f, dur }) => {
  const a = useLine("l050");
  const b = useLine("l051");
  const swap = a.start + sec(2.5);
  const k = prog(f, swap, swap + 14, "inOut");
  const kid2 = { ...extra(27), id: "vizinhoKid", build: { height: 0.7, width: 0.9, head: 0.95 } };
  return (
    <Camera frame={f} keys={[{ f: 0, x: 1000, y: 700, zoom: 1.6 }, { f: dur, x: 1000, y: 690, zoom: 1.9, ease: "linear" }]}>
      <S.Street frame={f} time="day">
        <Character def={CAST.theo} frame={f} x={880} y={S.STREET_WALK} facing={1} pose={{ base: "holdFront", armF: [70, 40] }} holdF={k < 0.5 ? <GameConsole /> : <g><g transform="translate(0,-10)"><CookiePack /></g><g transform="translate(0,-50)"><CookiePack color="#ffd34d" /></g><g transform="translate(0,-90)"><CookiePack color="#4f7fbf" /></g></g>}
          expr={f < swap ? "determined" : f < b.start ? "joy" : "smug"} gaze={[0.8, -0.1]} />
        <Character def={kid2} frame={f} x={1130} y={S.STREET_WALK} facing={-1} pose={{ base: "holdFront", armF: [70, 40] }} holdF={k < 0.5 ? <g><CookiePack /><g transform="translate(0,-40)"><CookiePack color="#ffd34d" /></g><g transform="translate(0,-80)"><CookiePack color="#4f7fbf" /></g></g> : <GameConsole />}
          expr={f < swap ? "greedy" : "ecstatic"} gaze={[0.8, -0.1]} />
        {f > swap && f < swap + 14 && <g transform={`translate(1005,${S.STREET_WALK - 300})`}><path d="M-60,0 L60,0 M40,-20 L60,0 L40,20 M-40,-20 L-60,0 L-40,20" stroke={PAL.ink} strokeWidth={8} fill="none" strokeLinecap="round" /></g>}
      </S.Street>
      <ScreenLayer>{f > b.end - sec(0.4) && <BigText x={1400} y={260} text="E FEZ." size={110 * pop(f, b.end - sec(0.4))} color={PAL.gold} />}</ScreenLayer>
    </Camera>
  );
};

// ------------------------------------------------------------ s36b padaria fechada
const s36b: ShotComponent = ({ frame: f, dur }) => {
  const a = useLine("l051b");
  const c = useLine("l051c");
  const talk = useSpeaking("valdir", f);
  const shut = prog(f, c.start - sec(0.4), c.start + 8, "out");
  return (
    <Camera frame={f} keys={[{ f: 0, x: 3550, y: 560, zoom: 1.05 }, { f: c.start, x: 3520, y: 620, zoom: 1.45, ease: "inOut" }, { f: dur, x: 3520, y: 620, zoom: 1.5 }]}>
      <S.Street frame={f} time="day"
        back={<g>
          <rect x={3500} y={870 - 440} width={260} height={440 * shut} fill="#9aa0a8" stroke={PAL.ink} strokeWidth={6} />
          {Array.from({ length: Math.floor(shut * 14) }).map((_, i) => <line key={i} x1={3500} y1={430 + i * 31} x2={3760} y2={430 + i * 31} stroke="#6f7f8f" strokeWidth={4} />)}
          {shut > 0.9 && <g transform={`translate(3630,640) rotate(-3) scale(${pop(f, c.start + 8)})`}><rect x={-120} y={-60} width={240} height={110} fill="#fff6dd" stroke={PAL.ink} strokeWidth={5} /><text y={-8} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={40} fill={PAL.red}>FECHADO</text><text y={34} textAnchor="middle" fontFamily={FONT_UI} fontWeight={800} fontSize={26} fill={PAL.ink}>sem farinha</text></g>}
        </g>}>
        <Character def={CAST.valdir} frame={f} x={3380} y={S.STREET_WALK} facing={1} pose={f < c.start ? "crossArms" : "shrug"} expr={f < c.start ? "sad" : { base: "sad", mouthCurve: -0.4 }} talking={talk} gaze={[0.6, 0]} />
        <Character def={CAST.voce} frame={f} x={3880} y={S.STREET_WALK} facing={-1} pose="relaxed" expr={f < a.mid ? "neutral" : "worried"} gaze={[0.8, 0]} />
      </S.Street>
    </Camera>
  );
};

// ------------------------------------------------------------ s37 maquininha de hora em hora
const s37: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l052");
  const clicks = [1.8, 2.1, 2.4].map((t) => l.start + sec(t)).concat([l.end - sec(0.4), l.end - sec(0.1)]);
  const n = clicks.filter((c) => f >= c).length;
  const squeeze = clicks.some((c) => f >= c && f < c + 4) ? 1 : 0;
  const tags = [`R$ ${(1200 * (n + 1)).toLocaleString("pt-BR")}`, `R$ ${(3000 * (n + 1)).toLocaleString("pt-BR")}`, `R$ ${(800 * (n + 1)).toLocaleString("pt-BR")}`, `R$ ${(450 * (n + 1)).toLocaleString("pt-BR")}`];
  return (
    <Camera frame={f} keys={[{ f: 0, x: 780, y: 600, zoom: 1.3 }, { f: dur, x: 820, y: 560, zoom: 1.7, ease: "linear" }]} shakes={clicks.map((c) => ({ at: c, amp: 4, dur: 6 }))}>
      <S.Supermarket frame={f} fill={0.35} tags={tags} tagHighlight={squeeze ? n % 4 : -1}>
        <Character def={{ ...extra(22), id: "remarcador2", shirt: { style: "polo", color: PAL.teal }, accessories: { cap: PAL.red } }} frame={f} x={1020} y={S.MARKET_FLOOR + 50} facing={-1}
          pose={{ base: "point", armF: [95 - (n % 4) * 12, 20], handF: "hold" }} holdF={<PriceGun squeeze={squeeze} />} expr="smug" gaze={[0.8, -0.3]} />
      </S.Supermarket>
      <ScreenLayer>
        <g transform="translate(1720,150)">
          <circle r={70} fill="#fff" stroke={PAL.ink} strokeWidth={7} />
          <line x1={0} y1={0} x2={0} y2={-48} stroke={PAL.ink} strokeWidth={7} strokeLinecap="round" transform={`rotate(${f * 24})`} />
          <line x1={0} y1={0} x2={32} y2={0} stroke={PAL.ink} strokeWidth={7} strokeLinecap="round" transform={`rotate(${f * 2})`} />
        </g>
      </ScreenLayer>
    </Camera>
  );
};

// ------------------------------------------------------------ s38 um milhão = uma compra de mês
const s38: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l053");
  return (
    <PhoneShot frame={f} dur={dur} color="#4a1d1d" color2="#6a2a2a" shakes={[{ at: l.end - sec(0.3), amp: 16 }]}>
      <BigInfoScreen frame={f} at={l.start + sec(3.2)} header="Mercado Boa Compra" color={PAL.teal} label="Compra do mês" value="R$ 998.712,40" valueColor={PAL.red}
        sub="Arroz, feijão, café, óleo e papel higiênico" stamp="SALDO: R$ 1.287" stampAt={l.end - sec(0.4)} />
    </PhoneShot>
  );
};

// ------------------------------------------------------------ s39 plantão: medidas de emergência
const s39: ShotComponent = ({ frame: f, dur }) => {
  const talk = useSpeaking("reporter", f);
  return (
    <Camera frame={f} keys={[{ f: 0, zoom: 1.0 }, { f: dur, zoom: 1.12, x: 860, ease: "linear" }]} handheld={0.3}>
      <S.GraphicBg frame={f} color="#111" color2="#222">
        <NewsBroadcast frame={f} anchor={CAST.lu} headline="Governo anuncia medidas de emergência" talking={talk} expr="worried" />
      </S.GraphicBg>
    </Camera>
  );
};

// ------------------------------------------------------------ s40 noite de incerteza
const s40: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l055");
  const q = l.start + Math.round((l.end - l.start) * 0.5);
  return (
    <Camera frame={f} keys={[{ f: 0, x: 960, y: 520, zoom: 1.25 }, { f: dur, x: 960, y: 540, zoom: 0.95, ease: "inOut" }]}>
      <S.City frame={f} time="night" traffic={0.25} />
      <ScreenLayer>
        {f > q && (
          <g transform={`translate(960,880) scale(${pop(f, q)})`}>
            <rect x={-420} y={-80} width={840} height={140} rx={30} fill="#fff" stroke={PAL.ink} strokeWidth={6} />
            <text y={20} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={58} fill={PAL.ink}>Almoço amanhã: R$ ???</text>
          </g>
        )}
      </ScreenLayer>
    </Camera>
  );
};

// ------------------------------------------------------------ s40b filas
const s40b: ShotComponent = ({ frame: f, dur }) => {
  const b = useLine("l055b");
  const c = useLine("l055c");
  const queue = Array.from({ length: 9 }).map((_, i) => i);
  const step = Math.floor(f / sec(2.2));
  return (
    <Camera frame={f} keys={[{ f: 0, x: 3300, y: 560, zoom: 0.85 }, { f: c.start, x: 2950, y: 640, zoom: 1.25, ease: "inOut" }, { f: dur, x: 2950, y: 620, zoom: 1.6, ease: "linear" }]}>
      <S.Street frame={f} time="sunset">
        <g transform={`translate(3560,${S.STREET_WALK - 20})`}><GasCylinder /><g transform="translate(110,0)"><GasCylinder /></g></g>
        <g transform={`translate(3560,${S.STREET_WALK - 380}) rotate(-3)`}><rect x={-140} y={-50} width={280} height={90} rx={10} fill="#fff6dd" stroke={PAL.ink} strokeWidth={5} /><text y={12} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={36} fill={PAL.red}>GÁS · ARROZ · FEIJÃO</text></g>
        {queue.map((i) => {
          const x = 3380 - i * 150 + Math.min(step, 2) * 20;
          const isYou = i === 5;
          return <Character key={i} def={isYou ? CAST.voce : i === 2 ? CAST.neide : extra(i + 50)} frame={f + i * 11} x={x} y={S.STREET_WALK} facing={1}
            pose={isYou && f > c.start ? { base: "holdFront", handF: "hold" } : i % 3 === 0 ? "crossArms" : "relaxed"} holdF={isYou && f > c.start ? <GroceryPack label="FEIJÃO" color="#a86f48" /> : undefined}
            expr={isYou ? (f > c.start ? "exhausted" : "worried") : i % 2 ? "sad" : { base: "neutral", lid: 0.45 }} gaze={[0.7, 0]} />;
        })}
      </S.Street>
      <ScreenLayer>
        {f > c.start && (
          <g transform="translate(1680,160)" opacity={clamp((f - c.start) / 6)}>
            <rect x={-170} y={-70} width={340} height={120} rx={20} fill="#1d2347" opacity={0.85} />
            <text y={18} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={64} fill="#fff">{`${1 + Math.min(1, Math.floor((f - c.start) / 30))}h${String(Math.floor(((f - c.start) * 7) % 60)).padStart(2, "0")}`}</text>
          </g>
        )}
      </ScreenLayer>
    </Camera>
  );
};

// ------------------------------------------------------------ s41 cinco moedas em oito anos
const s41: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l056");
  const notes: [string, string, string][] = [["Cruzado", "1986", "#d9b77a"], ["Cruzado Novo", "1989", "#9fc4a8"], ["Cruzeiro", "1990", "#c4a0c8"], ["Cruzeiro Real", "1993", "#e8a77a"], ["Real", "1994", "#8fc0e0"]];
  return (
    <GraphicShot frame={f} dur={dur} color="#3b2f22" color2="#4c3d2c">
      <BigText x={960} y={210} text="5 MOEDAS EM 8 ANOS" size={96} color={PAL.gold} opacity={clamp((f - l.start - sec(2.0)) / 8)} />
      <line x1={160} y1={620} x2={1760} y2={620} stroke="#fff6dd" strokeWidth={8} opacity={0.6} />
      {notes.map(([n, y, c], i) => {
        const at = l.start + sec(4.2 + i * 0.7);
        const s = pop(f, at);
        return (
          <g key={n} transform={`translate(${260 + i * 350},${620 + (i % 2 ? 150 : -150)}) rotate(${(i % 2 ? 1 : -1) * 4}) scale(${s * 0.95})`}>
            <OldNote name={n} year={y} color={c} />
          </g>
        );
      })}
      <SmallText x={1880} y={1050} text="Fonte: Banco Central do Brasil" color="#d9c39a" size={26} anchor="end" />
    </GraphicShot>
  );
};

// ------------------------------------------------------------ s42 Plano Real
const s42: ShotComponent = ({ frame: f, dur }) => {
  const a = useLine("l057");
  const b = useLine("l058");
  const conv = a.start + sec(2.5);
  const flat = prog(f, b.start, b.end, "inOut");
  const pts = Array.from({ length: 40 }).map((_, i) => {
    const x = 1060 + i * 18;
    const t = i / 39;
    const y = t < 0.6 ? 920 - Math.pow(t / 0.6, 3) * 520 : 400 - (t - 0.6) * 60 * (1 - flat) - (1 - flat) * Math.pow((t - 0.6) / 0.4, 2) * 300;
    return `${x},${y}`;
  });
  const drawn = Math.round(40 * prog(f, b.start - sec(1), b.end, "linear"));
  return (
    <GraphicShot frame={f} dur={dur} color="#1f3a2f" color2="#2a4d3e">
      <BigText x={960} y={200} text="PLANO REAL · 1994" size={96} color={PAL.gold} opacity={clamp((f - 4) / 8)} />
      <g transform={`translate(420,500) scale(${pop(f, conv)})`}>
        <OldNote name="Cruzeiro Real" year="CR$ 2.750" color="#e8a77a" scale={1.1} />
      </g>
      {f > conv + 8 && <BigText x={420} y={720} text="=" size={110} color="#fff" />}
      <g transform={`translate(420,860) scale(${pop(f, conv + 10)})`}><OldNote name="Real" year="R$ 1" color="#8fc0e0" scale={0.9} /></g>
      {drawn > 1 && (
        <g>
          <line x1={1040} y1={940} x2={1800} y2={940} stroke="#fff6dd" strokeWidth={5} opacity={0.6} />
          <line x1={1040} y1={940} x2={1040} y2={360} stroke="#fff6dd" strokeWidth={5} opacity={0.6} />
          <polyline points={pts.slice(0, drawn).join(" ")} fill="none" stroke={PAL.red} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
          <SmallText x={1420} y={990} text="preços" color="#fff6dd" size={34} />
        </g>
      )}
      <SmallText x={1880} y={1050} text="Fonte: Banco Central do Brasil (CR$ 2.750 = R$ 1, 1º/7/1994)" color="#a8d4bc" size={24} anchor="end" />
    </GraphicShot>
  );
};

// ------------------------------------------------------------ s43 moeda nova na nossa história
const s43: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l059");
  const coinAt = l.start + sec(2.8);
  const rule = l.end - sec(1.0);
  return (
    <GraphicShot frame={f} dur={dur} color="#203a5a" color2="#2b4b72" shakes={[{ at: rule, amp: 12 }]}>
      <BigText x={960} y={200} text="MOEDA NOVA" size={96} color={PAL.gold} opacity={clamp((f - 4) / 8)} />
      <g transform={`translate(960,520) scale(${pop(f, coinAt)}, ${pop(f, coinAt) * Math.abs(Math.cos((f - coinAt) / 9))})`}>
        <circle r={220} fill={PAL.gold} stroke={PAL.ink} strokeWidth={10} />
        <circle r={180} fill="none" stroke="#c99a1d" strokeWidth={6} />
        <text y={-10} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={84} fill={PAL.ink}>1</text>
        <text y={70} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={46} fill={PAL.ink}>REAL NOVO</text>
      </g>
      <Stamp frame={f} at={rule} x={960} y={900} text="NADA DE DINHEIRO DO NADA" size={78} color="#fff" bg={PAL.red} rot={-2} />
    </GraphicShot>
  );
};

// ------------------------------------------------------------ s44 seu milhão vira mil
const s44: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l060");
  const conv = prog(f, l.start + sec(0.6), l.start + sec(1.6), "inOut");
  return (
    <PhoneShot frame={f} dur={dur}>
      <BigInfoScreen frame={f} at={l.start} header="Banco Bairro" color={PAL.teal} label={conv < 0.5 ? "Saldo (moeda antiga)" : "Saldo convertido"} value={conv < 0.5 ? "R$ 1.000.000" : "1.000 novos"} valueColor={conv < 0.5 ? "#8a8494" : PAL.moneyDark} sub="1.000 reais antigos = 1 real novo" />
    </PhoneShot>
  );
};

// ------------------------------------------------------------ s45 o ônibus volta
const s45: ShotComponent = ({ frame: f, dur }) => {
  const a = useLine("l061");
  const b = useLine("l062");
  const stop = a.start + sec(1.8);
  const busX = track(f, [[0, 1200], [stop, 2200, "out"]]);
  const talk = useSpeaking("rafa", f);
  return (
    <Camera frame={f} keys={[{ f: 0, x: 2300, y: 620, zoom: 0.95 }, { f: b.start, x: 2620, y: 660, zoom: 1.35, ease: "inOut" }, { f: dur, x: 2620, y: 660, zoom: 1.4 }]}>
      <S.Street frame={f} time="day">
        <Character def={CAST.voce} frame={f} x={2880} y={S.STREET_WALK} facing={-1} pose={f < b.end ? "relaxed" : "wave"} wave={f > b.end ? 1 : 0} expr={f < stop ? "surprised" : "happy"} gaze={[0.8, 0]} />
        <g transform={`translate(${busX},${S.STREET_ROAD + 60}) scale(0.85)`}>
          <Bus wheelRot={busX * 0.5} line="407 · DE VOLTA" />
          {f > stop && (
            <g transform="translate(300,-50)">
              <Character def={CAST.rafa} frame={f} x={0} y={0} scale={1.0} facing={1} pose={f < b.start ? "idle" : "wave"} wave={f > b.start ? 1 : 0} expr={f < b.start ? "happy" : "joy"} talking={talk} shadow={false} />
            </g>
          )}
        </g>
      </S.Street>
    </Camera>
  );
};

// ------------------------------------------------------------ s46 pão a oitenta centavos (novos)
const s46: ShotComponent = ({ frame: f, dur }) => {
  const a = useLine("l063");
  const b = useLine("l064");
  const talk = useSpeaking("valdir", f);
  const enter = walkBetween(f, 0, sec(1.6), 2050, 1600);
  return (
    <Camera frame={f} keys={[{ f: 0, x: 1100, y: 560, zoom: 1.0 }, { f: a.mid, x: 300, y: 380, zoom: 1.9, ease: "inOut" }, { f: b.start, x: 1200, y: 540, zoom: 1.35, ease: "inOut" }, { f: dur, x: 1250, y: 540, zoom: 1.45 }]}>
      <S.Bakery frame={f} prices={[{ item: "Pão francês", price: "R$ 0,80", highlight: f > a.start + 10 && f < b.start ? 0.6 : 0 }, { item: "Pão de queijo", price: "R$ 2,50" }, { item: "Cafezinho", price: "R$ 3,00" }, { item: "Sonho", price: "R$ 5,00" }]}
        behind={<Character def={CAST.valdir} frame={f} x={1000} y={S.BAKERY_FLOOR - 20} pose={f < b.start ? "idle" : { base: "holdFront", armF: [80, 20] }} holdF={f >= b.start ? <BreadBag /> : undefined} expr={f < b.start ? "happy" : "joy"} talking={talk} gaze={[0.8, 0]} />}>
        <Character def={CAST.voce} frame={f} x={enter.x} y={S.BAKERY_FLOOR + 40} facing={-1} walk={enter} pose="relaxed" expr="happy" gaze={[0.9, 0]} />
      </S.Bakery>
      <ScreenLayer>{f > a.start + sec(2.2) && f < b.start && <BigText x={700} y={260} text="NOVOS" size={90 * pop(f, a.start + sec(2.2))} color={PAL.gold} />}</ScreenLayer>
    </Camera>
  );
};

// ------------------------------------------------------------ s46b a vida volta
const s46b: ShotComponent = ({ frame: f, dur }) => {
  const a = useLine("l064b");
  const c = useLine("l064c");
  const bia = walkBetween(f, a.start + sec(2.6), dur, 400, 1300);
  const worker = walkBetween(f, 0, sec(3), 1700, 2300);
  return (
    <Camera frame={f} keys={[{ f: 0, x: 1700, y: 600, zoom: 1.05 }, { f: a.start + sec(2.6), x: 1100, y: 620, zoom: 1.2, ease: "inOut" }, { f: dur, x: 1150, y: 640, zoom: 1.45 }]}>
      <S.Street frame={f} time="morning">
        <Character def={{ ...extra(4), id: "lixeiro", shirt: { style: "polo", color: "#ff8a3d" }, accessories: { cap: "#ff8a3d" } }} frame={f} x={worker.x} y={S.STREET_WALK} walk={worker} facing={1} pose={{ base: "holdFront" }} holdF={<g transform="translate(0,20)"><rect x={-40} y={-60} width={80} height={70} rx={6} fill="#2aa79b" stroke={PAL.ink} strokeWidth={4} /></g>} expr="happy" />
        <Character def={CAST.bia} frame={f} x={bia.x} y={S.STREET_WALK} walk={bia} facing={1} pose={f < c.start ? { base: "holdFront" } : { base: "wave", handB: "hold", armB: [20, 40] }} wave={f > c.start ? 1 : 0}
          holdF={f < c.start ? <g transform="translate(0,10)"><rect x={-36} y={-30} width={72} height={56} rx={8} fill="#5b4a7a" stroke={PAL.ink} strokeWidth={4} /></g> : undefined}
          holdB={f >= c.start ? <g transform="translate(0,10)"><rect x={-36} y={-30} width={72} height={56} rx={8} fill="#5b4a7a" stroke={PAL.ink} strokeWidth={4} /></g> : undefined} expr={f < c.start ? "determined" : "joy"} />
        {f > c.start + 6 && (
          <g transform={`translate(${bia.x + 60},${S.STREET_WALK - 560}) scale(${pop(f, c.start + 6)})`}>
            <circle r={70} fill="#fff" stroke={PAL.ink} strokeWidth={6} />
            <path d="M-30,-20 L30,-20 L30,10 L-10,10 L-24,28 L-24,10 L-30,10 Z" fill="#7cc26b" stroke={PAL.ink} strokeWidth={4} />
            <line x1={-56} y1={-56} x2={56} y2={56} stroke={PAL.red} strokeWidth={12} strokeLinecap="round" />
          </g>
        )}
      </S.Street>
    </Camera>
  );
};

// ------------------------------------------------------------ s47 reflexão ao pôr do sol
const s47: ShotComponent = ({ frame: f, dur }) => {
  const a = useLine("l065");
  const b = useLine("l066");
  const w = walkBetween(f, 0, b.start, 1500, 900);
  return (
    <Camera frame={f} keys={[{ f: 0, x: 1250, y: 620, zoom: 1.4 }, { f: b.start, x: 950, y: 600, zoom: 1.5, ease: "inOut" }, { f: dur, x: 1600, y: 500, zoom: 0.7, ease: "inOut" }]}>
      <S.Street frame={f} time="sunset">
        <Character def={CAST.valdir} frame={f} x={3500} y={S.STREET_WALK} facing={-1} pose="wave" wave={0.6} expr="happy" />
        <Character def={CAST.neide} frame={f} x={1530} y={S.STREET_WALK} facing={-1} pose="wave" wave={f > b.start ? 0.7 : 0} expr="happy" />
        <Character def={CAST.rafa} frame={f} x={2700} y={S.STREET_WALK} facing={-1} pose="relaxed" expr="calm" />
        <Character def={CAST.voce} frame={f} x={w.x} y={S.STREET_WALK} facing={-1} walk={w} pose={{ base: "holdFront", handF: "hold" }} holdF={<BreadBag />} expr={f < b.start ? { base: "calm", lid: 0.4 } : "calm"} gaze={[0.6, 0.1]} />
      </S.Street>
    </Camera>
  );
};

// ------------------------------------------------------------ s48 um mês depois (quarto)
const s48: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l067");
  const buzz = buzzAt(f, [l.start + sec(3.0), l.end - sec(0.2)]);
  const wake = l.start + sec(3.2);
  return (
    <Camera frame={f} keys={[{ f: 0, x: 900, y: 540, zoom: 1.0 }, { f: wake, x: 520, y: 680, zoom: 1.6, ease: "inOut" }, { f: dur, x: 600, y: 700, zoom: 2.2, ease: "inOut" }]}>
      <S.Bedroom frame={f} time="morning" onNightstand={<g transform={`translate(${buzz * 3},0) rotate(-90)`}><Phone glow={buzz ? 1 : 0.2} buzz={buzz} /></g>}>
        <Character def={CAST.voce} frame={f} x={330} y={909} pose="sleep" expr={f < wake ? "sleepy" : { base: "surprised", lid: 0.3 }} gaze={f < wake ? [0, 0] : [0.8, 0.3]} shadow={false} />
      </S.Bedroom>
      <ScreenLayer>
        <g opacity={clamp((f - 4) / 8) * clamp(1 - (f - l.start - sec(2.5)) / 10)}>
          <rect x={60} y={60} width={520} height={110} rx={20} fill="#1d2347" opacity={0.85} />
          <text x={320} y={135} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={56} fill="#fff">UM MÊS DEPOIS</text>
        </g>
      </ScreenLayer>
    </Camera>
  );
};

// ------------------------------------------------------------ s49 Pix recebido... de novo
const s49: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l068");
  const notif = l.start + sec(0.3);
  const hit = l.end;
  const bal = 1047.32 + 1_000_000 * prog(f, hit - sec(1.4), hit, "in");
  return (
    <Camera frame={f} keys={[{ f: 0, zoom: 1 }, { f: dur, zoom: 1.15, ease: "in" }]} shakes={[{ at: hit, amp: 18 }]}>
      <S.GraphicBg frame={f} color="#2b1d3a" color2="#3d2a52">
        <PhoneScreen frame={f} balance={bal} notifAt={notif} highlight={prog(f, hit - sec(1.4), hit)} scale={0.8} tilt={-2 + noise(f / 40, 2)} />
        <ImpactLines frame={f} at={hit} x={960} y={420} r={430} color="#fff" />
      </S.GraphicBg>
    </Camera>
  );
};

// ------------------------------------------------------------ s50 o país inteiro vibrando
const s50: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l069");
  const many = l.start + sec(1.4);
  const rings = Array.from({ length: 40 }).map((_, i) => ({ x: -400 + ((i * 397) % 4700), y: 360 + ((i * 173) % 460), at: many + i * 2 }));
  return (
    <Camera frame={f} keys={[{ f: 0, x: 600, y: 600, zoom: 1.3 }, { f: many, x: 900, y: 560, zoom: 1.0, ease: "inOut" }, { f: dur, x: 1600, y: 480, zoom: 0.48, ease: "inOut" }]} shakes={[{ at: many + 30, amp: 8, dur: 40 }]}>
      <S.Street frame={f} time="morning">
        {[1530, 2380, 2600, 3560].map((x, i) => (
          <Character key={x} def={[CAST.neide, extra(5), CAST.rafa, CAST.valdir][i]} frame={f} x={x} y={S.STREET_WALK} facing={-1} pose={i % 2 ? "handsOnHead" : { base: "phoneUp" }} holdF={i % 2 ? undefined : <Phone glow={1} buzz={Math.sin(f * 2.2)} />} expr={i % 2 ? "fear" : "shocked"} gaze={[0.6, 0.6]} shake={0.5} />
        ))}
        {rings.map((r, i) => {
          if (f < r.at) return null;
          const t = ((f - r.at) % 24) / 24;
          return (
            <g key={i} transform={`translate(${r.x},${r.y})`}>
              {[0, 1].map((k) => <circle key={k} r={30 + ((t + k * 0.5) % 1) * 110} fill="none" stroke="#fff" strokeWidth={5} opacity={1 - ((t + k * 0.5) % 1)} />)}
              <rect x={-12} y={-20} width={24} height={40} rx={5} fill="#2d2a38" stroke={PAL.ink} strokeWidth={3} transform={`rotate(${Math.sin(f * 2 + i) * 10})`} />
            </g>
          );
        })}
      </S.Street>
    </Camera>
  );
};

// ------------------------------------------------------------ s51 "de novo não..."
const s51: ShotComponent = ({ frame: f, dur }) => {
  const talk = useSpeaking("voce", f);
  const iris = prog(f, dur - sec(1.4), dur - 4, "in");
  return (
    <Camera frame={f} keys={[{ f: 0, x: 600, y: 640, zoom: 2.4 }, { f: dur, x: 600, y: 650, zoom: 2.9, ease: "linear" }]}>
      <S.Bedroom frame={f} time="morning">
        <Character def={CAST.voce} frame={f} x={560} y={905} pose={{ base: "phoneUp", legF: [88, 88], legB: [84, 84], headTilt: 6 }} holdF={<Phone glow={1} />} expr="fear" talking={talk} gaze={[0.9, 0.3]} shadow={false} shake={0.8} />
      </S.Bedroom>
      <ScreenLayer>
        {iris > 0 && (
          <>
            <defs><mask id="iris2"><rect width={1920} height={1080} fill="#fff" /><circle cx={960} cy={420} r={1200 * (1 - iris) + 1} fill="#000" /></mask></defs>
            <rect width={1920} height={1080} fill="#120d18" mask="url(#iris2)" />
          </>
        )}
      </ScreenLayer>
    </Camera>
  );
};

export const SHOTS_C = { s28, s29, s30, s31, s32, s33, s34, s35, s36, s36b, s37, s38, s39, s40, s40b, s41, s42, s43, s44, s45, s46, s46b, s47, s48, s49, s50, s51 };
export { Bread, NotifBubble, exprTrack };

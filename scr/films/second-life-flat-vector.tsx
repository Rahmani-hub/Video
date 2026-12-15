/**
 * STYLE LAYER
 * Original Flat Vector treatment for Second Life: Blood Elf.
 * This is a new film component. It does not alter the built-in style #17.
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import {
  CitySkyline,
  ElfPrince,
  FengLan,
  FemalePlayer,
  IngredientBurst,
  Monster,
} from "./second-life-shapes";
import {
  SECOND_LIFE_BEATS,
  SECOND_LIFE_HEIGHT,
  SECOND_LIFE_WIDTH,
  getSecondLifeBeat,
  getSecondLifeBeatProgress,
} from "./second-life-story";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const easeInOut = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });

const CaptionPanel: React.FC<{ lines: string[]; beatNumber: number; frame: number; start: number }> = ({
  lines,
  beatNumber,
  frame,
  start,
}) => {
  const local = frame - start;
  const enter = easeOut(local, 0, 16);
  return (
    <g opacity={enter} transform={`translate(0 ${24 * (1 - enter)})`}>
      <rect x={42} y={1070} width={996} height={238} rx={28} fill="#10182C" opacity={0.94} />
      <rect x={68} y={1094} width={9} height={184} rx={5} fill="#F9C74F" />
      <text x={102} y={1117} fill="#F9C74F" fontSize={18} fontWeight={800} letterSpacing={3}>
        NARASI 0{beatNumber}
      </text>
      <text x={102} y={1155} fill="#FFFFFF" fontSize={27} fontWeight={600} fontFamily="Arial, sans-serif">
        {lines.map((line, index) => (
          <tspan key={`${beatNumber}-${index}`} x={102} dy={index === 0 ? 0 : 34}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
};

const BrandTag: React.FC<{ label: string; x?: number; y?: number }> = ({ label, x = 60, y = 72 }) => (
  <g>
    <rect x={x} y={y} width={230} height={48} rx={24} fill="#FFFFFF" opacity={0.14} />
    <circle cx={x + 24} cy={y + 24} r={8} fill="#F9C74F" />
    <text x={x + 44} y={y + 31} fill="#FFFFFF" fontSize={18} fontWeight={800} letterSpacing={2}>
      {label}
    </text>
  </g>
);

const FutureScene: React.FC<{ frame: number; progress: number }> = ({ frame, progress }) => {
  const titleScale = 0.82 + 0.18 * easeOut(frame, 16, 54);
  const panelY = 350 + 26 * (1 - easeOut(frame, 55, 105));
  return (
    <g>
      <rect width={1080} height={1070} fill="#14213D" />
      <CitySkyline shift={frame * 0.42} />
      <BrandTag label="YEAR 2100" />
      <g transform={`translate(540 ${panelY}) scale(${titleScale})`}>
        <rect x={-300} y={-122} width={600} height={242} rx={36} fill="#10182C" opacity={0.9} />
        <text x={0} y={-35} textAnchor="middle" fill="#FFFFFF" fontSize={58} fontWeight={900} letterSpacing={3}>
          SECOND LIFE
        </text>
        <text x={0} y={16} textAnchor="middle" fill="#9BE7FF" fontSize={24} fontWeight={700} letterSpacing={5}>
          VIRTUAL WORLD ONLINE
        </text>
        <rect x={-170} y={48} width={340} height={18} rx={9} fill="#31466F" />
        <rect x={-170} y={48} width={340 * Math.min(1, progress * 1.4 + 0.1)} height={18} rx={9} fill="#4CC9F0" />
      </g>
      <g transform={`translate(850 800) scale(${0.85 + 0.1 * Math.sin(frame * 0.06)})`}>
        <circle r={108} fill="#F9C74F" opacity={0.16} />
        <circle r={80} fill="#F9C74F" />
        <text x={0} y={14} textAnchor="middle" fill="#14213D" fontSize={54} fontWeight={900}>99%</text>
        <text x={0} y={43} textAnchor="middle" fill="#14213D" fontSize={15} fontWeight={900} letterSpacing={2}>REALISM</text>
      </g>
      <path d="M100 920 H980" stroke="#4CC9F0" strokeWidth={5} opacity={0.55} />
    </g>
  );
};

const FengLanScene: React.FC<{ frame: number; progress: number }> = ({ frame, progress }) => {
  const portal = 0.9 + 0.1 * Math.sin(frame * 0.08);
  const enter = easeOut(frame, 0, 42);
  return (
    <g>
      <rect width={1080} height={1070} fill="#243B67" />
      <rect x={70} y={100} width={940} height={770} rx={40} fill="#1A2949" />
      <rect x={120} y={145} width={840} height={470} rx={28} fill="#283F70" />
      <path d="M120 550 Q300 390 480 540 T840 510 T960 540 V615 H120 Z" fill="#4B6FA8" />
      <circle cx={760} cy={300} r={112 * portal} fill="#4CC9F0" opacity={0.12} />
      <circle cx={760} cy={300} r={76 * portal} fill="none" stroke="#9BE7FF" strokeWidth={9} opacity={0.75} />
      <path d="M760 224 L812 300 L760 376 L708 300 Z" fill="#9BE7FF" opacity={0.3} />
      <rect x={120} y={650} width={840} height={44} rx={12} fill="#10182C" />
      <rect x={160} y={666} width={300 * progress} height={12} rx={6} fill="#F9C74F" />
      <rect x={150} y={900} width={780} height={46} rx={23} fill="#10182C" />
      <rect x={420} y={900} width={240} height={46} rx={23} fill="#4CC9F0" />
      <text x={540} y={931} textAnchor="middle" fill="#14213D" fontSize={19} fontWeight={900}>ENTER GAME</text>
      <g transform={`translate(${440 + (1 - enter) * -130} ${815 + (1 - enter) * 70})`}>
        <FengLan x={0} y={0} scale={1.08} />
      </g>
      <BrandTag label="PLAYER: FENG LAN" />
      <g transform="translate(780 730)">
        <rect x={-120} y={-58} width={240} height={86} rx={18} fill="#FFFFFF" opacity={0.12} />
        <text x={0} y={-22} textAnchor="middle" fill="#FFFFFF" fontSize={19} fontWeight={800}>NEW QUEST</text>
        <text x={0} y={7} textAnchor="middle" fill="#9BE7FF" fontSize={15} fontWeight={700}>BECOME A HERO</text>
      </g>
    </g>
  );
};

const TransformationScene: React.FC<{ frame: number; progress: number }> = ({ frame, progress }) => {
  const pop = 0.72 + 0.28 * easeOut(frame, 8, 54);
  const shimmer = Math.sin(frame * 0.11) * 10;
  return (
    <g>
      <rect width={1080} height={1070} fill="#382B65" />
      <circle cx={540} cy={515} r={340 + shimmer} fill="#6C4AB6" opacity={0.28} />
      <circle cx={540} cy={515} r={260} fill="none" stroke="#9BE7FF" strokeWidth={7} strokeDasharray="16 18" opacity={0.75} />
      <rect x={62} y={110} width={300} height={780} rx={28} fill="#1D2446" />
      <text x={92} y={160} fill="#F9C74F" fontSize={22} fontWeight={900} letterSpacing={2}>CHARACTER</text>
      <text x={92} y={195} fill="#FFFFFF" fontSize={22} fontWeight={900}>CREATOR</text>
      <text x={92} y={280} fill="#9BE7FF" fontSize={18} fontWeight={700}>RACE</text>
      <rect x={90} y={300} width={240} height={62} rx={14} fill="#4D3B83" />
      <text x={210} y={340} textAnchor="middle" fill="#FFFFFF" fontSize={23} fontWeight={800}>HIGH ELF</text>
      <text x={92} y={430} fill="#9BE7FF" fontSize={18} fontWeight={700}>CLASS</text>
      <rect x={90} y={450} width={240} height={62} rx={14} fill="#4D3B83" />
      <text x={210} y={490} textAnchor="middle" fill="#FFFFFF" fontSize={23} fontWeight={800}>FIGHTER</text>
      <text x={92} y={580} fill="#9BE7FF" fontSize={18} fontWeight={700}>NAME</text>
      <rect x={90} y={600} width={240} height={72} rx={14} fill="#FFFFFF" />
      <text x={210} y={646} textAnchor="middle" fill="#382B65" fontSize={25} fontWeight={900}>PANGERAN</text>
      <rect x={90} y={735} width={240} height={66} rx={16} fill="#F9C74F" />
      <text x={210} y={778} textAnchor="middle" fill="#382B65" fontSize={21} fontWeight={900}>CONFIRM</text>
      <g transform={`translate(620 860) scale(${pop})`}>
        <ElfPrince x={0} y={0} scale={1.42} />
      </g>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2 + frame * 0.012;
        const r = 290 + Math.sin(frame * 0.05 + i) * 12;
        return <circle key={i} cx={540 + Math.cos(a) * r} cy={520 + Math.sin(a) * r * 0.72} r={7 + (i % 3) * 3} fill={i % 2 ? "#F9C74F" : "#9BE7FF"} opacity={0.85} />;
      })}
      <BrandTag label="AVATAR TRANSFORMED" />
    </g>
  );
};

const CrowdScene: React.FC<{ frame: number; progress: number }> = ({ frame, progress }) => {
  const chase = easeInOut(frame, 22, 180);
  const princeX = 540 - 55 * chase + Math.sin(frame * 0.12) * 8;
  return (
    <g>
      <rect width={1080} height={1070} fill="#2A4775" />
      <circle cx={540} cy={250} r={170} fill="#F9C74F" opacity={0.22} />
      <path d="M0 770 Q240 710 520 770 T1080 760 V1070 H0 Z" fill="#416A91" />
      <path d="M0 910 H1080" stroke="#9BE7FF" strokeWidth={8} opacity={0.35} />
      <BrandTag label="SECOND LIFE / TOWN" />
      <g transform={`translate(${princeX} 860) rotate(${Math.sin(frame * 0.15) * 4})`}>
        <ElfPrince x={0} y={0} scale={1.14} />
      </g>
      <g transform={`translate(${300 - chase * 120} 850)`}>
        <FemalePlayer x={0} y={0} scale={0.88} variant={0} />
      </g>
      <g transform={`translate(${780 + chase * 120} 850)`}>
        <FemalePlayer x={0} y={0} scale={0.92} variant={1} />
      </g>
      <g transform={`translate(${150 + chase * 100} 900)`}>
        <FemalePlayer x={0} y={0} scale={0.68} variant={1} />
      </g>
      <g transform={`translate(${930 - chase * 100} 900)`}>
        <FemalePlayer x={0} y={0} scale={0.7} variant={0} />
      </g>
      {Array.from({ length: 8 }, (_, i) => {
        const x = 170 + i * 105 + Math.sin(frame * 0.09 + i) * 16;
        const y = 310 + Math.cos(frame * 0.08 + i) * 25;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${0.65 + 0.2 * Math.sin(frame * 0.08 + i)})`}>
            <path d="M0 24 C-40 0 -34 -32 -10 -30 Q0 -30 0 -15 Q10 -30 22 -30 C48 -30 38 4 0 24 Z" fill="#FF8AB7" />
          </g>
        );
      })}
      <g transform={`translate(540 210) scale(${0.85 + 0.15 * progress})`}>
        <rect x={-180} y={-52} width={360} height={78} rx={24} fill="#10182C" opacity={0.82} />
        <text x={0} y={0} textAnchor="middle" fill="#FFFFFF" fontSize={26} fontWeight={900}>POPULAR PLAYER!</text>
      </g>
    </g>
  );
};

const MonsterHuntScene: React.FC<{ frame: number; progress: number }> = ({ frame, progress }) => {
  const strike = easeOut(frame, 92, 138);
  const recoil = easeOut(frame, 128, 160);
  const princeX = 735 + 80 * strike - 38 * recoil;
  const princeY = 860 - 45 * strike + 15 * recoil;
  const monsterX = 300 - 100 * recoil;
  const kickRotation = -6 - 24 * strike + 30 * recoil;
  return (
    <g>
      <rect width={1080} height={1070} fill="#264653" />
      <circle cx={870} cy={210} r={112} fill="#E9C46A" opacity={0.7} />
      <path d="M0 640 L130 360 L260 650 L400 330 L540 650 L690 370 L830 650 L980 340 L1080 620 V1070 H0 Z" fill="#2A6F62" />
      <path d="M0 810 Q240 740 500 820 T1080 800 V1070 H0 Z" fill="#1F514A" />
      <path d="M0 940 Q250 880 520 940 T1080 920" fill="none" stroke="#78C6A3" strokeWidth={8} opacity={0.5} />
      <BrandTag label="MONSTER HUNT" />
      <g transform={`translate(${monsterX} 875) rotate(${recoil * 18})`}>
        <Monster x={0} y={0} scale={1.28} />
      </g>
      <g transform={`translate(${princeX} ${princeY}) rotate(${kickRotation})`}>
        <ElfPrince x={0} y={0} scale={1.18} kick={strike > 0.45} />
      </g>
      <g opacity={strike}>
        <path d={`M${460 - 40 * strike} 610 Q${560} ${490 - 20 * strike} ${680 + 40 * strike} 600`} fill="none" stroke="#F9C74F" strokeWidth={18} strokeLinecap="round" />
        <path d={`M${470 - 35 * strike} 660 Q${565} ${560 - 20 * strike} ${680 + 30 * strike} 650`} fill="none" stroke="#F4A261" strokeWidth={10} strokeLinecap="round" />
        <IngredientBurst x={560} y={580} progress={strike} />
      </g>
      <g transform="translate(820 240)">
        <rect x={-132} y={-42} width={264} height={84} rx={20} fill="#10182C" opacity={0.84} />
        <text x={0} y={-5} textAnchor="middle" fill="#F9C74F" fontSize={18} fontWeight={900}>COMBO ATTACK</text>
        <text x={0} y={24} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={900}>KICK x{Math.max(1, Math.ceil(progress * 5))}</text>
      </g>
      <g transform="translate(245 250) rotate(-8)">
        <rect x={-112} y={-38} width={224} height={76} rx={18} fill="#F9C74F" />
        <text x={0} y={8} textAnchor="middle" fill="#264653" fontSize={23} fontWeight={900}>CHOP! TWIST!</text>
      </g>
      {Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * Math.PI * 2;
        const r = 130 + strike * 70;
        return <path key={i} d={`M${560 + Math.cos(a) * r} ${590 + Math.sin(a) * r * 0.65} l${Math.cos(a) * 26} ${Math.sin(a) * 26}`} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={strike * (1 - recoil * 0.4)} />;
      })}
    </g>
  );
};

const BloodElfScene: React.FC<{ frame: number; progress: number }> = ({ frame, progress }) => {
  const titleIn = easeOut(frame, 18, 76);
  const princeScale = 1.2 + 0.06 * Math.sin(frame * 0.07);
  return (
    <g>
      <rect width={1080} height={1070} fill="#251B3D" />
      <circle cx={540} cy={480} r={370} fill="#B23A48" opacity={0.18 + 0.08 * Math.sin(frame * 0.04)} />
      <circle cx={540} cy={480} r={280} fill="none" stroke="#F9C74F" strokeWidth={7} strokeDasharray="14 18" opacity={0.6} />
      <path d="M0 900 Q260 820 540 900 T1080 890 V1070 H0 Z" fill="#49315F" />
      <g transform="translate(245 900) rotate(-12)">
        <Monster x={0} y={0} scale={0.9} flattened />
      </g>
      <g transform={`translate(650 865) scale(${princeScale})`}>
        <ElfPrince x={0} y={0} scale={1.16} />
      </g>
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2 + frame * 0.008;
        const r = 330 + Math.sin(frame * 0.05 + i) * 18;
        return <circle key={i} cx={540 + Math.cos(a) * r} cy={500 + Math.sin(a) * r * 0.68} r={5 + (i % 3) * 3} fill={i % 2 ? "#F9C74F" : "#F28482"} opacity={0.8} />;
      })}
      <g transform={`translate(540 ${300 + (1 - titleIn) * 55}) scale(${0.72 + 0.28 * titleIn})`}>
        <text x={0} y={0} textAnchor="middle" fill="#FFFFFF" fontSize={94} fontWeight={1000} letterSpacing={7}>BLOOD ELF</text>
        <path d="M-280 28 H280" stroke="#F9C74F" strokeWidth={9} strokeLinecap="round" />
        <text x={0} y={76} textAnchor="middle" fill="#F9C74F" fontSize={22} fontWeight={900} letterSpacing={6}>THE LEGEND BEGINS</text>
      </g>
      <g transform="translate(540 1010)">
        <rect x={-185} y={-28} width={370} height={54} rx={27} fill="#F9C74F" />
        <text x={0} y={8} textAnchor="middle" fill="#251B3D" fontSize={21} fontWeight={900} letterSpacing={2}>PANGERAN • SECOND LIFE</text>
      </g>
    </g>
  );
};

export const SecondLifeFlatVector: React.FC = () => {
  const frame = useCurrentFrame();
  const beat = getSecondLifeBeat(frame);
  const progress = getSecondLifeBeatProgress(frame, beat);
  const beatNumber = SECOND_LIFE_BEATS.findIndex((item) => item.id === beat.id) + 1;

  let scene: React.ReactNode;
  switch (beat.id) {
    case "future":
      scene = <FutureScene frame={frame - beat.start} progress={progress} />;
      break;
    case "feng-lan":
      scene = <FengLanScene frame={frame - beat.start} progress={progress} />;
      break;
    case "transformation":
      scene = <TransformationScene frame={frame - beat.start} progress={progress} />;
      break;
    case "crowd":
      scene = <CrowdScene frame={frame - beat.start} progress={progress} />;
      break;
    case "monster-hunt":
      scene = <MonsterHuntScene frame={frame - beat.start} progress={progress} />;
      break;
    default:
      scene = <BloodElfScene frame={frame - beat.start} progress={progress} />;
      break;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#14213D" }}>
      <svg
        viewBox={`0 0 ${SECOND_LIFE_WIDTH} ${SECOND_LIFE_HEIGHT}`}
        width={SECOND_LIFE_WIDTH}
        height={SECOND_LIFE_HEIGHT}
        style={{ position: "absolute", inset: 0 }}
      >
        {scene}
        <CaptionPanel lines={beat.captionLines} beatNumber={beatNumber} frame={frame} start={beat.start} />
      </svg>
    </AbsoluteFill>
  );
};

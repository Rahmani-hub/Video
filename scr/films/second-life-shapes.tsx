/**
 * SHAPE LAYER
 * Reusable, style-neutral SVG geometry for the Second Life story.
 * Flat colour choices and scene composition belong in second-life-flat-vector.tsx.
 */
import React from "react";

type PositionProps = {
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
};

export const CitySkyline: React.FC<{ shift?: number }> = ({ shift = 0 }) => (
  <g>
    <circle cx={860} cy={220} r={112} fill="#F9C74F" opacity={0.9} />
    <path d="M0 760 L0 570 L100 570 L100 500 L220 500 L220 625 L310 625 L310 450 L430 450 L430 570 L520 570 L520 390 L650 390 L650 560 L740 560 L740 470 L850 470 L850 600 L950 600 L950 520 L1080 520 L1080 760 Z" fill="#283D70" />
    {Array.from({ length: 9 }, (_, i) => {
      const x = ((i * 148 + shift) % 1320) - 120;
      const height = 150 + ((i * 47) % 170);
      return (
        <g key={i} transform={`translate(${x} ${760 - height})`}>
          <rect x={0} y={0} width={86} height={height} rx={8} fill={i % 2 ? "#354F88" : "#20345F"} />
          {Array.from({ length: 4 }, (_, j) => (
            <rect key={j} x={14 + (j % 2) * 34} y={22 + Math.floor(j / 2) * 38} width={16} height={22} rx={4} fill="#70D6FF" opacity={0.7} />
          ))}
        </g>
      );
    })}
    <path d="M0 760 H1080 V1020 H0 Z" fill="#17264A" />
    <path d="M0 850 Q250 780 520 850 T1080 850" fill="none" stroke="#4CC9F0" strokeWidth={7} opacity={0.35} />
    {Array.from({ length: 24 }, (_, i) => (
      <circle key={i} cx={(i * 97) % 1080} cy={90 + ((i * 61) % 570)} r={3 + (i % 3)} fill="#FFFFFF" opacity={0.35 + (i % 4) * 0.1} />
    ))}
  </g>
);

export const FengLan: React.FC<PositionProps> = ({ x = 0, y = 0, scale = 1, rotation = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
    {/* hair behind the head */}
    <path d="M-70 -210 Q-92 -305 0 -316 Q94 -300 76 -198 L92 -75 Q70 -38 45 -82 L-46 -82 Q-82 -50 -96 -94 Z" fill="#20243A" />
    <ellipse cx={0} cy={-205} rx={66} ry={78} fill="#F3BE9A" />
    <path d="M-66 -222 Q-66 -302 0 -300 Q70 -295 72 -222 Q38 -254 6 -260 Q-20 -232 -66 -222 Z" fill="#20243A" />
    <path d="M-72 -190 Q-84 -120 -55 -94 L-45 -188 Z M72 -188 Q90 -116 52 -86 L48 -186 Z" fill="#20243A" />
    <circle cx={-24} cy={-205} r={6} fill="#283044" />
    <circle cx={24} cy={-205} r={6} fill="#283044" />
    <path d="M-14 -170 Q0 -160 14 -170" fill="none" stroke="#B85F62" strokeWidth={5} strokeLinecap="round" />
    <path d="M-72 -112 Q-92 -80 -84 22 L-58 88 H58 L84 22 Q92 -80 72 -112 Q0 -142 -72 -112 Z" fill="#8E6CCF" />
    <path d="M-72 -108 L0 -56 L72 -108 L56 6 L-56 6 Z" fill="#B69AE8" />
    <path d="M-55 82 L-52 176 H-8 L-4 88 Z M8 88 L12 176 H56 L52 82 Z" fill="#293B65" />
    <path d="M-60 170 H-5 L-12 198 H-76 Q-83 184 -60 170 Z M12 170 H58 Q78 184 70 198 H8 Z" fill="#F2D7C0" />
    <path d="M-88 -92 Q-120 -40 -106 26 L-75 36 L-60 -42 Z M88 -92 Q120 -40 106 26 L75 36 L60 -42 Z" fill="#8E6CCF" />
  </g>
);

export const ElfPrince: React.FC<PositionProps & { kick?: boolean }> = ({ x = 0, y = 0, scale = 1, rotation = 0, kick = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
    {/* cape */}
    <path d="M-60 -108 Q-118 -60 -108 95 L-58 165 L-2 80 L58 165 L108 95 Q118 -60 60 -108 Z" fill="#6B3FA0" />
    {/* pointed elf ears */}
    <path d="M-54 -226 L-124 -260 L-94 -184 L-50 -178 Z M54 -226 L124 -260 L94 -184 L50 -178 Z" fill="#F2C5A0" />
    {/* face and hair */}
    <ellipse cx={0} cy={-210} rx={65} ry={78} fill="#F4C9A7" />
    <path d="M-66 -232 Q-78 -310 0 -322 Q78 -310 66 -226 L48 -188 Q30 -232 10 -242 Q-14 -220 -66 -232 Z" fill="#E8E9F4" />
    <path d="M-66 -225 Q-92 -166 -58 -118 L-36 -176 L-48 -210 Z M66 -225 Q94 -160 55 -118 L38 -174 L48 -212 Z" fill="#D4D9EA" />
    <path d="M-32 -212 Q-22 -222 -10 -212 M12 -212 Q24 -222 36 -212" fill="none" stroke="#33415C" strokeWidth={5} strokeLinecap="round" />
    <path d="M-20 -172 Q0 -158 20 -172" fill="none" stroke="#B85F62" strokeWidth={5} strokeLinecap="round" />
    {/* neck and tunic */}
    <path d="M-24 -144 H24 L32 -110 H-32 Z" fill="#E6B28F" />
    <path d="M-70 -112 Q0 -148 70 -112 L94 30 L54 108 H-54 L-94 30 Z" fill="#E9F0F7" />
    <path d="M-70 -112 L0 -54 L70 -112 L48 4 H-48 Z" fill="#6C8EBF" />
    <path d="M-18 -58 L0 -34 L18 -58 L10 20 H-10 Z" fill="#F2C94C" />
    <path d="M-92 -88 Q-132 -48 -124 12 L-82 30 L-48 -34 Z M92 -88 Q132 -48 124 12 L82 30 L48 -34 Z" fill="#E9F0F7" />
    <path d="M-88 20 H88 L72 54 H-72 Z" fill="#4A356E" />
    <circle cx={0} cy={37} r={11} fill="#F2C94C" />
    {/* legs */}
    <path d="M-48 104 L-58 188 H-10 L-2 108 Z" fill="#35415E" />
    {kick ? (
      <path d="M10 108 L40 150 L124 128 L146 154 L44 192 L-8 150 Z" fill="#35415E" />
    ) : (
      <path d="M8 108 L10 188 H58 L52 104 Z" fill="#35415E" />
    )}
    <path d="M-64 180 H-8 L-4 210 H-82 Q-92 196 -64 180 Z" fill="#F2C94C" />
    {kick ? (
      <path d="M112 124 L156 116 L178 142 L136 160 L116 150 Z" fill="#F2C94C" />
    ) : (
      <path d="M8 180 H62 L80 210 H8 Q-2 198 8 180 Z" fill="#F2C94C" />
    )}
    {/* arms */}
    <path d="M-90 -82 Q-130 -44 -110 22 L-80 34 L-60 -26 Z M90 -82 Q130 -44 110 22 L80 34 L60 -26 Z" fill="#6C8EBF" />
    <circle cx={-92} cy={28} r={17} fill="#F4C9A7" />
    <circle cx={92} cy={28} r={17} fill="#F4C9A7" />
  </g>
);

export const FemalePlayer: React.FC<PositionProps & { variant?: number }> = ({ x = 0, y = 0, scale = 1, rotation = 0, variant = 0 }) => {
  const hair = variant % 2 === 0 ? "#E85D9E" : "#F08A5D";
  const outfit = variant % 2 === 0 ? "#F28CB8" : "#73D2DE";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
      <path d="M-50 -220 Q-64 -300 0 -302 Q64 -294 56 -214 L74 -104 L-74 -104 Z" fill={hair} />
      <ellipse cx={0} cy={-210} rx={54} ry={66} fill="#F4C7A5" />
      <path d="M-54 -230 Q-48 -296 8 -292 Q62 -278 54 -216 Q20 -250 -8 -250 Q-26 -228 -54 -230 Z" fill={hair} />
      <circle cx={-18} cy={-210} r={5} fill="#293044" />
      <circle cx={18} cy={-210} r={5} fill="#293044" />
      <path d="M-12 -178 Q0 -166 12 -178" fill="none" stroke="#C35B73" strokeWidth={4} strokeLinecap="round" />
      <path d="M-56 -130 Q0 -158 56 -130 L72 28 L-72 28 Z" fill={outfit} />
      <path d="M-42 24 L-36 140 H-4 L0 30 Z M8 30 L12 140 H44 L40 24 Z" fill="#34415E" />
      <path d="M-42 136 H-2 L-8 160 H-54 Z M12 136 H48 L60 160 H10 Z" fill="#F8E9E1" />
      <path d="M-64 -110 L-104 -50 L-84 8 L-54 -10 Z M64 -110 L104 -50 L84 8 L54 -10 Z" fill={outfit} />
    </g>
  );
};

export const Monster: React.FC<PositionProps & { flattened?: boolean }> = ({ x = 0, y = 0, scale = 1, rotation = 0, flattened = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale}) ${flattened ? "scale(1.2 0.42) translate(0 110)" : ""}`}>
    <path d="M-92 -130 L-138 -202 L-54 -178 Z M92 -130 L138 -202 L54 -178 Z" fill="#F2C14E" />
    <path d="M-112 -130 Q-156 -48 -112 58 Q-78 126 0 126 Q78 126 112 58 Q156 -48 112 -130 Q0 -198 -112 -130 Z" fill="#55A630" />
    <path d="M-68 -104 Q-38 -124 -14 -98 L-22 -64 L-64 -66 Z M14 -98 Q40 -124 68 -104 L64 -66 L22 -64 Z" fill="#F9F7F3" />
    <circle cx={-42} cy={-88} r={13} fill="#263238" />
    <circle cx={42} cy={-88} r={13} fill="#263238" />
    <path d="M-38 -24 Q0 8 38 -24" fill="none" stroke="#31572C" strokeWidth={12} strokeLinecap="round" />
    <path d="M-96 -38 Q-172 -8 -158 54 L-118 70 L-80 12 Z M96 -38 Q172 -8 158 54 L118 70 L80 12 Z" fill="#55A630" />
    <path d="M-58 94 L-76 164 H-26 L-10 112 Z M10 112 L26 164 H76 L58 94 Z" fill="#386641" />
    <ellipse cx={-142} cy={55} rx={34} ry={23} fill="#6ABF4B" />
    <ellipse cx={142} cy={55} rx={34} ry={23} fill="#6ABF4B" />
  </g>
);

export const IngredientBurst: React.FC<{ x: number; y: number; progress: number }> = ({ x, y, progress }) => (
  <g transform={`translate(${x} ${y})`} opacity={Math.max(0, 1 - progress * 0.75)}>
    <g transform={`translate(${-110 - 90 * progress} ${-45 - 35 * progress}) rotate(${-25 + progress * 80})`}>
      <path d="M-12 0 Q0 -44 12 0 Q0 38 -12 0 Z" fill="#F77F00" />
      <path d="M0 -35 L-8 -54 M0 -35 L10 -58" stroke="#70A44B" strokeWidth={8} strokeLinecap="round" />
    </g>
    <g transform={`translate(${0 + 30 * progress} ${-110 - 55 * progress}) rotate(${progress * 130})`}>
      <circle r={28} fill="#F94144" />
      <path d="M-5 -24 Q0 -45 8 -28" fill="none" stroke="#70A44B" strokeWidth={8} strokeLinecap="round" />
    </g>
    <g transform={`translate(${110 + 90 * progress} ${-30 - 25 * progress}) rotate(${progress * -100})`}>
      <path d="M-28 18 Q-36 -32 0 -42 Q36 -32 28 18 Q0 48 -28 18 Z" fill="#F9C74F" />
      <path d="M-15 -18 Q0 -28 15 -18" fill="none" stroke="#E09F3E" strokeWidth={6} strokeLinecap="round" />
    </g>
    <path d="M-175 30 Q-80 -85 0 -20 Q90 -100 180 10" fill="none" stroke="#FFE66D" strokeWidth={12} strokeLinecap="round" strokeDasharray="18 18" />
  </g>
);

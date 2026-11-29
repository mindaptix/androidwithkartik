/**
 * Detailed, animated landmark scenes for the Berlin and Bengaluru chapters.
 *
 * Original illustrations built from simple shapes. Colours come from CSS
 * variables (see `.scene` in globals.css) that blend from day tones to night
 * tones via `--night`, so the scene follows the scrolling sky. Moving parts
 * (trains, boats, autos, birds, kites, flags) are plain CSS animations.
 */

import type { ReactNode } from "react";

const W = 1440;
const H = 360;

/* ---------------- shared bits ---------------- */

function LitWindows({ x, y, cols, rows, dx = 12, dy = 16, w = 5, h = 8 }: {
  x: number; y: number; cols: number; rows: number; dx?: number; dy?: number; w?: number; h?: number;
}) {
  const out: ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if ((r * 5 + c * 3 + x) % 4 === 0) continue;
      out.push(<rect key={`${r}-${c}`} x={x + c * dx} y={y + r * dy} width={w} height={h} rx={1} />);
    }
  }
  return <g className="scene-lit">{out}</g>;
}

function Birds({ y, delay = 0 }: { y: number; delay?: number }) {
  return (
    <g className="scene-birds" style={{ animationDelay: `${delay}s` }}>
      {[0, 22, 40].map((dx, i) => (
        <path
          key={i}
          className="scene-bird"
          d={`M${dx} ${y + (i % 2) * 8} q5 -6 10 0 q5 -6 10 0`}
          fill="none"
          stroke="var(--bird)"
          strokeWidth={2}
          strokeLinecap="round"
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
    </g>
  );
}

function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g className="scene-tree" transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-3} y={-30} width={6} height={30} fill="var(--trunk)" />
      <circle cx={0} cy={-44} r={20} fill="var(--leaf)" />
      <circle cx={-14} cy={-34} r={14} fill="var(--leaf-2)" />
      <circle cx={14} cy={-36} r={15} fill="var(--leaf-2)" />
    </g>
  );
}

function Lamp({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 1.5} y={y - 34} width={3} height={34} fill="var(--steel-dark)" />
      <rect x={x - 6} y={y - 38} width={12} height={5} rx={2} fill="var(--steel-dark)" />
      <circle cx={x} cy={y - 30} r={14} className="scene-glow" />
    </g>
  );
}

/* ---------------- Berlin ---------------- */

function BerlinScene() {
  return (
    <>
      <defs>
        <clipPath id="ubahn-clip">
          <rect x={1228} y={228} width={214} height={36} />
        </clipPath>
      </defs>

      <Birds y={60} />
      <Birds y={100} delay={-9} />

      {/* far city */}
      <g fill="var(--far)">
        {[
          [0, 230, 90], [80, 210, 70], [150, 240, 110], [360, 220, 80], [620, 236, 60],
          [960, 226, 70], [1180, 214, 60], [1250, 236, 90], [1360, 220, 80],
        ].map(([x, y, w]) => (
          <rect key={x} x={x} y={y} width={w} height={H - y} />
        ))}
      </g>

      {/* Fernsehturm (TV tower) */}
      <g>
        <rect x={297} y={10} width={6} height={64} fill="var(--steel)" />
        <rect x={297} y={30} width={6} height={6} fill="#e3483e" />
        <rect x={297} y={50} width={6} height={6} fill="#e3483e" />
        <circle cx={300} cy={10} r={4} fill="#ff3b30" className="scene-blink" />
        <rect x={293} y={70} width={14} height={34} fill="var(--concrete)" />
        <circle cx={300} cy={126} r={30} fill="var(--steel)" />
        <path d="M270 126 a30 30 0 0 0 60 0z" fill="var(--steel-dark)" opacity={0.35} />
        <rect x={268} y={121} width={64} height={9} rx={4} fill="var(--steel-dark)" />
        <LitWindows x={274} y={123} cols={5} rows={1} dx={11} h={4} />
        <polygon points="288,152 312,152 320,318 280,318" fill="var(--concrete)" />
        <rect x={244} y={292} width={112} height={26} fill="var(--stone-shade)" />
      </g>

      {/* Berliner Dom */}
      <g>
        <rect x={430} y={206} width={190} height={112} fill="var(--stone)" />
        <rect x={430} y={196} width={190} height={10} fill="var(--stone-shade)" />
        <rect x={496} y={160} width={58} height={40} fill="var(--stone)" />
        <path d="M488 164 Q525 74 562 164z" fill="var(--copper)" />
        <path d="M500 160 Q525 96 550 160" fill="none" stroke="var(--copper-dark)" strokeWidth={2} />
        <rect x={520} y={96} width={10} height={18} fill="var(--copper)" />
        <rect x={524} y={80} width={2} height={16} fill="var(--gold)" />
        <rect x={519} y={85} width={12} height={2} fill="var(--gold)" />
        {[430, 594].map((x) => (
          <g key={x}>
            <rect x={x} y={168} width={26} height={30} fill="var(--stone)" />
            <path d={`M${x - 2} 170 Q${x + 13} 136 ${x + 28} 170z`} fill="var(--copper)" />
          </g>
        ))}
        {[452, 482, 540, 570].map((x) => (
          <path key={x} d={`M${x} 300 v-40 a10 10 0 0 1 20 0 v40z`} fill="var(--stone-shade)" />
        ))}
        <path d="M510 318 v-58 a15 15 0 0 1 30 0 v58z" fill="var(--stone-deep)" />
        <LitWindows x={458} y={214} cols={12} rows={1} dx={14} />
      </g>

      {/* Brandenburger Tor */}
      <g>
        <rect x={636} y={244} width={44} height={74} fill="var(--stone-shade)" />
        <rect x={940} y={244} width={44} height={74} fill="var(--stone-shade)" />
        <rect x={676} y={190} width={268} height={10} fill="var(--stone-shade)" />
        <rect x={680} y={200} width={260} height={26} fill="var(--stone)" />
        <rect x={680} y={226} width={260} height={6} fill="var(--stone-shade)" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <rect x={690 + i * 44} y={232} width={20} height={86} fill="var(--stone)" />
            <rect x={687 + i * 44} y={232} width={26} height={5} fill="var(--stone-shade)" />
            <rect x={687 + i * 44} y={312} width={26} height={6} fill="var(--stone-shade)" />
          </g>
        ))}
        {/* quadriga */}
        <g fill="var(--copper)">
          <rect x={782} y={182} width={56} height={8} />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M${776 + i * 16} 182 l3 -14 l7 -4 l3 4 l-2 5 l5 3 v6z`} />
          ))}
          <rect x={806} y={150} width={8} height={30} />
          <circle cx={810} cy={146} r={5} />
          <path d="M806 156 l-16 -10 l4 12z M814 156 l16 -10 l-4 12z" />
          <rect x={809} y={130} width={2} height={20} />
          <rect x={804} y={130} width={12} height={8} />
        </g>
      </g>

      {/* Reichstag */}
      <g>
        <rect x={1000} y={214} width={226} height={104} fill="var(--stone)" />
        <rect x={998} y={184} width={38} height={134} fill="var(--stone-shade)" />
        <rect x={1190} y={184} width={38} height={134} fill="var(--stone-shade)" />
        <polygon points="1066,244 1113,220 1160,244" fill="var(--stone-shade)" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={1072 + i * 16} y={246} width={8} height={72} fill="var(--stone)" stroke="var(--stone-shade)" strokeWidth={1} />
        ))}
        <path d="M1072 214 Q1113 138 1154 214z" fill="var(--glass)" stroke="var(--steel)" strokeWidth={2} />
        {[1084, 1098, 1113, 1128, 1142].map((x) => (
          <path key={x} d={`M${x} 214 Q${(x + 1113) / 2} 160 1113 152`} fill="none" stroke="var(--steel)" strokeWidth={1} opacity={0.8} />
        ))}
        <circle cx={1113} cy={190} r={10} className="scene-glow" />
        <LitWindows x={1040} y={222} cols={3} rows={4} dx={10} dy={20} />
        <LitWindows x={1164} y={222} cols={2} rows={4} dx={10} dy={20} />
        {[1017, 1209].map((x, i) => (
          <g key={x}>
            <rect x={x - 1} y={146} width={2} height={40} fill="var(--steel-dark)" />
            <g className="scene-flag" style={{ animationDelay: `${i * 0.4}s` }}>
              <rect x={x + 1} y={146} width={26} height={5} fill="#1b1b1b" />
              <rect x={x + 1} y={151} width={26} height={5} fill="#dd0000" />
              <rect x={x + 1} y={156} width={26} height={5} fill="#ffce00" />
            </g>
          </g>
        ))}
      </g>

      {/* Oberbaumbrücke + U-Bahn */}
      <g>
        <rect x={1228} y={262} width={214} height={10} fill="var(--brick-dark)" />
        <rect x={1228} y={272} width={214} height={46} fill="var(--brick)" />
        {[1240, 1282, 1324, 1366, 1408].map((x) => (
          <path key={x} d={`M${x} 318 v-22 a16 16 0 0 1 32 0 v22z`} fill="var(--water)" />
        ))}
        {[1290, 1360].map((x) => (
          <g key={x}>
            <rect x={x} y={196} width={26} height={66} fill="var(--brick)" />
            <rect x={x - 3} y={192} width={32} height={6} fill="var(--brick-dark)" />
            <polygon points={`${x - 2},192 ${x + 13},166 ${x + 28},192`} fill="var(--brick-dark)" />
            <path d={`M${x + 8} 240 v-18 a5 5 0 0 1 10 0 v18z`} fill="var(--stone-deep)" />
          </g>
        ))}
        <rect x={1228} y={248} width={214} height={4} fill="var(--brick-dark)" />
        <g clipPath="url(#ubahn-clip)">
          <g className="scene-ubahn">
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <rect x={1030 + i * 62} y={238} width={58} height={22} rx={4} fill="#ffcc00" />
                <rect x={1030 + i * 62} y={252} width={58} height={4} fill="#e0a800" />
                {[0, 1, 2, 3].map((k) => (
                  <rect key={k} x={1036 + i * 62 + k * 13} y={242} width={8} height={7} rx={1} className="scene-train-window" />
                ))}
              </g>
            ))}
          </g>
        </g>
      </g>

      {/* East Side Gallery wall */}
      <g>
        <rect x={0} y={282} width={430} height={36} fill="var(--wall)" />
        <g className="scene-mural">
          <path d="M10 318 q20 -30 40 -8 q16 -20 34 0 v8z" fill="#ff5a8a" />
          <circle cx={110} cy={298} r={12} fill="#ffd23f" />
          <rect x={136} y={290} width={40} height={20} rx={10} fill="#4aa8ff" />
          <path d="M190 318 l20 -32 l20 32z" fill="#3ddc84" />
          <path d="M240 300 q20 -18 40 0 t40 0" stroke="#b08cff" strokeWidth={6} fill="none" />
          <rect x={330} y={288} width={26} height={26} fill="#ff8c42" transform="rotate(12 343 301)" />
          <circle cx={392} cy={302} r={10} fill="#ff5a8a" />
          <circle cx={408} cy={296} r={6} fill="#4aa8ff" />
        </g>
        {[0, 72, 144, 216, 288, 360].map((x) => (
          <rect key={x} x={x} y={282} width={2} height={36} fill="var(--wall-seam)" />
        ))}
      </g>

      <Tree x={460} y={318} s={0.8} />
      <Tree x={960} y={318} s={0.7} />
      <Lamp x={620} y={318} />
      <Lamp x={990} y={318} />

      {/* Spree */}
      <rect x={0} y={318} width={W} height={42} fill="var(--water)" />
      <g className="scene-shimmer">
        {[40, 210, 380, 560, 740, 930, 1110, 1290].map((x, i) => (
          <rect key={x} x={x} y={328 + (i % 3) * 9} width={60} height={2} rx={1} fill="var(--shine)" />
        ))}
      </g>
      <g className="scene-boat">
        <path d="M120 334 h120 l-14 14 h-96z" fill="var(--hull)" />
        <rect x={142} y={322} width={80} height={12} rx={3} fill="var(--boat-top)" />
        <LitWindows x={148} y={325} cols={6} rows={1} dx={12} h={5} />
        <rect x={150} y={316} width={4} height={6} fill="#dd0000" />
      </g>
      <g className="scene-boat-2">
        <path d="M900 340 h70 l-10 10 h-52z" fill="var(--hull)" />
        <rect x={914} y={330} width={40} height={10} rx={3} fill="var(--boat-top)" />
      </g>
    </>
  );
}

/* ---------------- London ---------------- */

function DoubleDecker() {
  // Red double-decker, drawn facing right at the origin; moved by the animation.
  return (
    <g className="scene-bus">
      <rect x={0} y={298} width={96} height={48} rx={6} fill="#d62828" />
      <rect x={0} y={320} width={96} height={4} fill="#a51d1d" />
      {[0, 1, 2, 3, 4].map((k) => (
        <rect key={`u${k}`} x={8 + k * 17} y={304} width={13} height={11} rx={2} className="scene-train-window" />
      ))}
      {[0, 1, 2, 3].map((k) => (
        <rect key={`l${k}`} x={8 + k * 17} y={328} width={13} height={11} rx={2} className="scene-train-window" />
      ))}
      <rect x={78} y={328} width={12} height={16} rx={1} fill="#7a1414" />
      <rect x={30} y={299} width={36} height={4} rx={1} fill="#ffd23f" />
      <circle cx={20} cy={348} r={7} fill="#141414" />
      <circle cx={76} cy={348} r={7} fill="#141414" />
      <circle cx={20} cy={348} r={2.5} fill="#9aa4b2" />
      <circle cx={76} cy={348} r={2.5} fill="#9aa4b2" />
      <circle cx={96} cy={338} r={3} className="scene-headlight" />
    </g>
  );
}

function BlackCab({ cls, delay = 0 }: { cls: string; delay?: number }) {
  return (
    <g className={cls} style={{ animationDelay: `${delay}s` }}>
      <path d="M0 346 v-14 q0 -6 6 -7 l8 -10 q3 -3 8 -3 h18 q5 0 8 4 l7 9 q7 1 7 8 v13z" fill="#1d1f24" />
      <rect x={16} y={318} width={10} height={8} rx={1} className="scene-train-window" />
      <rect x={30} y={318} width={12} height={8} rx={1} className="scene-train-window" />
      <rect x={22} y={309} width={12} height={4} rx={1} fill="#ffb703" />
      <circle cx={12} cy={348} r={6} fill="#0d0d0d" />
      <circle cx={48} cy={348} r={6} fill="#0d0d0d" />
      <circle cx={12} cy={348} r={2} fill="#9aa4b2" />
      <circle cx={48} cy={348} r={2} fill="#9aa4b2" />
      <circle cx={57} cy={336} r={2.5} className="scene-headlight" />
    </g>
  );
}

function PhoneBox({ x }: { x: number }) {
  return (
    <g>
      <rect x={x} y={276} width={22} height={42} rx={2} fill="#c1121f" />
      <path d={`M${x - 1} 278 q12 -8 24 0z`} fill="#9b0e18" />
      <rect x={x + 3} y={281} width={16} height={4} fill="#1d1f24" />
      {[0, 1, 2].map((r) => (
        <rect key={r} x={x + 4} y={289 + r * 8} width={14} height={6} rx={1} className="scene-train-window" />
      ))}
    </g>
  );
}

function UnionFlag({ x, y }: { x: number; y: number }) {
  return (
    <g className="scene-flag">
      <rect x={x} y={y} width={30} height={18} fill="#012169" />
      <path d={`M${x} ${y} L${x + 30} ${y + 18} M${x + 30} ${y} L${x} ${y + 18}`} stroke="#fff" strokeWidth={3.5} />
      <path d={`M${x} ${y} L${x + 30} ${y + 18} M${x + 30} ${y} L${x} ${y + 18}`} stroke="#C8102E" strokeWidth={1.4} />
      <path d={`M${x + 15} ${y} V${y + 18} M${x} ${y + 9} H${x + 30}`} stroke="#fff" strokeWidth={5} />
      <path d={`M${x + 15} ${y} V${y + 18} M${x} ${y + 9} H${x + 30}`} stroke="#C8102E" strokeWidth={3} />
    </g>
  );
}

const EYE = { cx: 196, cy: 148, r: 116 };
const POD_COLORS = ["#ff5a8a", "#4aa8ff", "#ffd23f", "#3ddc84", "#b08cff", "#ff8c42"];

function LondonScene() {
  const spokes = Array.from({ length: 16 }, (_, i) => (i * Math.PI * 2) / 16);
  return (
    <>
      <Birds y={64} />
      <Birds y={110} delay={-14} />

      {/* the Thames (full width, behind the landmarks) */}
      <rect x={0} y={290} width={W} height={30} fill="var(--water)" />
      <g className="scene-shimmer">
        {[60, 260, 470, 690, 880, 1060, 1260].map((x, i) => (
          <rect key={x} x={x} y={296 + (i % 3) * 7} width={50} height={2} rx={1} fill="var(--shine)" />
        ))}
      </g>

      {/* Landmarks are drawn a little smaller and pulled to the middle, so the
          London Eye and Tower Bridge stay on screen when the edges are cropped. */}
      <g transform="translate(720 300) scale(0.8) translate(-720 -300)">

      {/* far city */}
      <g fill="var(--far)">
        {[
          [300, 226, 70], [640, 214, 80], [700, 236, 60], [900, 200, 40], [1100, 220, 60], [1380, 210, 60],
        ].map(([x, y, w]) => (
          <rect key={x} x={x} y={y} width={w} height={H - y} />
        ))}
      </g>

      {/* The Shard */}
      <g>
        <polygon points="1000,290 1046,34 1092,290" fill="var(--glass-solid)" />
        <polygon points="1046,34 1092,290 1052,290" fill="var(--steel)" opacity={0.55} />
        <path d="M1040 42 l6 -14 l6 14" stroke="var(--steel-dark)" strokeWidth={2} fill="none" />
        <LitWindows x={1018} y={150} cols={5} rows={7} dx={12} dy={18} w={4} h={6} />
        <circle cx={1046} cy={30} r={3} fill="#ff3b30" className="scene-blink" />
      </g>

      {/* the Gherkin */}
      <g>
        <path d="M914 290 q-26 -70 0 -150 q12 -22 24 0 q26 80 0 150z" fill="var(--glass-solid)" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${900 + i * 6} ${290 - i * 4} q20 -60 ${18 - i * 2} -${120 - i * 8}`} stroke="var(--steel-dark)" strokeWidth={1.2} fill="none" opacity={0.6} />
        ))}
      </g>

      {/* St Paul's Cathedral */}
      <g>
        <rect x={756} y={226} width={132} height={64} fill="var(--stone)" />
        <rect x={756} y={220} width={132} height={8} fill="var(--stone-shade)" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x={766 + i * 17} y={240} width={7} height={50} fill="var(--stone-shade)" />
        ))}
        <rect x={792} y={184} width={60} height={38} fill="var(--stone)" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={796 + i * 12} y={190} width={5} height={30} fill="var(--stone-shade)" />
        ))}
        <path d="M786 186 Q822 104 858 186z" fill="var(--steel)" />
        <path d="M798 186 Q822 124 846 186" fill="none" stroke="var(--steel-dark)" strokeWidth={1.5} opacity={0.6} />
        <rect x={816} y={116} width={12} height={18} fill="var(--stone)" />
        <circle cx={822} cy={112} r={5} fill="var(--gold)" />
        <rect x={821} y={96} width={2} height={14} fill="var(--gold)" />
        <rect x={817} y={100} width={10} height={2} fill="var(--gold)" />
        {[748, 872].map((x) => (
          <g key={x}>
            <rect x={x} y={196} width={24} height={30} fill="var(--stone)" />
            <path d={`M${x - 2} 198 Q${x + 12} 170 ${x + 26} 198z`} fill="var(--steel)" />
          </g>
        ))}
        <LitWindows x={770} y={228} cols={7} rows={1} dx={17} h={6} />
      </g>

      {/* London Eye */}
      <g>
        <path d={`M${EYE.cx} ${EYE.cy} L${EYE.cx - 54} 292 M${EYE.cx} ${EYE.cy} L${EYE.cx + 54} 292`} stroke="var(--steel)" strokeWidth={7} strokeLinecap="round" />
        <g className="scene-eye">
          <circle cx={EYE.cx} cy={EYE.cy} r={EYE.r} fill="none" stroke="var(--concrete)" strokeWidth={5} />
          <circle cx={EYE.cx} cy={EYE.cy} r={EYE.r - 10} fill="none" stroke="var(--steel)" strokeWidth={2} />
          {spokes.map((a, i) => (
            <line
              key={i}
              x1={EYE.cx}
              y1={EYE.cy}
              x2={Math.round((EYE.cx + Math.cos(a) * (EYE.r - 10)) * 10) / 10}
              y2={Math.round((EYE.cy + Math.sin(a) * (EYE.r - 10)) * 10) / 10}
              stroke="var(--steel)"
              strokeWidth={1.2}
            />
          ))}
          {spokes.map((a, i) => (
            <ellipse
              key={`p${i}`}
              cx={Math.round((EYE.cx + Math.cos(a) * (EYE.r + 6)) * 10) / 10}
              cy={Math.round((EYE.cy + Math.sin(a) * (EYE.r + 6)) * 10) / 10}
              rx={7}
              ry={5}
              fill={POD_COLORS[i % POD_COLORS.length]}
            />
          ))}
        </g>
        <circle cx={EYE.cx} cy={EYE.cy} r={9} fill="var(--steel-dark)" />
        <circle cx={EYE.cx} cy={EYE.cy} r={4} fill="var(--gold)" />
      </g>

      {/* Houses of Parliament */}
      <g>
        <rect x={360} y={236} width={316} height={54} fill="var(--stone)" />
        <rect x={360} y={230} width={316} height={8} fill="var(--stone-shade)" />
        {Array.from({ length: 21 }, (_, i) => (
          <path key={i} d={`M${364 + i * 15} 232 l3 -12 l3 12z`} fill="var(--stone-shade)" />
        ))}
        {[430, 520, 610].map((x) => (
          <g key={x}>
            <rect x={x} y={206} width={18} height={30} fill="var(--stone)" />
            <path d={`M${x - 2} 208 l11 -22 l11 22z`} fill="var(--palace-roof)" />
          </g>
        ))}
        <LitWindows x={370} y={244} cols={20} rows={2} dx={15} dy={20} w={6} h={10} />
        {/* Victoria Tower */}
        <rect x={366} y={150} width={44} height={86} fill="var(--stone-shade)" />
        <rect x={362} y={146} width={52} height={8} fill="var(--stone)" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={364 + i * 15} y={136} width={4} height={12} fill="var(--stone)" />
        ))}
        <LitWindows x={374} y={164} cols={3} rows={4} dx={11} dy={16} w={5} h={9} />
        <rect x={387} y={104} width={2} height={34} fill="var(--steel-dark)" />
        <UnionFlag x={389} y={104} />
        {/* Elizabeth Tower (Big Ben) */}
        <rect x={680} y={122} width={36} height={168} fill="var(--stone-shade)" />
        <rect x={676} y={84} width={44} height={40} fill="var(--stone)" />
        <circle cx={698} cy={104} r={15} fill="#fffaf0" stroke="var(--gold)" strokeWidth={3} />
        <circle cx={698} cy={104} r={15} className="scene-glow" />
        <g className="scene-clock-min">
          <circle cx={698} cy={104} r={14} fill="transparent" />
          <rect x={697} y={92} width={2} height={13} rx={1} fill="#1d1f24" />
        </g>
        <g className="scene-clock-hour">
          <circle cx={698} cy={104} r={14} fill="transparent" />
          <rect x={697} y={97} width={2.5} height={8} rx={1} fill="#1d1f24" />
        </g>
        <path d="M674 86 L698 40 L722 86z" fill="var(--palace-roof)" />
        <rect x={696} y={22} width={4} height={20} fill="var(--gold)" />
        <LitWindows x={688} y={134} cols={2} rows={8} dx={12} dy={18} w={5} h={9} />
      </g>

      {/* Tower Bridge */}
      <g>
        {[1184, 1336].map((x) => (
          <g key={x}>
            <rect x={x} y={150} width={48} height={150} fill="var(--stone)" />
            <rect x={x - 4} y={146} width={56} height={8} fill="var(--stone-shade)" />
            {[x - 2, x + 40].map((tx) => (
              <g key={tx}>
                <rect x={tx} y={124} width={10} height={26} fill="var(--stone)" />
                <path d={`M${tx - 1} 126 l6 -14 l6 14z`} fill="var(--steel-dark)" />
              </g>
            ))}
            <path d={`M${x + 6} 150 l18 -40 l18 40z`} fill="var(--steel-dark)" />
            <path d={`M${x + 14} 210 v-24 a10 10 0 0 1 20 0 v24z`} fill="var(--stone-deep)" />
            <LitWindows x={x + 8} y={226} cols={3} rows={2} dx={12} dy={20} w={5} h={9} />
          </g>
        ))}
        {/* high walkways */}
        <rect x={1232} y={162} width={104} height={8} fill="#3d7fc4" />
        <rect x={1232} y={176} width={104} height={8} fill="#3d7fc4" />
        {/* road deck */}
        <rect x={1100} y={266} width={340} height={10} fill="#3d7fc4" />
        <rect x={1100} y={276} width={340} height={4} fill="#2b5f96" />
        {/* suspension chains */}
        <path d="M1100 266 Q1150 240 1184 160" stroke="#7fb3e6" strokeWidth={5} fill="none" />
        <path d="M1384 160 Q1420 240 1440 262" stroke="#7fb3e6" strokeWidth={5} fill="none" />
        {[1120, 1140, 1160].map((x, i) => (
          <rect key={x} x={x} y={258 - i * 18} width={2} height={8 + i * 18} fill="#7fb3e6" />
        ))}
      </g>

      </g>

      <g className="scene-boat">
        <path d="M420 304 h90 l-10 10 h-70z" fill="var(--hull)" />
        <rect x={436} y={294} width={58} height={10} rx={3} fill="var(--boat-top)" />
        <LitWindows x={440} y={297} cols={5} rows={1} dx={11} h={4} />
      </g>

      {/* embankment */}
      <rect x={0} y={314} width={W} height={6} fill="var(--stone-shade)" />
      <Tree x={60} y={318} s={0.75} />
      <Tree x={560} y={318} s={0.7} />
      <Tree x={940} y={318} s={0.75} />
      <Lamp x={330} y={318} />
      <Lamp x={740} y={318} />
      <Lamp x={1120} y={318} />
      <PhoneBox x={600} />
      <PhoneBox x={1006} />

      {/* road + traffic */}
      <rect x={0} y={320} width={W} height={40} fill="var(--road)" />
      <g fill="var(--road-line)">
        {Array.from({ length: 18 }, (_, i) => (
          <rect key={i} x={20 + i * 80} y={339} width={40} height={2} rx={1} />
        ))}
      </g>
      <DoubleDecker />
      <BlackCab cls="scene-auto" delay={-8} />
      <BlackCab cls="scene-auto-rev" delay={-3} />
    </>
  );
}

/* ---------------- Bengaluru ---------------- */

function Auto({ cls, delay = 0 }: { cls: string; delay?: number }) {
  // auto-rickshaw drawn facing right at the origin, positioned by the animation
  return (
    <g className={cls} style={{ animationDelay: `${delay}s` }}>
      <path d="M0 340 v-16 q0 -14 14 -16 h22 q12 0 14 12 l4 20z" fill="#2e9d4f" />
      <path d="M2 324 q0 -14 14 -16 h20 q10 0 12 8 h-46z" fill="#1c1c1c" />
      <rect x={4} y={326} width={46} height={6} fill="#ffd23f" />
      <rect x={36} y={316} width={10} height={8} rx={1} className="scene-train-window" />
      <circle cx={10} cy={342} r={6} fill="#141414" />
      <circle cx={46} cy={342} r={6} fill="#141414" />
      <circle cx={10} cy={342} r={2} fill="#9aa4b2" />
      <circle cx={46} cy={342} r={2} fill="#9aa4b2" />
      <circle cx={54} cy={330} r={3} className="scene-headlight" />
    </g>
  );
}

function Kite({ x, y, color, delay = 0 }: { x: number; y: number; color: string; delay?: number }) {
  return (
    <g className="scene-kite" style={{ animationDelay: `${delay}s` }}>
      <path d={`M${x} ${y} Q${x + 30} ${y + 120} ${x - 60} ${y + 260}`} stroke="var(--bird)" strokeWidth={1} fill="none" opacity={0.5} />
      <polygon points={`${x},${y - 18} ${x + 14},${y} ${x},${y + 18} ${x - 14},${y}`} fill={color} />
      <path d={`M${x} ${y - 18} V${y + 18} M${x - 14} ${y} H${x + 14}`} stroke="rgba(0,0,0,0.25)" strokeWidth={1} />
      <path d={`M${x} ${y + 18} q-6 10 2 18 q8 8 -2 16`} stroke={color} strokeWidth={2} fill="none" />
    </g>
  );
}

/* ---- Bengaluru street life ---- */

function Bus() {
  // BMTC-style city bus, drawn facing right at the origin; moved by the animation.
  return (
    <g className="scene-bus">
      <defs>
        <clipPath id="bus-led-clip">
          <rect x={24} y={283} width={140} height={11} />
        </clipPath>
      </defs>
      <rect x={0} y={278} width={196} height={52} rx={8} fill="#2f66c9" />
      <rect x={0} y={312} width={196} height={14} fill="#f4f6fb" />
      <rect x={0} y={316} width={196} height={3} fill="#2f66c9" opacity={0.6} />
      <rect x={20} y={282} width={148} height={13} rx={2} fill="#111" />
      <g clipPath="url(#bus-led-clip)">
        <text x={0} y={292} className="scene-led" fontFamily="ui-monospace, monospace" fontSize={9} fontWeight={700} fill="#ffb000">
          500D · SILK BOARD → KORAMANGALA · ನಮ್ಮ ಬೆಂಗಳೂರು
        </text>
      </g>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={10 + i * 26} y={298} width={20} height={12} rx={2} className="scene-train-window" />
      ))}
      <path d="M176 298 h14 q6 0 6 8 v6 h-20z" fill="#bfe3ff" opacity={0.85} />
      <rect x={150} y={312} width={14} height={18} fill="#1f4fa3" />
      <circle cx={36} cy={332} r={9} fill="#141414" />
      <circle cx={160} cy={332} r={9} fill="#141414" />
      <circle cx={36} cy={332} r={3} fill="#9aa4b2" />
      <circle cx={160} cy={332} r={3} fill="#9aa4b2" />
      <circle cx={194} cy={322} r={3} className="scene-headlight" />
      <g className="scene-honk">
        <rect x={168} y={252} width={44} height={20} rx={10} fill="#fff8e7" stroke="#0f172a" strokeWidth={2} />
        <text x={190} y={266} textAnchor="middle" fontSize={11} fontWeight={800} fill="#0f172a">beep!</text>
      </g>
    </g>
  );
}

function Scooter({ cls, delay = 0, color = "#ffd23f" }: { cls: string; delay?: number; color?: string }) {
  return (
    <g className={cls} style={{ animationDelay: `${delay}s` }}>
      <path d="M2 342 q2 -16 18 -16 h10 l6 -14 h6 l-4 14 h8 q8 0 10 10 l2 6z" fill={color} />
      <circle cx={10} cy={344} r={6} fill="#141414" />
      <circle cx={48} cy={344} r={6} fill="#141414" />
      {/* rider */}
      <rect x={20} y={300} width={12} height={22} rx={5} fill="#3a4a7a" />
      <circle cx={27} cy={294} r={7} fill="#ef4444" />
      <rect x={28} y={292} width={6} height={4} rx={1} fill="#0f172a" opacity={0.6} />
      <path d="M30 306 l12 6" stroke="#3a4a7a" strokeWidth={4} strokeLinecap="round" />
      <path d="M24 320 l6 14" stroke="#1f2937" strokeWidth={4} strokeLinecap="round" />
      <circle cx={54} cy={334} r={2.5} className="scene-headlight" />
    </g>
  );
}

function Signal({ x }: { x: number }) {
  return (
    <g>
      <rect x={x + 6} y={292} width={4} height={26} fill="var(--steel-dark)" />
      <rect x={x} y={246} width={16} height={46} rx={4} fill="#1b1f2a" />
      <circle cx={x + 8} cy={256} r={5} className="scene-sig scene-sig-r" />
      <circle cx={x + 8} cy={269} r={5} className="scene-sig scene-sig-a" />
      <circle cx={x + 8} cy={282} r={5} className="scene-sig scene-sig-g" />
    </g>
  );
}

function CoffeeStall({ x }: { x: number }) {
  return (
    <g>
      {/* sign board */}
      <rect x={x + 6} y={232} width={108} height={30} rx={3} fill="#7a1f2b" />
      <text x={x + 60} y={248} textAnchor="middle" fontSize={13} fontWeight={800} fill="#ffd23f" lang="kn">
        ಕಾಫಿ
      </text>
      <text x={x + 60} y={258} textAnchor="middle" fontSize={7} fontWeight={700} fill="#fff1d6" letterSpacing={1}>
        FILTER COFFEE
      </text>
      {/* awning */}
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={x + i * 15} y={264} width={15} height={12} fill={i % 2 ? "#fff1d6" : "#e2463b"} />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <path key={i} d={`M${x + i * 15} 276 q7.5 8 15 0z`} fill={i % 2 ? "#fff1d6" : "#e2463b"} />
      ))}
      <rect x={x + 2} y={276} width={3} height={38} fill="var(--trunk)" />
      <rect x={x + 115} y={276} width={3} height={38} fill="var(--trunk)" />
      {/* counter */}
      <rect x={x + 4} y={292} width={112} height={22} fill="#8a5a35" />
      <rect x={x + 4} y={290} width={112} height={4} fill="#6b4226" />
      {/* steel tumbler + dabara */}
      {[30, 56, 82].map((dx, i) => (
        <g key={dx}>
          <path d={`M${x + dx} 290 l2 -12 h8 l2 12z`} fill="#c9d3de" />
          <ellipse cx={x + dx + 6} cy={290} rx={9} ry={2.5} fill="#aab4c0" />
          <path
            className="scene-steam"
            style={{ animationDelay: `${i * 0.7}s` }}
            d={`M${x + dx + 6} 274 q-5 -6 0 -12 q5 -6 0 -12`}
            fill="none"
            stroke="rgba(255,255,255,0.75)"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
}

const PETALS = [
  { x: 30, d: 0, dur: 7 },
  { x: 70, d: -2, dur: 8 },
  { x: 110, d: -4, dur: 6.5 },
  { x: 150, d: -1, dur: 9 },
  { x: 50, d: -5.5, dur: 7.5 },
  { x: 130, d: -3, dur: 8.5 },
];

function RainTree({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x - 8} 318 q4 -60 -10 -120 h14 q6 50 14 60 q10 -40 34 -70 l8 6 q-26 34 -32 84 q-2 24 0 40z`} fill="var(--trunk)" />
      <g className="scene-canopy">
        <ellipse cx={x - 30} cy={168} rx={70} ry={34} fill="var(--leaf-2)" />
        <ellipse cx={x + 40} cy={150} rx={80} ry={38} fill="var(--leaf)" />
        <ellipse cx={x + 110} cy={176} rx={60} ry={28} fill="var(--leaf-2)" />
        <ellipse cx={x + 10} cy={132} rx={60} ry={26} fill="var(--leaf)" />
        {[
          [-50, 160], [-10, 150], [30, 128], [70, 146], [110, 168], [0, 176], [60, 170], [130, 180], [-70, 176],
        ].map(([dx, y], i) => (
          <circle key={i} cx={x + dx} cy={y} r={5} fill="#ff6fae" className="scene-blossom" />
        ))}
      </g>
      {PETALS.map((p, i) => (
        <ellipse
          key={i}
          cx={x - 60 + p.x}
          cy={180}
          rx={3}
          ry={2}
          fill="#ff8cc0"
          className="scene-petal"
          style={{ animationDelay: `${p.d}s`, animationDuration: `${p.dur}s` }}
        />
      ))}
    </g>
  );
}

function Bougainvillea({ x }: { x: number }) {
  const blooms = [
    [-22, -18, 9], [-6, -26, 10], [12, -20, 9], [24, -10, 8], [-28, -6, 7], [2, -12, 9], [16, -30, 7],
  ];
  return (
    <g className="scene-tree" transform={`translate(${x} 314)`}>
      <ellipse cx={0} cy={-10} rx={34} ry={16} fill="var(--leaf-2)" />
      {blooms.map(([dx, dy, r], i) => (
        <circle key={i} cx={dx} cy={dy} r={r} fill={i % 2 ? "#e0287f" : "#ff4f9a"} className="scene-blossom" />
      ))}
    </g>
  );
}

function BengaluruScene() {
  return (
    <>
      <Birds y={70} delay={-4} />
      <Kite x={1180} y={70} color="#ff5a5f" />
      <Kite x={1290} y={110} color="#ffd23f" delay={-1.5} />
      <Kite x={380} y={90} color="#4aa8ff" delay={-0.8} />

      {/* far tech parks */}
      <g fill="var(--far)">
        {[
          [0, 200, 70], [60, 170, 50], [300, 190, 70], [380, 214, 60], [990, 200, 60], [1260, 210, 70], [1370, 180, 70],
        ].map(([x, y, w]) => (
          <rect key={x} x={x} y={y} width={w} height={H - y} />
        ))}
      </g>

      {/* UB City tower */}
      <g>
        <rect x={150} y={60} width={64} height={258} fill="var(--glass-solid)" />
        <polygon points="150,60 182,22 214,60" fill="var(--steel)" />
        <rect x={156} y={44} width={52} height={10} fill="var(--steel-dark)" />
        <rect x={180} y={4} width={4} height={22} fill="var(--steel)" />
        <circle cx={182} cy={4} r={4} fill="#ff3b30" className="scene-blink" />
        <LitWindows x={158} y={70} cols={5} rows={14} dx={10} dy={17} w={5} h={9} />
        <rect x={222} y={130} width={56} height={188} fill="var(--glass-solid)" />
        <LitWindows x={228} y={140} cols={4} rows={10} dx={12} dy={17} />
      </g>

      {/* Vidhana Soudha */}
      <g>
        <rect x={470} y={292} width={520} height={26} fill="var(--stone-shade)" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={612 + i * 8} y={292 + i * 8} width={236 - i * 16} height={2} fill="var(--stone-deep)" opacity={0.5} />
        ))}
        <rect x={490} y={206} width={480} height={86} fill="var(--stone)" />
        <rect x={486} y={198} width={488} height={8} fill="var(--stone-shade)" />
        {/* chhatris on the roofline */}
        {[540, 590, 870, 920].map((x) => (
          <g key={x}>
            <rect x={x - 8} y={186} width={16} height={12} fill="var(--stone)" />
            <path d={`M${x - 11} 188 q11 -20 22 0z`} fill="var(--stone-shade)" />
          </g>
        ))}
        {/* side domes */}
        {[520, 940].map((x) => (
          <g key={x}>
            <rect x={x - 16} y={168} width={32} height={30} fill="var(--stone)" />
            <path d={`M${x - 20} 170 Q${x} 128 ${x + 20} 170z`} fill="var(--stone-shade)" />
            <rect x={x - 1} y={132} width={2} height={10} fill="var(--gold)" />
          </g>
        ))}
        {/* central portico */}
        <rect x={624} y={186} width={212} height={14} fill="var(--stone-shade)" />
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={634 + i * 17} y={200} width={8} height={92} fill="var(--stone)" stroke="var(--stone-shade)" strokeWidth={1} />
        ))}
        {/* central dome */}
        <rect x={690} y={144} width={80} height={44} fill="var(--stone)" />
        <rect x={686} y={140} width={88} height={6} fill="var(--stone-shade)" />
        <path d="M684 142 Q730 52 776 142z" fill="var(--stone)" />
        <path d="M696 142 Q730 74 764 142" fill="none" stroke="var(--stone-shade)" strokeWidth={2} />
        <rect x={726} y={62} width={8} height={14} fill="var(--gold)" />
        <circle cx={730} cy={58} r={5} fill="var(--gold)" />
        <circle cx={730} cy={120} r={14} className="scene-glow" />
        <LitWindows x={500} y={216} cols={9} rows={3} dx={13} dy={24} w={6} h={11} />
        <LitWindows x={846} y={216} cols={9} rows={3} dx={13} dy={24} w={6} h={11} />
      </g>

      {/* Bangalore Palace */}
      <g>
        <rect x={1036} y={226} width={214} height={92} fill="var(--palace)" />
        {Array.from({ length: 18 }).map((_, i) => (
          <rect key={i} x={1036 + i * 12} y={218} width={7} height={8} fill="var(--palace)" />
        ))}
        {[1052, 1182].map((x, i) => (
          <g key={x}>
            <rect x={x} y={170 - i * 12} width={34} height={56 + i * 12} fill="var(--palace)" />
            <polygon points={`${x - 3},${172 - i * 12} ${x + 17},${136 - i * 14} ${x + 37},${172 - i * 12}`} fill="var(--palace-roof)" />
            <path d={`M${x + 11} 210 v-14 a6 6 0 0 1 12 0 v14z`} fill="var(--stone-deep)" />
          </g>
        ))}
        {[1100, 1130, 1160].map((x) => (
          <path key={x} d={`M${x} 300 v-30 a8 8 0 0 1 16 0 v30z`} fill="var(--stone-deep)" />
        ))}
        <LitWindows x={1044} y={238} cols={16} rows={2} dx={13} dy={22} />
      </g>

      {/* Lalbagh Glass House */}
      <g>
        <rect x={1268} y={300} width={172} height={18} fill="var(--stone-shade)" />
        <path d="M1278 300 Q1354 206 1430 300z" fill="var(--glass)" stroke="var(--steel)" strokeWidth={2} />
        <path d="M1318 300 Q1354 178 1390 300z" fill="var(--glass)" stroke="var(--steel)" strokeWidth={2} />
        {[1294, 1310, 1336, 1354, 1372, 1398, 1414].map((x) => (
          <path key={x} d={`M${x} 300 Q${(x + 1354) / 2} 230 1354 ${x > 1318 && x < 1390 ? 186 : 214}`} fill="none" stroke="var(--steel)" strokeWidth={1} opacity={0.7} />
        ))}
        <circle cx={1354} cy={262} r={18} className="scene-glow" />
      </g>

      {/* Namma Metro */}
      <g>
        <rect x={0} y={270} width={W} height={8} fill="var(--concrete)" />
        <rect x={0} y={278} width={W} height={3} fill="var(--steel-dark)" opacity={0.5} />
        {Array.from({ length: 13 }).map((_, i) => (
          <rect key={i} x={50 + i * 115} y={281} width={14} height={37} fill="var(--concrete)" />
        ))}
        <g className="scene-metro">
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={i * 92} y={246} width={88} height={24} rx={6} fill="#7b2fbe" />
              <rect x={i * 92} y={260} width={88} height={4} fill="#ffffff" opacity={0.85} />
              {[0, 1, 2, 3, 4].map((k) => (
                <rect key={k} x={i * 92 + 7 + k * 16} y={250} width={10} height={7} rx={1} className="scene-train-window" />
              ))}
            </g>
          ))}
          <circle cx={274} cy={256} r={3} className="scene-headlight" />
        </g>
      </g>

      {/* Cubbon Park trees, rain tree and bougainvillea */}
      <RainTree x={70} />
      <Bougainvillea x={480} />
      <Bougainvillea x={995} />
      <Tree x={1258} y={318} s={0.8} />
      <Lamp x={600} y={318} />
      <Lamp x={860} y={318} />
      <Lamp x={1180} y={318} />

      <CoffeeStall x={300} />
      <Signal x={1108} />

      {/* footpath curb */}
      <rect x={0} y={314} width={W} height={4} fill="var(--stone-shade)" />

      {/* road + traffic */}
      <rect x={0} y={318} width={W} height={42} fill="var(--road)" />
      <g fill="var(--road-line)">
        {Array.from({ length: 24 }).map((_, i) => (
          <rect key={i} x={i * 64} y={337} width={32} height={3} rx={1} />
        ))}
      </g>
      <Bus />
      <Scooter cls="scene-scooter" />
      <Auto cls="scene-auto" />
      <Auto cls="scene-auto" delay={-11} />
      <Auto cls="scene-auto-rev" delay={-5} />
      <Scooter cls="scene-scooter" delay={-7} color="#ff5a5f" />
    </>
  );
}

/* ---------------- Chandigarh ---------------- */

function OpenHand({ x }: { x: number }) {
  // Le Corbusier's Open Hand: a metal hand weather-vane on a tall mast.
  return (
    <g>
      <rect x={x - 16} y={282} width={32} height={20} fill="var(--concrete)" />
      <rect x={x - 3} y={170} width={6} height={114} fill="var(--steel-dark)" />
      <g className="scene-open-hand">
        <path
          d={`M${x - 34} 150 q-6 -30 4 -52 l8 18 q-2 -34 10 -52 l8 30 q4 -30 18 -40 l2 34 q10 -24 24 -26 l-8 38 q16 -8 26 0 q-20 18 -30 40 q-14 14 -34 14 q-18 0 -28 -4z`}
          fill="var(--steel)"
          stroke="var(--steel-dark)"
          strokeWidth={1.5}
        />
        <path d={`M${x - 14} 150 q6 -18 4 -40 M${x + 4} 146 q4 -22 6 -44`} stroke="var(--steel-dark)" strokeWidth={1.2} fill="none" />
      </g>
    </g>
  );
}

function SwanBoat({ cls, x, delay = 0 }: { cls: string; x: number; delay?: number }) {
  return (
    <g className={cls} style={{ animationDelay: `${delay}s` }}>
      <path d={`M${x} 336 h36 q8 0 10 -8 q2 -10 -6 -14 q-6 -2 -6 6 v6 h-34 q-6 0 -6 6z`} fill="var(--hull)" />
      <path d={`M${x + 38} 314 q4 -14 -4 -16 q-6 0 -4 6`} stroke="var(--hull)" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d={`M${x + 36} 300 l-6 2 l6 2z`} fill="#ff9f1c" />
      <rect x={x + 8} y={318} width={22} height={8} rx={2} fill="#ffd23f" opacity={0.9} />
    </g>
  );
}

function ChandigarhScene() {
  return (
    <>
      <Birds y={70} delay={-6} />
      {/* Shivalik hills */}
      <path d="M0 250 q120 -70 240 -40 q120 -60 260 -10 q140 -70 300 -20 q160 -60 320 -10 q160 -50 320 10 V318 H0z" fill="var(--hill)" />
      <path d="M0 270 q160 -40 320 -10 q180 -40 380 0 q200 -40 400 -6 q180 -30 340 10 V318 H0z" fill="var(--hill-2)" />

      {/* Secretariat: long slab with brise-soleil grid */}
      <g>
        <rect x={40} y={200} width={390} height={98} fill="var(--concrete)" />
        {Array.from({ length: 32 }).map((_, i) => (
          <rect key={`v${i}`} x={46 + i * 12} y={204} width={2} height={84} fill="var(--concrete-shade)" />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <rect key={`h${i}`} x={40} y={212 + i * 14} width={390} height={2} fill="var(--concrete-shade)" />
        ))}
        <LitWindows x={52} y={216} cols={30} rows={5} dx={12} dy={14} w={6} h={7} />
        <polygon points="430,298 470,298 430,230" fill="var(--concrete-shade)" />
        {[60, 140, 220, 300, 380].map((x) => (
          <rect key={x} x={x} y={298} width={8} height={16} fill="var(--concrete-shade)" />
        ))}
      </g>

      {/* Palace of Assembly */}
      <g>
        <rect x={520} y={214} width={300} height={90} fill="var(--concrete)" />
        {/* upturned portico roof on pilotis */}
        <path d="M500 196 q80 22 170 0 v10 q-85 20 -170 0z" fill="var(--concrete-shade)" />
        {[516, 556, 596, 636].map((x) => (
          <rect key={x} x={x} y={206} width={7} height={98} fill="var(--concrete-shade)" />
        ))}
        {/* enamel door */}
        <g>
          {[
            ["#e2463b", 0, 0], ["#ffd23f", 1, 0], ["#2f66c9", 0, 1], ["#3ddc84", 1, 1],
          ].map(([c, cx, cy], i) => (
            <rect key={i} x={566 + Number(cx) * 14} y={250 + Number(cy) * 22} width={14} height={22} fill={String(c)} opacity={0.85} />
          ))}
        </g>
        {/* hyperboloid tower with slanted top */}
        <path d="M690 214 q14 -40 0 -86 l64 -10 q-14 50 0 96z" fill="var(--concrete)" stroke="var(--concrete-shade)" strokeWidth={2} />
        <path d="M690 128 l64 -10" stroke="var(--concrete-shade)" strokeWidth={3} />
        {/* roof pyramid */}
        <polygon points="768,214 788,184 808,214" fill="var(--concrete-shade)" />
        <LitWindows x={680} y={232} cols={10} rows={3} dx={13} dy={20} />
      </g>

      <OpenHand x={960} />

      {/* Rock Garden: stone walls, figurines and a little waterfall */}
      <g>
        <path d="M1080 318 v-60 q20 -30 50 -10 q30 -26 60 -4 q30 -20 60 6 v68z" fill="var(--rock)" />
        <path d="M1140 318 v-30 a18 18 0 0 1 36 0 v30z" fill="var(--stone-deep)" />
        <rect x={1218} y={252} width={14} height={66} className="scene-waterfall" />
        {[1092, 1110, 1128, 1186, 1204].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy={300} r={5} fill={["#ff8c42", "#4aa8ff", "#ff5a8a", "#ffd23f", "#3ddc84"][i]} />
            <path d={`M${x - 6} 318 l6 -14 l6 14z`} fill={["#4aa8ff", "#ffd23f", "#3ddc84", "#ff5a8a", "#ff8c42"][i]} />
          </g>
        ))}
      </g>

      <Bougainvillea x={480} />
      <Bougainvillea x={870} />
      <Bougainvillea x={1300} />
      <Lamp x={660} y={314} />
      <Lamp x={1060} y={314} />

      {/* promenade + cyclist */}
      <rect x={0} y={312} width={W} height={6} fill="var(--stone-shade)" />
      <g className="scene-cyclist">
        <circle cx={10} cy={306} r={6} fill="none" stroke="var(--steel-dark)" strokeWidth={2} />
        <circle cx={34} cy={306} r={6} fill="none" stroke="var(--steel-dark)" strokeWidth={2} />
        <path d="M10 306 l10 -10 h10 l4 10 M20 296 l-2 -6" stroke="var(--steel-dark)" strokeWidth={2} fill="none" />
        <rect x={18} y={278} width={8} height={14} rx={3} fill="#ef4444" />
        <circle cx={23} cy={273} r={4} fill="#3a2a1f" />
      </g>

      {/* Sukhna Lake */}
      <rect x={0} y={318} width={W} height={42} fill="var(--water)" />
      <g className="scene-shimmer">
        {[60, 260, 470, 690, 900, 1110, 1310].map((x, i) => (
          <rect key={x} x={x} y={328 + (i % 3) * 9} width={70} height={2} rx={1} fill="var(--shine)" />
        ))}
      </g>
      <SwanBoat cls="scene-swan" x={200} />
      <SwanBoat cls="scene-swan-2" x={760} delay={-8} />
    </>
  );
}

/* ---------------- Jalandhar ---------------- */

function Tractor() {
  return (
    <g className="scene-tractor">
      <rect x={14} y={312} width={40} height={14} rx={2} fill="#d62828" />
      <rect x={34} y={296} width={20} height={18} rx={2} fill="#d62828" />
      <rect x={38} y={299} width={12} height={9} className="scene-train-window" />
      <rect x={20} y={302} width={4} height={10} fill="#2b2b2b" />
      <circle cx={48} cy={334} r={13} fill="#1c1c1c" />
      <circle cx={48} cy={334} r={5} fill="#f2c14e" />
      <circle cx={18} cy={338} r={8} fill="#1c1c1c" />
      <circle cx={18} cy={338} r={3} fill="#f2c14e" />
      <circle cx={8} cy={318} r={2.5} className="scene-headlight" />
    </g>
  );
}

function JalandharScene() {
  return (
    <>
      <Birds y={60} delay={-3} />
      <Kite x={1300} y={80} color="#ff5a5f" />
      <Kite x={420} y={70} color="#ffd23f" delay={-1.2} />
      <Kite x={160} y={110} color="#3ddc84" delay={-2.1} />

      {/* far farmhouses + trees */}
      <g fill="var(--far)">
        {[[0, 250, 80], [90, 262, 60], [1240, 256, 70], [1340, 244, 100]].map(([x, y, w]) => (
          <rect key={x} x={x} y={y} width={w} height={H - y} />
        ))}
      </g>

      {/* Jang-e-Azadi memorial tower */}
      <g>
        <path d="M290 296 L300 60 Q304 40 308 60 L318 296z" fill="var(--concrete)" />
        <path d="M300 60 L304 296 M308 60 L304 296" stroke="var(--concrete-shade)" strokeWidth={1.5} />
        {[100, 150, 200, 250].map((y) => (
          <rect key={y} x={296 + (y - 60) * 0.03} y={y} width={16} height={3} fill="var(--concrete-shade)" />
        ))}
        <rect x={262} y={290} width={84} height={14} fill="var(--stone-shade)" />
      </g>

      {/* modern campus block */}
      <g>
        <rect x={110} y={214} width={140} height={90} fill="var(--glass-solid)" />
        <rect x={110} y={206} width={140} height={8} fill="var(--steel)" />
        <LitWindows x={118} y={222} cols={10} rows={4} dx={13} dy={20} w={7} h={11} />
      </g>

      {/* Devi Talab Mandir with golden domes */}
      <g>
        <rect x={500} y={226} width={280} height={74} fill="var(--temple)" />
        <rect x={492} y={218} width={296} height={10} fill="var(--temple-shade)" />
        {[540, 740].map((x) => (
          <g key={x}>
            <rect x={x - 16} y={190} width={32} height={30} fill="var(--temple)" />
            <path d={`M${x - 20} 192 Q${x} 150 ${x + 20} 192z`} fill="var(--gold)" />
            <rect x={x - 1} y={146} width={2} height={10} fill="var(--gold)" />
          </g>
        ))}
        <rect x={600} y={170} width={80} height={50} fill="var(--temple)" />
        <path d="M590 174 Q640 70 690 174z" fill="var(--gold)" />
        <path d="M604 174 Q640 96 676 174" fill="none" stroke="var(--gold-dark)" strokeWidth={2} />
        <rect x={637} y={78} width={6} height={18} fill="var(--gold)" />
        <path d="M640 66 l8 10 h-16z" fill="#ff7a1a" className="scene-flag" />
        {[520, 560, 600, 680, 720, 760].map((x) => (
          <path key={x} d={`M${x} 300 v-34 a10 10 0 0 1 20 0 v34z`} fill="var(--temple-shade)" />
        ))}
        <circle cx={640} cy={150} r={16} className="scene-glow" />
        <LitWindows x={612} y={186} cols={5} rows={2} dx={12} dy={16} />
      </g>

      {/* Pushpa Gujral Science City dome with planet ring */}
      <g>
        <rect x={1010} y={276} width={200} height={28} fill="var(--concrete)" />
        <path d="M1030 278 a80 80 0 0 1 160 0z" fill="var(--steel)" />
        <path d="M1060 278 a50 50 0 0 1 100 0" fill="none" stroke="var(--steel-dark)" strokeWidth={2} opacity={0.6} />
        <ellipse cx={1110} cy={240} rx={110} ry={20} fill="none" stroke="var(--gold)" strokeWidth={3} className="scene-orbit" />
        <circle cx={1110} cy={230} r={30} className="scene-glow" />
      </g>

      {/* mustard + wheat fields */}
      <rect x={0} y={300} width={W} height={18} fill="var(--wheat)" />
      <g className="scene-field">
        {Array.from({ length: 48 }).map((_, i) => (
          <path key={i} d={`M${i * 30 + 6} 316 q3 -10 0 -16`} stroke="var(--mustard)" strokeWidth={2} fill="none" />
        ))}
        {Array.from({ length: 30 }).map((_, i) => (
          <circle key={`f${i}`} cx={i * 48 + 20} cy={303} r={2.5} fill="#ffe14d" />
        ))}
      </g>

      {/* the talab (sacred tank) in front of the temple, with steps */}
      <g>
        <rect x={520} y={300} width={240} height={18} fill="var(--temple-shade)" />
        <rect x={530} y={304} width={220} height={14} fill="var(--water)" />
        {[0, 1].map((i) => (
          <rect key={i} x={520} y={300 + i * 2} width={240} height={1} fill="var(--temple)" opacity={0.7} />
        ))}
        <rect x={560} y={309} width={40} height={2} rx={1} fill="var(--shine)" className="scene-shimmer" />
        <rect x={660} y={312} width={50} height={2} rx={1} fill="var(--shine)" className="scene-shimmer" />
      </g>

      {/* cricket in the field (Jalandhar = sports goods city) */}
      <g>
        <rect x={880} y={296} width={2} height={14} fill="#f5e6c8" />
        <rect x={884} y={296} width={2} height={14} fill="#f5e6c8" />
        <rect x={888} y={296} width={2} height={14} fill="#f5e6c8" />
        <g>
          <circle cx={906} cy={284} r={5} fill="#5b3a29" />
          <rect x={902} y={289} width={9} height={14} rx={3} fill="#2f66c9" />
          <path d="M904 303 l-2 10 M910 303 l2 10" stroke="#1f2937" strokeWidth={3} />
          <rect className="scene-bat" x={896} y={286} width={4} height={18} rx={1.5} fill="#e9c46a" />
        </g>
        <circle cx={940} cy={300} r={2.5} fill="#d62828" className="scene-ball" />
        <g>
          <circle cx={970} cy={286} r={5} fill="#5b3a29" />
          <rect x={966} y={291} width={9} height={14} rx={3} fill="#e2463b" />
          <path d="M968 305 l-3 9 M974 305 l3 9" stroke="#1f2937" strokeWidth={3} />
        </g>
      </g>

      <Tree x={420} y={300} s={0.9} />
      <Tree x={840} y={300} s={0.8} />
      <Tree x={1230} y={300} s={0.95} />

      {/* village road + tractor */}
      <rect x={0} y={318} width={W} height={42} fill="var(--road)" />
      <g fill="var(--road-line)">
        {Array.from({ length: 24 }).map((_, i) => (
          <rect key={i} x={i * 64} y={337} width={32} height={3} rx={1} />
        ))}
      </g>
      <Tractor />
      <Scooter cls="scene-scooter" delay={-5} color="#ff8c42" />
    </>
  );
}

export type SceneName = "berlin" | "bengaluru" | "chandigarh" | "jalandhar" | "london";

export function CityScene({ name, className }: { name: SceneName; className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      className={["scene", className].filter(Boolean).join(" ")}
      aria-hidden
    >
      {name === "berlin" ? (
        <BerlinScene />
      ) : name === "bengaluru" ? (
        <BengaluruScene />
      ) : name === "chandigarh" ? (
        <ChandigarhScene />
      ) : name === "london" ? (
        <LondonScene />
      ) : (
        <JalandharScene />
      )}
    </svg>
  );
}

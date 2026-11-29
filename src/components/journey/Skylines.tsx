import type { ReactNode } from "react";
import type { Skyline } from "@/data/journey";

/**
 * Hand-built, deliberately simple city silhouettes. They are filled with
 * `currentColor` (the sky's foreground colour) and lit windows fade in at night
 * via the `--night` CSS variable set by the story sky.
 */

const W = 1440;
const H = 260;

function Windows({ x, y, cols, rows, gap = 14 }: { x: number; y: number; cols: number; rows: number; gap?: number }) {
  const out: ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // deterministic pseudo-random so SSR and client agree
      if ((r * 7 + c * 13 + x) % 5 === 0) continue;
      out.push(<rect key={`${r}-${c}`} x={x + c * gap} y={y + r * 18} width={6} height={9} rx={1} />);
    }
  }
  return <g className="skyline-windows">{out}</g>;
}

function Ground() {
  return <rect x={0} y={H - 18} width={W} height={18} />;
}

function Gurgaon() {
  return (
    <>
      <rect x={40} y={120} width={90} height={140} />
      <rect x={150} y={70} width={70} height={190} />
      <polygon points="240,260 240,90 300,60 300,260" />
      <rect x={320} y={140} width={120} height={120} />
      <rect x={460} y={40} width={60} height={220} />
      <rect x={478} y={20} width={24} height={20} />
      <rect x={540} y={110} width={100} height={150} />
      <path d="M660 260V100q40-40 80 0v160z" />
      <rect x={760} y={60} width={80} height={200} />
      <rect x={860} y={130} width={130} height={130} />
      <polygon points="1010,260 1010,80 1080,50 1080,260" />
      <rect x={1100} y={100} width={70} height={160} />
      <rect x={1190} y={150} width={110} height={110} />
      <rect x={1320} y={90} width={80} height={170} />
      <Windows x={160} y={90} cols={4} rows={8} />
      <Windows x={470} y={60} cols={3} rows={10} />
      <Windows x={772} y={80} cols={4} rows={9} />
      <Windows x={1110} y={120} cols={4} rows={7} />
      <Ground />
    </>
  );
}

function Campus() {
  return (
    <>
      {[60, 260, 980, 1250].map((x) => (
        <g key={x}>
          <rect x={x + 22} y={170} width={8} height={90} />
          <circle cx={x + 26} cy={160} r={34} />
          <circle cx={x + 50} cy={180} r={24} />
          <circle cx={x} cy={182} r={22} />
        </g>
      ))}
      <rect x={380} y={140} width={260} height={120} />
      <polygon points="380,140 510,90 640,140" />
      <rect x={660} y={110} width={200} height={150} />
      <rect x={700} y={80} width={120} height={30} />
      <rect x={880} y={160} width={80} height={100} />
      <rect x={1080} y={150} width={140} height={110} />
      <Windows x={400} y={160} cols={14} rows={4} gap={17} />
      <Windows x={676} y={128} cols={11} rows={6} gap={16} />
      <Windows x={1092} y={168} cols={8} rows={4} gap={15} />
      <Ground />
    </>
  );
}

function Towers() {
  return (
    <>
      <rect x={20} y={150} width={120} height={110} />
      <rect x={160} y={50} width={90} height={210} />
      <rect x={198} y={10} width={14} height={40} />
      <rect x={270} y={100} width={110} height={160} />
      <path d="M400 260V70l60-30 60 30v190z" />
      <rect x={540} y={130} width={90} height={130} />
      {/* camera-lens building, a nod to the video-first years */}
      <rect x={650} y={90} width={170} height={170} rx={18} />
      <circle cx={735} cy={160} r={46} className="skyline-lens" />
      <rect x={840} y={60} width={80} height={200} />
      <rect x={940} y={120} width={140} height={140} />
      <rect x={1100} y={30} width={70} height={230} />
      <rect x={1190} y={110} width={110} height={150} />
      <rect x={1320} y={70} width={100} height={190} />
      <Windows x={172} y={70} cols={5} rows={10} />
      <Windows x={412} y={80} cols={7} rows={9} />
      <Windows x={852} y={80} cols={4} rows={9} />
      <Windows x={1110} y={50} cols={4} rows={11} />
      <Windows x={1332} y={90} cols={6} rows={8} />
      <Ground />
    </>
  );
}

function Berlin() {
  return (
    <>
      <rect x={30} y={150} width={180} height={110} />
      <rect x={230} y={120} width={120} height={140} />
      {/* TV tower */}
      <rect x={430} y={20} width={6} height={60} />
      <rect x={424} y={70} width={18} height={190} />
      <circle cx={433} cy={88} r={26} />
      <rect x={415} y={108} width={36} height={8} rx={4} />
      <rect x={480} y={140} width={130} height={120} />
      {/* gate with columns */}
      <rect x={660} y={120} width={260} height={22} />
      <polygon points="690,120 790,92 890,120" />
      {[670, 712, 754, 796, 838, 880].map((x) => (
        <rect key={x} x={x} y={142} width={24} height={118} />
      ))}
      <rect x={960} y={130} width={150} height={130} />
      <rect x={1130} y={90} width={90} height={170} />
      <rect x={1240} y={150} width={170} height={110} />
      <Windows x={44} y={168} cols={11} rows={4} gap={15} />
      <Windows x={492} y={158} cols={8} rows={5} gap={15} />
      <Windows x={1142} y={108} cols={5} rows={8} />
      <Ground />
    </>
  );
}

function London() {
  return (
    <>
      <rect x={20} y={160} width={160} height={100} />
      {/* clock tower */}
      <rect x={210} y={70} width={50} height={190} />
      <polygon points="210,70 235,20 260,70" />
      <circle cx={235} cy={95} r={14} className="skyline-lens" />
      <rect x={260} y={150} width={200} height={110} />
      {/* wheel */}
      <circle cx={600} cy={130} r={100} fill="none" stroke="currentColor" strokeWidth={8} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={600}
            y1={130}
            x2={Math.round(600 + Math.cos(a) * 100)}
            y2={Math.round(130 + Math.sin(a) * 100)}
            stroke="currentColor"
            strokeWidth={3}
          />
        );
      })}
      <polygon points="560,260 600,130 640,260" />
      <rect x={740} y={140} width={120} height={120} />
      {/* shard */}
      <polygon points="900,260 960,10 1010,260" />
      <rect x={1030} y={120} width={110} height={140} />
      <path d="M1160 260V130q50-60 100 0v130z" />
      <rect x={1280} y={150} width={150} height={110} />
      <Windows x={276} y={166} cols={12} rows={4} gap={15} />
      <Windows x={752} y={158} cols={7} rows={5} gap={15} />
      <Windows x={1042} y={138} cols={6} rows={6} gap={16} />
      <Ground />
    </>
  );
}

function Bengaluru() {
  return (
    <>
      {[40, 1340].map((x) => (
        <g key={x}>
          <rect x={x + 18} y={130} width={6} height={130} />
          <path d={`M${x + 21} 130 q-40 -10 -50 20 q30 -20 50 -20 q20 0 50 20 q-10 -30 -50 -20z`} />
          <path d={`M${x + 21} 128 q-20 -30 -40 -30 q30 10 40 30 q10 -20 40 -30 q-20 0 -40 30z`} />
        </g>
      ))}
      <rect x={120} y={110} width={90} height={150} />
      <rect x={230} y={60} width={70} height={200} />
      {/* domed assembly building */}
      <rect x={420} y={150} width={600} height={110} />
      <rect x={560} y={120} width={320} height={30} />
      <rect x={680} y={90} width={80} height={30} />
      <path d="M680 92 q40 -70 80 0z" />
      <rect x={716} y={14} width={8} height={12} />
      {[440, 480, 520, 920, 960].map((x) => (
        <path key={x} d={`M${x} 152 q15 -28 30 0z`} />
      ))}
      {Array.from({ length: 14 }).map((_, i) => (
        <rect key={i} x={590 + i * 20} y={150} width={8} height={110} className="skyline-gap" />
      ))}
      <rect x={1060} y={70} width={80} height={190} />
      <rect x={1160} y={120} width={120} height={140} />
      <Windows x={130} y={128} cols={5} rows={7} />
      <Windows x={240} y={80} cols={4} rows={10} />
      <Windows x={1072} y={90} cols={4} rows={9} />
      <Ground />
    </>
  );
}

function Stage() {
  return (
    <>
      {/* audience heads */}
      {Array.from({ length: 40 }).map((_, i) => (
        <g key={i}>
          <circle cx={20 + i * 36} cy={208 - ((i * 37) % 3) * 6} r={14} />
          <rect x={4 + i * 36} y={214 - ((i * 37) % 3) * 6} width={32} height={60} rx={14} />
        </g>
      ))}
      {/* stage + screen */}
      <rect x={470} y={40} width={500} height={130} rx={10} className="skyline-screen" />
      <rect x={440} y={170} width={560} height={20} />
      <Ground />
    </>
  );
}

function University() {
  return (
    <>
      {[30, 1330].map((x) => (
        <g key={x}>
          <rect x={x + 22} y={170} width={8} height={90} />
          <circle cx={x + 26} cy={158} r={32} />
          <circle cx={x + 48} cy={178} r={22} />
          <circle cx={x + 4} cy={180} r={20} />
        </g>
      ))}
      {/* left wing */}
      <rect x={160} y={150} width={340} height={110} />
      <rect x={160} y={138} width={340} height={12} />
      {/* central block with clock tower */}
      <rect x={520} y={110} width={400} height={150} />
      <polygon points="520,110 720,70 920,110" />
      <rect x={685} y={10} width={70} height={100} />
      <polygon points="685,10 720,-20 755,10" />
      <circle cx={720} cy={50} r={18} className="skyline-lens" />
      {[560, 610, 660, 760, 810, 860].map((x) => (
        <rect key={x} x={x} y={160} width={22} height={100} className="skyline-gap" />
      ))}
      {/* right wing with dome */}
      <rect x={940} y={150} width={340} height={110} />
      <path d="M1060 150 q50 -70 100 0z" />
      <rect x={1105} y={70} width={10} height={14} />
      <Windows x={176} y={166} cols={20} rows={4} gap={16} />
      <Windows x={956} y={166} cols={20} rows={4} gap={16} />
      <Ground />
    </>
  );
}

const map: Record<Skyline, () => ReactNode> = {
  gurgaon: Gurgaon,
  campus: Campus,
  towers: Towers,
  berlin: Berlin,
  london: London,
  bengaluru: Bengaluru,
  stage: Stage,
  university: University,
  // Chandigarh / Jalandhar use the detailed CityScene; these are simple fallbacks.
  chandigarh: University,
  jalandhar: Stage,
};

export function CitySkyline({ name, className }: { name: Skyline; className?: string }) {
  const Comp = map[name];
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      className={className}
      fill="currentColor"
      aria-hidden
    >
      <Comp />
    </svg>
  );
}

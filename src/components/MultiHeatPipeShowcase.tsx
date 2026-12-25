'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Snowflake, Cpu, Layers, Gauge } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

type PipeKey = 'wicked' | 'clphp' | 'thermosyphon' | 'lhp' | 'vapor-chamber';

interface PipeSpec {
  id: PipeKey;
  code: string;
  nameEn: string;
  nameTh: string;
  mechanismEn: string;
  mechanismTh: string;
  regimeEn: string;
  regimeTh: string;
  descEn: string;
  descTh: string;
  appsEn: string;
  appsTh: string;
}

const HEAT_PIPES: PipeSpec[] = [
  {
    id: 'wicked',
    code: 'HP-01 · CAPILLARY',
    nameEn: 'Wicked Heat Pipe',
    nameTh: 'ท่อความร้อนแบบไส้ดูดซับ',
    mechanismEn: 'Sintered / Mesh Capillary Wick',
    mechanismTh: 'แรงคาปิลลารีผ่านไส้พรุน',
    regimeEn: 'Any orientation · High k_eff',
    regimeTh: 'ทำงานได้ทุกมุมวาง',
    descEn:
      'Working fluid evaporates at Q_in, travels as high-velocity vapor through the core to the condenser, and returns via capillary pumping through the porous wick lining.',
    descTh:
      'สารทำงานระเหยที่ส่วนรับความร้อน (Q_in) ไหลเป็นไอผ่านแกนกลางไปยังส่วนควบแน่น แล้วไหลกลับด้วยแรงคาปิลลารีผ่านชั้นไส้พรุน (Sintered/Mesh Wick)',
    appsEn: 'CPU/GPU thermal modules, spacecraft radiators, industrial heat recovery',
    appsTh: 'ระบายความร้อนอิเล็กทรอนิกส์ ยานอวกาศ และการนำความร้อนทิ้งกลับมาใช้',
  },
  {
    id: 'clphp',
    code: 'HP-02 · OSCILLATING',
    nameEn: 'Pulsating Heat Pipe (CLPHP)',
    nameTh: 'ท่อความร้อนแบบสั่นวงรอบปิด',
    mechanismEn: 'Thermally Driven Slug–Plug Oscillation',
    mechanismTh: 'การสั่นของก้อนของเหลว–ฟองไอ',
    regimeEn: 'Wickless · High heat flux',
    regimeTh: 'ไร้ไส้ดูดซับ · รับฟลักซ์ความร้อนสูง',
    descEn:
      'Meandering capillary serpentine tube partially filled with alternating liquid slugs and vapor plugs that self-oscillate rapidly between evaporator and condenser bends.',
    descTh:
      'ท่อคาปิลลารีขดไปมาแบบวงรอบปิดที่บรรจุสารทำงานแบบสลับก้อนของเหลวและฟองไอ เกิดการสั่นไหวและถ่ายเทความร้อนความเร็วสูงโดยไม่ต้องใช้ไส้พรุน',
    appsEn: 'EV battery thermal management, solar collectors, high-flux power electronics',
    appsTh: 'คุมอุณหภูมิแบตเตอรี่ EV แผงรับแสงอาทิตย์ และอุปกรณ์อิเล็กทรอนิกส์กำลัง',
  },
  {
    id: 'thermosyphon',
    code: 'HP-03 · GRAVITY',
    nameEn: 'Two-Phase Thermosyphon',
    nameTh: 'เทอร์โมไซฟอนสองสถานะ',
    mechanismEn: 'Pool Boiling + Gravity Condensate Film',
    mechanismTh: 'การเดือดในบ่อของเหลว + แรงโน้มถ่วง',
    regimeEn: 'Bottom-heated · High capacity',
    regimeTh: 'ให้ความร้อนด้านล่าง · ส่งความร้อนสูง',
    descEn:
      'Wickless vertical or inclined two-phase closed tube where nucleate boiling vapor rises from the lower liquid pool and condensed liquid film drains back by gravity.',
    descTh:
      'ท่อปิดแนวตั้ง/เอียงที่ไม่ใช้ไส้ดูดซับ สารทำงานเดือดกลายเป็นฟองไอลอยขึ้นสู่ส่วนควบแน่นด้านบน และกลั่นตัวไหลกลับตามผนังด้วยแรงโน้มถ่วง',
    appsEn: 'Waste heat recovery exchangers, HVAC dehumidification, permafrost & solar',
    appsTh: 'เครื่องแลกเปลี่ยนความร้อนทิ้ง ระบบปรับอากาศ HVAC และพลังงานแสงอาทิตย์',
  },
  {
    id: 'lhp',
    code: 'HP-04 · REMOTE LOOP',
    nameEn: 'Loop Heat Pipe (LHP)',
    nameTh: 'ท่อความร้อนแบบวงรอบแยกท่อ',
    mechanismEn: 'Separated Vapor & Liquid Lines + CC',
    mechanismTh: 'แยกท่อไอ–ของเหลว + ห้องชดเชย',
    regimeEn: 'Long distance · Anti-gravity',
    regimeTh: 'ส่งความร้อนระยะไกล · ต้านแรงโน้มถ่วง',
    descEn:
      'Fine-pore wick localized strictly inside the evaporator and compensation chamber drives unidirectional circulation through smooth, flexible vapor and liquid return lines.',
    descTh:
      'ใช้ไส้พรุนความละเอียดสูงเฉพาะในส่วนระเหยและห้องชดเชย (Compensation Chamber) ขับดันการไหลทางเดียวผ่านท่อไอและท่อของเหลวที่แยกจากกันได้อย่างอิสระ',
    appsEn: 'Satellites, avionics bays, data-center remote heat rejection',
    appsTh: 'ดาวเทียม ระบบอากาศยาน และศูนย์ข้อมูลที่ต้องส่งความร้อนระยะไกล',
  },
  {
    id: 'vapor-chamber',
    code: 'HP-05 · 2D PLANAR',
    nameEn: 'Vapor Chamber (Flat HP)',
    nameTh: 'เวเปอร์แชมเบอร์ (แบบแผ่นเรียบ)',
    mechanismEn: 'Radial 2D Vapor Spreading + Pillar Wick',
    mechanismTh: 'แผ่กระจายไอ 2 มิติ + เสาส่งของเหลว',
    regimeEn: 'Ultra-thin · Hotspot elimination',
    regimeTh: 'บางพิเศษ · ลดจุดร้อนเฉพาะจุด',
    descEn:
      'Planar two-phase heat spreader converting concentrated point heat sources into an isothermal 2D condensing surface with micro-pillar sintered return structures.',
    descTh:
      'แผ่นกระจายความร้อนสองสถานะที่เปลี่ยนจุดความร้อนเข้มข้นให้แผ่กระจายสม่ำเสมอทั่วทั้งแผ่นใน 2 มิติ พร้อมโครงสร้างเสาพรุนช่วยส่งของเหลวกลับ',
    appsEn: 'AI accelerators, laser diodes, ultrathin mobile & aerospace panels',
    appsTh: 'ชิปประมวลผล AI เลเซอร์ไดโอด และแผงอิเล็กทรอนิกส์ความหนาแน่นสูง',
  },
];

function PipeDiagram({ id, large = false }: { id: PipeKey; large?: boolean }) {
  const strokeMain = large ? 2.2 : 1.9;

  if (id === 'wicked') {
    return (
      <svg viewBox="0 0 280 112" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={`grad-w-${large}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="48%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <linearGradient id={`fill-w-${large}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0.16" />
            <stop offset="50%" stopColor="#6366f1" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.16" />
          </linearGradient>
        </defs>
        {/* Q_in arrows */}
        <g stroke="#ea580c" strokeWidth="1.6" strokeLinecap="round" fill="none">
          <path d="M40 12 v11 m-3 -3 l3 3 l3 -3" />
          <path d="M58 12 v11 m-3 -3 l3 3 l3 -3" />
          <path d="M76 12 v11 m-3 -3 l3 3 l3 -3" />
          <path d="M40 100 v-11 m-3 3 l3 -3 l3 3" />
          <path d="M58 100 v-11 m-3 3 l3 -3 l3 3" />
          <path d="M76 100 v-11 m-3 3 l3 -3 l3 3" />
        </g>
        {/* Q_out arrows */}
        <g stroke="#0284c7" strokeWidth="1.6" strokeLinecap="round" fill="none">
          <path d="M204 23 v-11 m-3 3 l3 -3 l3 3" />
          <path d="M222 23 v-11 m-3 3 l3 -3 l3 3" />
          <path d="M240 23 v-11 m-3 3 l3 -3 l3 3" />
          <path d="M204 89 v11 m-3 -3 l3 3 l3 -3" />
          <path d="M222 89 v11 m-3 -3 l3 3 l3 -3" />
          <path d="M240 89 v11 m-3 -3 l3 3 l3 -3" />
        </g>
        {/* Outer shell */}
        <rect
          x="22"
          y="28"
          width="236"
          height="56"
          rx="20"
          fill={`url(#fill-w-${large})`}
          stroke={`url(#grad-w-${large})`}
          strokeWidth={strokeMain}
        />
        {/* Porous wick layer (top & bottom) */}
        <rect x="30" y="34" width="220" height="8" rx="4" fill="#cbd5e1" fillOpacity="0.45" stroke="#94a3b8" strokeWidth="0.9" strokeDasharray="3 3" />
        <rect x="30" y="70" width="220" height="8" rx="4" fill="#cbd5e1" fillOpacity="0.45" stroke="#94a3b8" strokeWidth="0.9" strokeDasharray="3 3" />
        {/* Vapor core flow -> */}
        <path d="M44 56 H236" stroke={`url(#grad-w-${large})`} strokeWidth="2.4" strokeDasharray="8 6" className="hp-flow-fwd" />
        {/* Liquid return <- */}
        <path d="M236 38 H44" stroke="#0284c7" strokeWidth="1.4" strokeDasharray="4 6" className="hp-flow-rev" />
        <path d="M236 74 H44" stroke="#0284c7" strokeWidth="1.4" strokeDasharray="4 6" className="hp-flow-rev" />
        {/* Moving vapor particles */}
        <circle r="3" fill="#f97316">
          <animateMotion dur="2.6s" repeatCount="indefinite" path="M44,56 L236,56" />
        </circle>
        <circle r="2.6" fill="#4f46e5">
          <animateMotion dur="2.6s" begin="1.3s" repeatCount="indefinite" path="M44,56 L236,56" />
        </circle>
        <text x="58" y="59" fontSize="8" fontFamily="monospace" fill="#9a3412" fontWeight="700" textAnchor="middle">EVAP</text>
        <text x="222" y="59" fontSize="8" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="middle">COND</text>
      </svg>
    );
  }

  if (id === 'clphp') {
    return (
      <svg viewBox="0 0 280 112" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={`grad-p-${large}`} x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>
        {/* Condenser cold plate (top) & Evaporator hot plate (bottom) */}
        <rect x="24" y="10" width="232" height="16" rx="6" fill="#0284c7" fillOpacity="0.14" stroke="#0284c7" strokeWidth="1.1" />
        <text x="140" y="21" fontSize="7.5" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="middle">CONDENSER · Q_OUT</text>
        <rect x="24" y="86" width="232" height="16" rx="6" fill="#f97316" fillOpacity="0.16" stroke="#ea580c" strokeWidth="1.1" />
        <text x="140" y="97" fontSize="7.5" fontFamily="monospace" fill="#9a3412" fontWeight="700" textAnchor="middle">EVAPORATOR · Q_IN</text>

        {/* Serpentine closed-loop capillary tube */}
        <path
          id={`clphp-path-${large}`}
          d="M42 86 V26 C42 18 68 18 68 26 V86 C68 94 94 94 94 86 V26 C94 18 120 18 120 26 V86 C120 94 146 94 146 86 V26 C146 18 172 18 172 26 V86 C172 94 198 94 198 86 V26 C198 18 224 18 224 26 V86 C224 94 244 94 244 82 V30 C244 18 242 18 238 18"
          fill="none"
          stroke={`url(#grad-p-${large})`}
          strokeWidth={large ? 5.2 : 4.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.28"
        />
        {/* Oscillating liquid slugs & vapor plugs */}
        <path
          d="M42 86 V26 C42 18 68 18 68 26 V86 C68 94 94 94 94 86 V26 C94 18 120 18 120 26 V86 C120 94 146 94 146 86 V26 C146 18 172 18 172 26 V86 C172 94 198 94 198 86 V26 C198 18 224 18 224 26 V86 C224 94 244 94 244 82 V30"
          fill="none"
          stroke={`url(#grad-p-${large})`}
          strokeWidth={large ? 3.2 : 2.8}
          strokeDasharray="11 9"
          strokeLinecap="round"
          className="hp-oscillate"
        />
        {/* Animated oscillating bubbles */}
        <circle r="3" fill="#ea580c">
          <animateMotion dur="3.4s" repeatCount="indefinite" path="M42,82 L42,28 L68,28 L68,82 L94,82 L94,28 L120,28 L120,82" />
        </circle>
        <circle r="3" fill="#0284c7">
          <animateMotion dur="3.4s" begin="1.1s" repeatCount="indefinite" path="M146,28 L146,82 L172,82 L172,28 L198,28 L198,82 L224,82 L224,28" />
        </circle>
      </svg>
    );
  }

  if (id === 'thermosyphon') {
    return (
      <svg viewBox="0 0 280 112" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={`grad-t-${large}`} x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>
        {/* Gravity vector */}
        <g stroke="#64748b" strokeWidth="1.4" fill="none">
          <path d="M236 28 V84 m-4 -5 l4 5 l4 -5" />
        </g>
        <text x="236" y="21" fontSize="8.5" fontFamily="monospace" fill="#475569" fontWeight="700" textAnchor="middle">g ↓</text>

        {/* Condenser & Evaporator labels */}
        <text x="64" y="34" fontSize="8" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="end">CONDENSER</text>
        <text x="64" y="45" fontSize="7" fontFamily="monospace" fill="#64748b" textAnchor="end">Film Return ↓</text>
        <text x="64" y="83" fontSize="8" fontFamily="monospace" fill="#c2410c" fontWeight="700" textAnchor="end">EVAPORATOR</text>
        <text x="64" y="94" fontSize="7" fontFamily="monospace" fill="#64748b" textAnchor="end">Liquid Pool</text>

        {/* Vertical Tube */}
        <rect x="112" y="10" width="56" height="92" rx="22" fill="#f8fafc" stroke={`url(#grad-t-${large})`} strokeWidth={strokeMain} />
        {/* Liquid boiling pool at bottom */}
        <path d="M114 74 Q140 70 166 74 V82 A20 20 0 0 1 146 100 H134 A20 20 0 0 1 114 82 Z" fill="#f97316" fillOpacity="0.24" />
        {/* Rising vapor core */}
        <path d="M140 82 V22" stroke={`url(#grad-t-${large})`} strokeWidth="2.2" strokeDasharray="6 5" className="hp-flow-fwd" />
        {/* Falling condensate films on walls */}
        <path d="M119 24 V74" stroke="#0284c7" strokeWidth="1.6" strokeDasharray="4 5" className="hp-flow-fwd" />
        <path d="M161 24 V74" stroke="#0284c7" strokeWidth="1.6" strokeDasharray="4 5" className="hp-flow-fwd" />

        {/* Rising nucleate boiling bubbles */}
        <circle r="3" fill="#ea580c">
          <animateMotion dur="2s" repeatCount="indefinite" path="M135,88 L138,24" />
        </circle>
        <circle r="2.4" fill="#f97316">
          <animateMotion dur="2.3s" begin="0.8s" repeatCount="indefinite" path="M145,90 L142,24" />
        </circle>
        <circle r="2.2" fill="#0284c7">
          <animateMotion dur="2.2s" begin="0.4s" repeatCount="indefinite" path="M119,24 L119,74" />
        </circle>
      </svg>
    );
  }

  if (id === 'lhp') {
    return (
      <svg viewBox="0 0 280 112" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={`grad-l-${large}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>
        {/* Compensation Chamber + Evaporator (Left) */}
        <rect x="20" y="34" width="32" height="44" rx="8" fill="#6366f1" fillOpacity="0.14" stroke="#4f46e5" strokeWidth="1.6" />
        <text x="36" y="59" fontSize="7.5" fontFamily="monospace" fill="#4338ca" fontWeight="700" textAnchor="middle">CC</text>
        <rect x="52" y="34" width="46" height="44" rx="8" fill="#f97316" fillOpacity="0.18" stroke="#ea580c" strokeWidth="1.8" />
        <text x="75" y="55" fontSize="7.5" fontFamily="monospace" fill="#9a3412" fontWeight="700" textAnchor="middle">EVAP</text>
        <text x="75" y="66" fontSize="6.5" fontFamily="monospace" fill="#c2410c" textAnchor="middle">Wick</text>

        {/* Remote Condenser (Right) */}
        <rect x="196" y="24" width="64" height="64" rx="10" fill="#0284c7" fillOpacity="0.14" stroke="#0284c7" strokeWidth="1.8" />
        <path d="M206 36 H250 L206 50 H250 L206 64 H250 L206 76 H250" fill="none" stroke="#0284c7" strokeWidth="1.4" strokeOpacity="0.7" />
        <text x="228" y="18" fontSize="7.5" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="middle">CONDENSER</text>

        {/* Top Vapor Line -> */}
        <path d="M98 44 H142 C158 44 162 34 176 34 H196" fill="none" stroke="#ea580c" strokeWidth="2.4" strokeDasharray="7 5" className="hp-flow-fwd" />
        <text x="148" y="28" fontSize="7" fontFamily="monospace" fill="#c2410c" fontWeight="700" textAnchor="middle">VAPOR LINE →</text>

        {/* Bottom Liquid Return Line <- */}
        <path d="M196 78 H162 C146 78 140 88 124 88 H36 V78" fill="none" stroke="#0284c7" strokeWidth="2.2" strokeDasharray="6 5" className="hp-flow-fwd" />
        <text x="136" y="102" fontSize="7" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="middle">← LIQUID RETURN</text>

        {/* Moving fluid markers */}
        <circle r="3" fill="#ea580c">
          <animateMotion dur="2.2s" repeatCount="indefinite" path="M98,44 L142,44 L176,34 L196,34" />
        </circle>
        <circle r="2.8" fill="#0284c7">
          <animateMotion dur="2.6s" repeatCount="indefinite" path="M196,78 L162,78 L124,88 L36,88 L36,78" />
        </circle>
      </svg>
    );
  }

  // vapor-chamber
  return (
    <svg viewBox="0 0 280 112" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id={`grad-vc-${large}`} cx="50%" cy="85%" r="68%">
          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.28" />
          <stop offset="45%" stopColor="#6366f1" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.18" />
        </radialGradient>
      </defs>
      {/* Top 2D Condenser Plate Cooling Arrows */}
      <g stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" fill="none">
        <path d="M54 22 V11 m-3 3 l3 -3 l3 3" />
        <path d="M96 22 V11 m-3 3 l3 -3 l3 3" />
        <path d="M140 22 V11 m-3 3 l3 -3 l3 3" />
        <path d="M184 22 V11 m-3 3 l3 -3 l3 3" />
        <path d="M226 22 V11 m-3 3 l3 -3 l3 3" />
      </g>

      {/* Ultra-thin Planar Chamber */}
      <rect x="22" y="28" width="236" height="48" rx="10" fill={`url(#grad-vc-${large})`} stroke="#0284c7" strokeWidth={strokeMain} />

      {/* Support / Sintered Pillars */}
      {[60, 100, 180, 220].map((px) => (
        <rect key={px} x={px - 3} y="34" width="6" height="36" rx="2" fill="#94a3b8" fillOpacity="0.38" stroke="#64748b" strokeWidth="0.7" />
      ))}

      {/* Central Hotspot Heat Source */}
      <rect x="114" y="76" width="52" height="16" rx="4" fill="#ea580c" fillOpacity="0.2" stroke="#ea580c" strokeWidth="1.6" />
      <text x="140" y="87" fontSize="7.5" fontFamily="monospace" fill="#9a3412" fontWeight="700" textAnchor="middle">HOTSPOT Q_IN</text>

      {/* 2D Lateral Spreading Arcs */}
      <path d="M140 70 C130 50 96 42 42 40" fill="none" stroke="#ea580c" strokeWidth="2" strokeDasharray="6 5" className="hp-flow-fwd" />
      <path d="M140 70 C150 50 184 42 238 40" fill="none" stroke="#ea580c" strokeWidth="2" strokeDasharray="6 5" className="hp-flow-fwd" />
      <path d="M44 68 H126" fill="none" stroke="#0284c7" strokeWidth="1.4" strokeDasharray="4 5" className="hp-flow-fwd" />
      <path d="M236 68 H154" fill="none" stroke="#0284c7" strokeWidth="1.4" strokeDasharray="4 5" className="hp-flow-fwd" />

      <circle r="2.8" fill="#ea580c">
        <animateMotion dur="2s" repeatCount="indefinite" path="M140,70 Q112,46 44,40" />
      </circle>
      <circle r="2.8" fill="#ea580c">
        <animateMotion dur="2s" repeatCount="indefinite" path="M140,70 Q168,46 236,40" />
      </circle>
      <text x="140" y="106" fontSize="7.5" fontFamily="monospace" fill="#475569" fontWeight="600" textAnchor="middle">ISOTHERMAL 2D HEAT SPREADER</text>
    </svg>
  );
}

export function MultiHeatPipeShowcase() {
  const { lang } = useLanguage();
  const isTh = lang === 'th';
  const [selected, setSelected] = useState<PipeKey>('clphp');

  const activePipe = HEAT_PIPES.find((p) => p.id === selected) || HEAT_PIPES[0];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/88 p-4 shadow-lg shadow-slate-900/5 backdrop-blur-xl sm:p-6">
      {/* Blueprint Top Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
            <Layers className="h-4 w-4" />
          </span>
          <div>
            <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-sky-700">
              {isTh ? 'สถาปัตยกรรมท่อความร้อน 5 รูปแบบ' : 'TWO-PHASE HEAT PIPE ARCHITECTURES · 5 MODELS'}
            </div>
            <div className="text-xs text-slate-500">
              {isTh
                ? 'แตะเลือกรูปแบบท่อความร้อนเพื่อดูกลไกการทำงานทางวิศวกรรม'
                : 'Select any architecture to inspect its two-phase thermal mechanism'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 font-mono-tech text-[11px] font-medium text-slate-500">
          <span className="inline-flex items-center gap-1 text-orange-600">
            <Flame className="h-3.5 w-3.5" /> Q_in
          </span>
          <span className="h-1.5 w-12 rounded-full thermal-bar" />
          <span className="inline-flex items-center gap-1 text-sky-600">
            Q_out <Snowflake className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      {/* Multi-Architecture Schematic Mosaic (All 5 visible simultaneously!) */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {HEAT_PIPES.map((pipe, index) => {
          const isActive = pipe.id === selected;
          return (
            <button
              key={pipe.id}
              type="button"
              onClick={() => setSelected(pipe.id)}
              aria-pressed={isActive}
              className={`group relative flex flex-col rounded-2xl border p-2.5 text-left transition-all cursor-pointer ${
                isActive
                  ? 'border-sky-500 bg-gradient-to-b from-sky-50/90 via-white to-orange-50/40 shadow-md shadow-sky-900/10 ring-1 ring-sky-400/40'
                  : 'border-slate-200/80 bg-slate-50/60 hover:border-sky-300 hover:bg-white'
              } ${index === 4 ? 'col-span-2 sm:col-span-1' : ''}`}
            >
              <div className="flex items-center justify-between gap-1">
                <span
                  className={`font-mono-tech text-[10px] font-semibold uppercase tracking-wider ${
                    isActive ? 'text-sky-700' : 'text-slate-400 group-hover:text-slate-600'
                  }`}
                >
                  {pipe.code.split(' · ')[0]}
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${
                    isActive ? 'thermal-bar' : 'bg-slate-300 group-hover:bg-sky-400'
                  }`}
                />
              </div>

              <div className="my-1.5 h-[72px] w-full sm:h-[78px]">
                <PipeDiagram id={pipe.id} />
              </div>

              <div className="mt-auto">
                <div className="line-clamp-1 font-display text-xs font-bold text-slate-900">
                  {isTh ? pipe.nameTh : pipe.nameEn}
                </div>
                <div className="mt-0.5 line-clamp-1 text-[10px] font-medium text-slate-500">
                  {isTh ? pipe.mechanismTh : pipe.mechanismEn}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Architecture Technical Inspector */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activePipe.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="mt-4 grid items-center gap-4 rounded-2xl border border-slate-200/80 bg-gradient-to-r from-slate-50/90 via-white to-sky-50/40 p-4 sm:grid-cols-12"
        >
          <div className="sm:col-span-5">
            <div className="h-[118px] w-full rounded-xl border border-slate-200/70 bg-white/90 p-2">
              <PipeDiagram id={activePipe.id} large />
            </div>
          </div>

          <div className="sm:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-slate-900 px-2 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-white">
                {activePipe.code}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-sky-800">
                <Gauge className="h-3 w-3" />
                {isTh ? activePipe.regimeTh : activePipe.regimeEn}
              </span>
            </div>

            <h2 className="mt-2 font-display text-lg font-bold text-slate-900">
              {isTh ? `${activePipe.nameTh} (${activePipe.nameEn})` : activePipe.nameEn}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
              {isTh ? activePipe.descTh : activePipe.descEn}
            </p>
            <div className="mt-2.5 flex items-start gap-1.5 text-xs text-slate-700">
              <Cpu className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-600" />
              <span>
                <strong>{isTh ? 'การประยุกต์ใช้:' : 'Applications:'}</strong>{' '}
                {isTh ? activePipe.appsTh : activePipe.appsEn}
              </span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

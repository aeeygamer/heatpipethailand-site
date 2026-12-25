'use client';

import React, { useId, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Snowflake, Cpu, Layers, Gauge } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export type TechKey = 'hp' | 'ts' | 'lhp' | 'lts' | 'php' | 'vc';

export interface HeatPipeTechSpec {
  id: TechKey;
  abbr: string;
  code: string;
  nameEn: string;
  nameTh: string;
  drivingForceEn: string;
  drivingForceTh: string;
  wickEn: string;
  wickTh: string;
  gravityEn: string;
  gravityTh: string;
  descEn: string;
  descTh: string;
  appsEn: string;
  appsTh: string;
}

export const HEAT_PIPE_TECHNOLOGIES: HeatPipeTechSpec[] = [
  {
    id: 'hp',
    abbr: 'HP',
    code: '01 · HP',
    nameEn: 'Heat Pipes',
    nameTh: 'ท่อความร้อนแบบไส้ดูดซับ',
    drivingForceEn: 'Capillary Pumping (Wick)',
    drivingForceTh: 'แรงคาปิลลารีผ่านไส้พรุน',
    wickEn: 'Sintered powder, wire mesh, or micro-grooves',
    wickTh: 'ผงโลหะซินเตอร์ ตะแกรงลวด หรือร่องจุลภาค',
    gravityEn: 'Works in any orientation (including anti-gravity)',
    gravityTh: 'ทำงานได้ทุกมุมวาง รวมถึงต้านแรงโน้มถ่วง',
    descEn:
      'Sealed evacuated tube lined internally with a porous capillary wick. Heat at the evaporator vaporizes the working fluid; vapor flows through the open core to the condenser, releases latent heat, and returns to the evaporator strictly through the wick via capillary action.',
    descTh:
      'ท่อปิดสุญญากาศที่บุผิวด้านในด้วยชั้นไส้พรุน เมื่อได้รับความร้อนที่ส่วนระเหย สารทำงานจะกลายเป็นไอไหลผ่านแกนกลางไปยังส่วนควบแน่นเพื่อคายความร้อนแฝง แล้วควบแน่นเป็นของเหลวไหลกลับตามชั้นไส้พรุนด้วยแรงคาปิลลารี',
    appsEn: 'Electronics & server cooling, aerospace thermal control, industrial heat exchangers',
    appsTh: 'ระบายความร้อนอิเล็กทรอนิกส์และเซิร์ฟเวอร์ ยานอวกาศ และเครื่องแลกเปลี่ยนความร้อนอุตสาหกรรม',
  },
  {
    id: 'ts',
    abbr: 'TS',
    code: '02 · TS',
    nameEn: 'Thermosyphons',
    nameTh: 'เทอร์โมไซฟอนสองสถานะ',
    drivingForceEn: 'Gravity & Buoyancy',
    drivingForceTh: 'แรงโน้มถ่วงและแรงลอยตัว',
    wickEn: 'Wickless (smooth or internally grooved wall)',
    wickTh: 'ไม่มีไส้ดูดซับ (ผนังเรียบหรือร่องช่วยกลั่นตัว)',
    gravityEn: 'Evaporator must sit below Condenser',
    gravityTh: 'ส่วนระเหยต้องอยู่ต่ำกว่าส่วนควบแน่น',
    descEn:
      'Wickless gravity-assisted two-phase closed tube. Working fluid boils in the lower liquid pool; buoyant vapor rises up the central core to the upper condenser, condenses on the cooled wall, and drains back down the inner walls as a liquid film under gravity.',
    descTh:
      'ท่อปิดสองสถานะที่ไม่ใช้ไส้ดูดซับ อาศัยแรงโน้มถ่วงเป็นหลัก สารทำงานเดือดจากบ่อของเหลวด้านล่างกลายเป็นไอลอยขึ้นสู่ส่วนควบแน่นด้านบน กลั่นตัวเป็นฟิล์มของเหลวแล้วไหลกลับลงตามผนังท่อด้านใน',
    appsEn: 'Waste heat recovery boilers, HVAC heat-pipe dehumidifiers, solar collectors, permafrost stabilization',
    appsTh: 'การนำความร้อนทิ้งกลับมาใช้ ระบบลดความชื้น HVAC แผงรับแสงอาทิตย์ และงานวิศวกรรมพลังงาน',
  },
  {
    id: 'lhp',
    abbr: 'LHP',
    code: '03 · LHP',
    nameEn: 'Loop Heat Pipes',
    nameTh: 'ท่อความร้อนแบบวงรอบแยกท่อ',
    drivingForceEn: 'High-Pressure Micro-Porous Wick',
    drivingForceTh: 'แรงคาปิลลารีความดันสูง (แยกท่อไอ–ของเหลว)',
    wickEn: 'Fine-pore wick localized inside Evaporator + CC',
    wickTh: 'ไส้พรุนละเอียดเฉพาะในส่วนระเหยและห้องชดเชย (CC)',
    gravityEn: 'Long-distance & anti-gravity capable',
    gravityTh: 'ส่งความร้อนระยะไกลและต้านแรงโน้มถ่วงได้ดีเยี่ยม',
    descEn:
      'Two-phase thermal loop with separate smooth vapor and liquid transport lines. A fine-pore primary wick inside the evaporator generates high capillary pressure while the integrated compensation chamber (CC) regulates fluid inventory, enabling unidirectional heat transport over meters.',
    descTh:
      'ระบบท่อวงรอบที่แยกท่อไอและท่อของเหลวออกจากกันอย่างสมบูรณ์ ใช้ไส้พรุนความละเอียดสูงเฉพาะในส่วนระเหยคู่กับห้องชดเชย (Compensation Chamber) ช่วยลดแรงต้านการไหลและส่งความร้อนได้ไกลหลายเมตร',
    appsEn: 'Satellites, spacecraft thermal buses, avionics, remote data-center heat rejection',
    appsTh: 'ดาวเทียม ระบบควบคุมอุณหภูมิยานอวกาศ อากาศยาน และศูนย์ข้อมูลที่ต้องส่งความร้อนระยะไกล',
  },
  {
    id: 'lts',
    abbr: 'LTS',
    code: '04 · LTS',
    nameEn: 'Loop Thermosyphons',
    nameTh: 'ลูปเทอร์โมไซฟอน',
    drivingForceEn: 'Gravity Natural Circulation (No Wick)',
    drivingForceTh: 'การหมุนเวียนธรรมชาติด้วยแรงโน้มถ่วง',
    wickEn: 'Wickless (separate riser & downcomer)',
    wickTh: 'ไม่มีไส้ดูดซับ (แยกท่อไอขาขึ้นและท่อของเหลวขาลง)',
    gravityEn: 'Condenser elevated above Evaporator',
    gravityTh: 'ส่วนควบแน่นต้องติดตั้งสูงกว่าส่วนระเหย',
    descEn:
      'Gravity-driven two-phase closed loop separating the upward vapor riser from the downward liquid downcomer. Eliminating counter-current vapor–liquid shear (entrainment limit) enables very high heat transfer capacity over flexible layouts.',
    descTh:
      'เทอร์โมไซฟอนแบบวงรอบที่แยกท่อไอขาขึ้น (Riser) และท่อของเหลวขาลง (Downcomer) ออกจากกัน ช่วยลดแรงเสียดทานสวนทางระหว่างไอกับของเหลว ทำให้ถ่ายเทความร้อนได้ปริมาณสูงมากโดยไม่ต้องใช้ไส้พรุน',
    appsEn: 'High-power electronics cabinets, solar thermal loops, industrial waste-heat recovery, geothermal',
    appsTh: 'ตู้ควบคุมอิเล็กทรอนิกส์กำลังสูง ระบบความร้อนพลังงานแสงอาทิตย์ และการนำความร้อนทิ้งในโรงงาน',
  },
  {
    id: 'php',
    abbr: 'PHP',
    code: '05 · PHP / CLPHP',
    nameEn: 'Pulsating Heat Pipes',
    nameTh: 'ท่อความร้อนแบบสั่นวงรอบปิด',
    drivingForceEn: 'Thermally Driven Pressure Oscillations',
    drivingForceTh: 'การสั่นไหวของความดันไอ–ก้อนของเหลว',
    wickEn: 'Wickless meandering capillary tube',
    wickTh: 'ท่อคาปิลลารีขนาดเล็กขดไปมา (ไร้ไส้พรุน)',
    gravityEn: 'Compact & orientation-flexible above critical bends',
    gravityTh: 'กะทัดรัด ดัดโค้งได้ และยืดหยุ่นต่อมุมวาง',
    descEn:
      'Meandering closed-loop capillary tube partially filled with working fluid that naturally forms alternating liquid slugs and vapor plugs. Heating at the evaporator and cooling at the condenser creates self-sustaining pressure pulsations that oscillate slugs rapidly around the serpentine loop.',
    descTh:
      'ท่อคาปิลลารีขนาดเล็กขดไปมาเป็นวงรอบปิด บรรจุสารทำงานบางส่วนจนเกิดก้อนของเหลวสลับกับฟองไอ เมื่อให้ความร้อนด้านหนึ่งและระบายความร้อนอีกด้าน จะเกิดความต่างความดันผลักให้ก้อนของเหลว–ฟองไอสั่นและหมุนเวียนถ่ายเทความร้อนได้รวดเร็ว',
    appsEn: 'EV battery thermal management, power modules, aerospace radiators, flexible thermal straps',
    appsTh: 'ควบคุมอุณหภูมิแบตเตอรี่ EV อุปกรณ์อิเล็กทรอนิกส์กำลัง และงานวิจัยเด่นด้านระบบความร้อนสมัยใหม่',
  },
  {
    id: 'vc',
    abbr: 'VC',
    code: '06 · VC',
    nameEn: 'Vapor Chambers',
    nameTh: 'เวเปอร์แชมเบอร์ (แบบแผ่นเรียบ)',
    drivingForceEn: '2D Planar Capillary & Vapor Spreading',
    drivingForceTh: 'การแผ่กระจายไอ 2 มิติ + ไส้พรุนแผ่นเรียบ',
    wickEn: 'Planar sintered copper wick + edge support columns',
    wickTh: 'ชั้นไส้พรุนแผ่นเรียบทั่วผนังด้านใน',
    gravityEn: 'Orientation-independent ultra-thin spreader',
    gravityTh: 'ทำงานได้ทุกมุมวาง บางพิเศษ ลดจุดร้อนเฉพาะจุด',
    descEn:
      'Flat planar two-phase heat pipe that transforms a concentrated point heat source into a uniform isothermal condensing surface. Vapor expands freely in 2D across the open internal vapor cavity while condensed liquid wicks back radially along the sintered bottom wall.',
    descTh:
      'ท่อความร้อนแบบแผ่นเรียบ 2 มิติ ที่ช่วยเปลี่ยนจุดความร้อนเข้มข้นเฉพาะจุดให้แผ่กระจายอย่างสม่ำเสมอทั่วทั้งแผ่น ไอจะขยายตัวอิสระภายในโพรงสุญญากาศและควบแน่นไหลกลับสู่จุดรับความร้อนผ่านชั้นไส้พรุนด้านล่าง',
    appsEn: 'AI & GPU accelerators, high-power LEDs, laser diodes, ultrathin laptops & telecom boards',
    appsTh: 'ชิปประมวลผล AI/GPU หลอด LED กำลังสูง เลเซอร์ไดโอด และแผงวงจรความหนาแน่นสูง',
  },
];

// Every single animated particle uses <mpath href={`#${uid}-...`} /> referencing the EXACT tube centerline!
// Zero particles can ever cross a pipe wall, shortcut a bend, or pass through a solid pillar.
export function TechDiagram({ id, large = false }: { id: TechKey; large?: boolean }) {
  const rawUid = useId();
  const uid = rawUid.replace(/:/g, '');
  const strokeMain = large ? 2.1 : 1.8;

  if (id === 'hp') {
    const pVapor = `${uid}-hp-v`;
    const pTop = `${uid}-hp-t`;
    const pBot = `${uid}-hp-b`;
    return (
      <svg viewBox="0 0 280 116" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-g`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <linearGradient id={`${uid}-f`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0.14" />
            <stop offset="50%" stopColor="#6366f1" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.14" />
          </linearGradient>
          <path id={pVapor} d="M 48 58 H 232" />
          <path id={pTop} d="M 232 37 H 48" />
          <path id={pBot} d="M 232 79 H 48" />
        </defs>

        {/* Q_in & Q_out arrows */}
        <g stroke="#ea580c" strokeWidth="1.5" strokeLinecap="round" fill="none">
          <path d="M44 12 v11 m-3 -3 l3 3 l3 -3" />
          <path d="M62 12 v11 m-3 -3 l3 3 l3 -3" />
          <path d="M80 12 v11 m-3 -3 l3 3 l3 -3" />
          <path d="M44 104 v-11 m-3 3 l3 -3 l3 3" />
          <path d="M62 104 v-11 m-3 3 l3 -3 l3 3" />
          <path d="M80 104 v-11 m-3 3 l3 -3 l3 3" />
        </g>
        <g stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" fill="none">
          <path d="M200 23 v-11 m-3 3 l3 -3 l3 3" />
          <path d="M218 23 v-11 m-3 3 l3 -3 l3 3" />
          <path d="M236 23 v-11 m-3 3 l3 -3 l3 3" />
          <path d="M200 93 v11 m-3 -3 l3 3 l3 -3" />
          <path d="M218 93 v11 m-3 -3 l3 3 l3 -3" />
          <path d="M236 93 v11 m-3 -3 l3 3 l3 -3" />
        </g>

        {/* Outer shell */}
        <rect x="22" y="28" width="236" height="60" rx="22" fill={`url(#${uid}-f)`} stroke={`url(#${uid}-g)`} strokeWidth={strokeMain} />
        {/* Porous wick top & bottom */}
        <rect x="34" y="33" width="212" height="8" rx="4" fill="#cbd5e1" fillOpacity="0.45" stroke="#94a3b8" strokeWidth="0.8" strokeDasharray="3 3" />
        <rect x="34" y="75" width="212" height="8" rx="4" fill="#cbd5e1" fillOpacity="0.45" stroke="#94a3b8" strokeWidth="0.8" strokeDasharray="3 3" />

        {/* Center vapor streamline + wick liquid return streamlines */}
        <use href={`#${pVapor}`} stroke={`url(#${uid}-g)`} strokeWidth="2.2" strokeDasharray="7 6" fill="none" className="hp-flow-fwd" />
        <use href={`#${pTop}`} stroke="#0284c7" strokeWidth="1.2" strokeDasharray="4 6" fill="none" className="hp-flow-fwd" />
        <use href={`#${pBot}`} stroke="#0284c7" strokeWidth="1.2" strokeDasharray="4 6" fill="none" className="hp-flow-fwd" />

        {/* Exact mpath particles */}
        <circle r="3" fill="#ea580c">
          <animateMotion dur="2.4s" repeatCount="indefinite"><mpath href={`#${pVapor}`} /></animateMotion>
        </circle>
        <circle r="2.6" fill="#4f46e5">
          <animateMotion dur="2.4s" begin="1.2s" repeatCount="indefinite"><mpath href={`#${pVapor}`} /></animateMotion>
        </circle>
        <circle r="2" fill="#0284c7">
          <animateMotion dur="3.4s" repeatCount="indefinite"><mpath href={`#${pTop}`} /></animateMotion>
        </circle>
        <circle r="2" fill="#0284c7">
          <animateMotion dur="3.4s" begin="1.7s" repeatCount="indefinite"><mpath href={`#${pBot}`} /></animateMotion>
        </circle>

        <text x="58" y="61" fontSize="7.5" fontFamily="monospace" fill="#9a3412" fontWeight="700" textAnchor="middle">EVAP</text>
        <text x="222" y="61" fontSize="7.5" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="middle">COND</text>
      </svg>
    );
  }

  if (id === 'ts') {
    const pVap = `${uid}-ts-v`;
    const pFilmL = `${uid}-ts-fl`;
    const pFilmR = `${uid}-ts-fr`;
    return (
      <svg viewBox="0 0 280 116" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-g`} x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <path id={pVap} d="M 140 84 V 24" />
          <path id={pFilmL} d="M 119 26 V 76" />
          <path id={pFilmR} d="M 161 26 V 76" />
        </defs>

        <g stroke="#64748b" strokeWidth="1.4" fill="none">
          <path d="M236 28 V86 m-4 -5 l4 5 l4 -5" />
        </g>
        <text x="236" y="21" fontSize="8.5" fontFamily="monospace" fill="#475569" fontWeight="700" textAnchor="middle">g ↓</text>

        <text x="96" y="34" fontSize="7.5" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="end">CONDENSER</text>
        <text x="96" y="45" fontSize="6.8" fontFamily="monospace" fill="#64748b" textAnchor="end">Wall Film ↓</text>
        <text x="96" y="84" fontSize="7.5" fontFamily="monospace" fill="#c2410c" fontWeight="700" textAnchor="end">EVAPORATOR</text>
        <text x="96" y="95" fontSize="6.8" fontFamily="monospace" fill="#64748b" textAnchor="end">Boiling Pool</text>

        <rect x="112" y="10" width="56" height="96" rx="22" fill="#f8fafc" stroke={`url(#${uid}-g)`} strokeWidth={strokeMain} />
        <path d="M 114 76 Q 140 72 166 76 V 84 A 20 20 0 0 1 146 104 H 134 A 20 20 0 0 1 114 84 Z" fill="#f97316" fillOpacity="0.24" />

        <use href={`#${pVap}`} stroke={`url(#${uid}-g)`} strokeWidth="2.1" strokeDasharray="6 5" fill="none" className="hp-flow-fwd" />
        <use href={`#${pFilmL}`} stroke="#0284c7" strokeWidth="1.5" strokeDasharray="4 5" fill="none" className="hp-flow-fwd" />
        <use href={`#${pFilmR}`} stroke="#0284c7" strokeWidth="1.5" strokeDasharray="4 5" fill="none" className="hp-flow-fwd" />

        <circle r="3" fill="#ea580c">
          <animateMotion dur="2s" repeatCount="indefinite"><mpath href={`#${pVap}`} /></animateMotion>
        </circle>
        <circle r="2.4" fill="#f97316">
          <animateMotion dur="2s" begin="1s" repeatCount="indefinite"><mpath href={`#${pVap}`} /></animateMotion>
        </circle>
        <circle r="2.1" fill="#0284c7">
          <animateMotion dur="2.6s" repeatCount="indefinite"><mpath href={`#${pFilmL}`} /></animateMotion>
        </circle>
        <circle r="2.1" fill="#0284c7">
          <animateMotion dur="2.6s" begin="1.3s" repeatCount="indefinite"><mpath href={`#${pFilmR}`} /></animateMotion>
        </circle>
      </svg>
    );
  }

  if (id === 'lhp') {
    const pVap = `${uid}-lhp-v`;
    const pLiq = `${uid}-lhp-l`;
    return (
      <svg viewBox="0 0 280 116" className="h-full w-full" aria-hidden="true">
        <defs>
          <path id={pVap} d="M 98 44 H 140 C 156 44 162 34 178 34 H 196" />
          <path id={pLiq} d="M 196 78 H 160 C 144 78 138 90 122 90 H 36 V 78" />
        </defs>

        {/* CC + Evaporator */}
        <rect x="20" y="34" width="32" height="44" rx="8" fill="#6366f1" fillOpacity="0.14" stroke="#4f46e5" strokeWidth="1.6" />
        <text x="36" y="59" fontSize="7.5" fontFamily="monospace" fill="#4338ca" fontWeight="700" textAnchor="middle">CC</text>
        <rect x="52" y="34" width="46" height="44" rx="8" fill="#f97316" fillOpacity="0.18" stroke="#ea580c" strokeWidth="1.8" />
        <text x="75" y="54" fontSize="7.5" fontFamily="monospace" fill="#9a3412" fontWeight="700" textAnchor="middle">EVAP</text>
        <text x="75" y="65" fontSize="6.5" fontFamily="monospace" fill="#c2410c" textAnchor="middle">Wick</text>

        {/* Remote Condenser */}
        <rect x="196" y="24" width="64" height="64" rx="10" fill="#0284c7" fillOpacity="0.14" stroke="#0284c7" strokeWidth="1.8" />
        <path d="M206 36 H250 L206 50 H250 L206 64 H250 L206 76 H250" fill="none" stroke="#0284c7" strokeWidth="1.3" strokeOpacity="0.65" />
        <text x="228" y="18" fontSize="7.5" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="middle">CONDENSER</text>

        {/* Smooth outer pipe walls + center flow lines */}
        <use href={`#${pVap}`} fill="none" stroke="#ea580c" strokeWidth="6" strokeOpacity="0.14" strokeLinecap="round" />
        <use href={`#${pVap}`} fill="none" stroke="#ea580c" strokeWidth="2.1" strokeDasharray="6 5" className="hp-flow-fwd" />
        <use href={`#${pLiq}`} fill="none" stroke="#0284c7" strokeWidth="6" strokeOpacity="0.14" strokeLinecap="round" />
        <use href={`#${pLiq}`} fill="none" stroke="#0284c7" strokeWidth="2" strokeDasharray="6 5" className="hp-flow-fwd" />

        <text x="148" y="26" fontSize="6.8" fontFamily="monospace" fill="#c2410c" fontWeight="700" textAnchor="middle">VAPOR LINE →</text>
        <text x="132" y="104" fontSize="6.8" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="middle">← LIQUID RETURN</text>

        {/* Particles locked strictly onto Bezier curve via mpath */}
        <circle r="2.8" fill="#ea580c">
          <animateMotion dur="2.2s" repeatCount="indefinite"><mpath href={`#${pVap}`} /></animateMotion>
        </circle>
        <circle r="2.5" fill="#f97316">
          <animateMotion dur="2.2s" begin="1.1s" repeatCount="indefinite"><mpath href={`#${pVap}`} /></animateMotion>
        </circle>
        <circle r="2.6" fill="#0284c7">
          <animateMotion dur="2.8s" repeatCount="indefinite"><mpath href={`#${pLiq}`} /></animateMotion>
        </circle>
        <circle r="2.3" fill="#0ea5e9">
          <animateMotion dur="2.8s" begin="1.4s" repeatCount="indefinite"><mpath href={`#${pLiq}`} /></animateMotion>
        </circle>
      </svg>
    );
  }

  if (id === 'lts') {
    const pRiser = `${uid}-lts-r`;
    const pDown = `${uid}-lts-d`;
    return (
      <svg viewBox="0 0 280 116" className="h-full w-full" aria-hidden="true">
        <defs>
          <path id={pRiser} d="M 68 68 V 36 C 68 27 74 24 86 24 H 176" />
          <path id={pDown} d="M 212 44 V 76 C 212 85 206 88 194 88 H 104" />
        </defs>

        {/* Gravity arrow */}
        <g stroke="#64748b" strokeWidth="1.3" fill="none">
          <path d="M262 32 V84 m-3.5 -4.5 l3.5 4.5 l3.5 -4.5" />
        </g>
        <text x="262" y="25" fontSize="8" fontFamily="monospace" fill="#475569" fontWeight="700" textAnchor="middle">g↓</text>

        {/* Elevated Condenser (top-right) */}
        <rect x="176" y="12" width="70" height="32" rx="8" fill="#0284c7" fillOpacity="0.15" stroke="#0284c7" strokeWidth="1.8" />
        <text x="211" y="31" fontSize="7.5" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="middle">CONDENSER</text>

        {/* Lower Evaporator (bottom-left) */}
        <rect x="34" y="68" width="70" height="34" rx="8" fill="#f97316" fillOpacity="0.18" stroke="#ea580c" strokeWidth="1.8" />
        <text x="69" y="88" fontSize="7.5" fontFamily="monospace" fill="#9a3412" fontWeight="700" textAnchor="middle">EVAPORATOR</text>

        {/* Riser (vapor up) & Downcomer (liquid down) */}
        <use href={`#${pRiser}`} fill="none" stroke="#ea580c" strokeWidth="6" strokeOpacity="0.14" strokeLinecap="round" />
        <use href={`#${pRiser}`} fill="none" stroke="#ea580c" strokeWidth="2.1" strokeDasharray="6 5" className="hp-flow-fwd" />
        <use href={`#${pDown}`} fill="none" stroke="#0284c7" strokeWidth="6" strokeOpacity="0.14" strokeLinecap="round" />
        <use href={`#${pDown}`} fill="none" stroke="#0284c7" strokeWidth="2" strokeDasharray="6 5" className="hp-flow-fwd" />

        <text x="116" y="17" fontSize="6.8" fontFamily="monospace" fill="#c2410c" fontWeight="700" textAnchor="middle">VAPOR RISER ↑</text>
        <text x="160" y="102" fontSize="6.8" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="middle">← DOWNCOMER (g)</text>

        <circle r="2.8" fill="#ea580c">
          <animateMotion dur="2.2s" repeatCount="indefinite"><mpath href={`#${pRiser}`} /></animateMotion>
        </circle>
        <circle r="2.4" fill="#f97316">
          <animateMotion dur="2.2s" begin="1.1s" repeatCount="indefinite"><mpath href={`#${pRiser}`} /></animateMotion>
        </circle>
        <circle r="2.6" fill="#0284c7">
          <animateMotion dur="2.4s" repeatCount="indefinite"><mpath href={`#${pDown}`} /></animateMotion>
        </circle>
        <circle r="2.3" fill="#0ea5e9">
          <animateMotion dur="2.4s" begin="1.2s" repeatCount="indefinite"><mpath href={`#${pDown}`} /></animateMotion>
        </circle>
      </svg>
    );
  }

  if (id === 'php') {
    // 100% mathematically continuous, non-intersecting 6-channel Closed-Loop PHP!
    // Every single animated slug/plug uses <mpath href="#php-loop" /> so it NEVER leaves the tube centerline.
    const pLoop = `${uid}-php-loop`;
    return (
      <svg viewBox="0 0 280 116" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-g`} x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <path
            id={pLoop}
            d="M 50 80 V 30 A 18 18 0 0 1 86 30 V 80 A 18 18 0 0 0 122 80 V 30 A 18 18 0 0 1 158 30 V 80 A 18 18 0 0 0 194 80 V 30 A 18 18 0 0 1 230 30 V 80 C 230 100 220 102 204 102 H 76 C 60 102 50 100 50 80 Z"
          />
        </defs>

        {/* Condenser top zone & Evaporator bottom zone */}
        <rect x="26" y="8" width="228" height="19" rx="6" fill="#0284c7" fillOpacity="0.12" stroke="#0284c7" strokeWidth="1" />
        <text x="140" y="20" fontSize="7" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="middle">CONDENSER · Q_OUT</text>
        <rect x="26" y="85" width="228" height="23" rx="6" fill="#f97316" fillOpacity="0.14" stroke="#ea580c" strokeWidth="1" />
        <text x="140" y="100" fontSize="7" fontFamily="monospace" fill="#9a3412" fontWeight="700" textAnchor="middle">EVAPORATOR · Q_IN</text>

        {/* Capillary tube outer casing */}
        <use href={`#${pLoop}`} fill="none" stroke={`url(#${uid}-g)`} strokeWidth={large ? 6.2 : 5.4} strokeOpacity="0.22" strokeLinejoin="round" />
        {/* Capillary tube inner hollow bore */}
        <use href={`#${pLoop}`} fill="none" stroke="#ffffff" strokeWidth={large ? 3.4 : 3} strokeLinejoin="round" />
        {/* Alternating liquid slugs & vapor plugs oscillating along exact centerline */}
        <use
          href={`#${pLoop}`}
          fill="none"
          stroke={`url(#${uid}-g)`}
          strokeWidth={large ? 2.8 : 2.5}
          strokeDasharray="12 10"
          strokeLinecap="round"
          className="hp-oscillate"
        />

        {/* Exact centerline slugs & bubbles strictly locked to pLoop via mpath */}
        <circle r="2.7" fill="#ea580c">
          <animateMotion dur="9s" repeatCount="indefinite"><mpath href={`#${pLoop}`} /></animateMotion>
        </circle>
        <circle r="2.7" fill="#0284c7">
          <animateMotion dur="9s" begin="-3s" repeatCount="indefinite"><mpath href={`#${pLoop}`} /></animateMotion>
        </circle>
        <circle r="2.7" fill="#4f46e5">
          <animateMotion dur="9s" begin="-6s" repeatCount="indefinite"><mpath href={`#${pLoop}`} /></animateMotion>
        </circle>
      </svg>
    );
  }

  // Vapor Chamber (VC) — unobstructed 2D vapor cavity + sintered top/bottom wick strips (zero pillar collision!)
  const pVapL = `${uid}-vc-vl`;
  const pVapR = `${uid}-vc-vr`;
  const pLiqL = `${uid}-vc-ll`;
  const pLiqR = `${uid}-vc-lr`;
  return (
    <svg viewBox="0 0 280 116" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id={`${uid}-rg`} cx="50%" cy="88%" r="68%">
          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.24" />
          <stop offset="48%" stopColor="#6366f1" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.16" />
        </radialGradient>
        <path id={pVapL} d="M 136 66 C 122 44 96 38 42 38" />
        <path id={pVapR} d="M 144 66 C 158 44 184 38 238 38" />
        <path id={pLiqL} d="M 42 71 H 130" />
        <path id={pLiqR} d="M 238 71 H 150" />
      </defs>

      {/* Top 2D cooling arrows */}
      <g stroke="#0284c7" strokeWidth="1.4" strokeLinecap="round" fill="none">
        <path d="M54 22 V11 m-3 3 l3 -3 l3 3" />
        <path d="M97 22 V11 m-3 3 l3 -3 l3 3" />
        <path d="M140 22 V11 m-3 3 l3 -3 l3 3" />
        <path d="M183 22 V11 m-3 3 l3 -3 l3 3" />
        <path d="M226 22 V11 m-3 3 l3 -3 l3 3" />
      </g>

      {/* Planar chamber enclosure */}
      <rect x="22" y="26" width="236" height="50" rx="10" fill={`url(#${uid}-rg)`} stroke="#0284c7" strokeWidth={strokeMain} />
      {/* Top & bottom sintered copper wick layers (clean, no obstructing pillars across flow lines!) */}
      <rect x="28" y="29" width="224" height="5" rx="2.5" fill="#94a3b8" fillOpacity="0.35" stroke="#64748b" strokeWidth="0.6" strokeDasharray="3 3" />
      <rect x="28" y="68" width="224" height="6" rx="2.5" fill="#94a3b8" fillOpacity="0.4" stroke="#64748b" strokeWidth="0.6" strokeDasharray="3 3" />
      {/* Side edge wick return bridges (left & right walls) */}
      <rect x="28" y="34" width="6" height="34" rx="2" fill="#94a3b8" fillOpacity="0.32" />
      <rect x="246" y="34" width="6" height="34" rx="2" fill="#94a3b8" fillOpacity="0.32" />

      {/* Central hotspot heat source */}
      <rect x="112" y="76" width="56" height="17" rx="4" fill="#ea580c" fillOpacity="0.2" stroke="#ea580c" strokeWidth="1.6" />
      <text x="140" y="87.5" fontSize="7.2" fontFamily="monospace" fill="#9a3412" fontWeight="700" textAnchor="middle">HOTSPOT Q_IN</text>

      {/* 2D vapor spreading streamlines & bottom wick return */}
      <use href={`#${pVapL}`} fill="none" stroke="#ea580c" strokeWidth="2" strokeDasharray="6 5" className="hp-flow-fwd" />
      <use href={`#${pVapR}`} fill="none" stroke="#ea580c" strokeWidth="2" strokeDasharray="6 5" className="hp-flow-fwd" />
      <use href={`#${pLiqL}`} fill="none" stroke="#0284c7" strokeWidth="1.4" strokeDasharray="4 5" className="hp-flow-fwd" />
      <use href={`#${pLiqR}`} fill="none" stroke="#0284c7" strokeWidth="1.4" strokeDasharray="4 5" className="hp-flow-fwd" />

      <circle r="2.7" fill="#ea580c">
        <animateMotion dur="2s" repeatCount="indefinite"><mpath href={`#${pVapL}`} /></animateMotion>
      </circle>
      <circle r="2.7" fill="#ea580c">
        <animateMotion dur="2s" repeatCount="indefinite"><mpath href={`#${pVapR}`} /></animateMotion>
      </circle>
      <circle r="2" fill="#0284c7">
        <animateMotion dur="2.8s" repeatCount="indefinite"><mpath href={`#${pLiqL}`} /></animateMotion>
      </circle>
      <circle r="2" fill="#0284c7">
        <animateMotion dur="2.8s" repeatCount="indefinite"><mpath href={`#${pLiqR}`} /></animateMotion>
      </circle>

      <text x="140" y="108" fontSize="7.2" fontFamily="monospace" fill="#475569" fontWeight="600" textAnchor="middle">
        2D VAPOR EXPANSION + SINTERED WICK RETURN
      </text>
    </svg>
  );
}

export function MultiHeatPipeShowcase() {
  const { lang } = useLanguage();
  const isTh = lang === 'th';
  const [selected, setSelected] = useState<TechKey>('hp');

  const active = HEAT_PIPE_TECHNOLOGIES.find((p) => p.id === selected) || HEAT_PIPE_TECHNOLOGIES[0];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/90 p-5 shadow-sm backdrop-blur-xl sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
            <Layers className="h-4 w-4" />
          </span>
          <div>
            <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
              {isTh ? 'แผนภาพจำลองการไหล 6 เทคโนโลยีหลัก' : 'INTERACTIVE TWO-PHASE SCHEMATICS · 6 CORE TECHNOLOGIES'}
            </div>
            <div className="text-xs text-slate-500">
              {isTh
                ? 'เลือกแต่ละเทคโนโลยีเพื่อดูกลไกการเปลี่ยนสถานะ การไหล และงานประยุกต์ใช้'
                : 'Select any architecture to inspect its two-phase cycle, driving force, and engineering applications'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 font-mono-tech text-xs font-medium text-slate-500">
          <span className="inline-flex items-center gap-1 text-orange-600">
            <Flame className="h-3.5 w-3.5" /> Vapor (Q_in)
          </span>
          <span className="h-1.5 w-12 rounded-full thermal-bar" />
          <span className="inline-flex items-center gap-1 text-sky-600">
            Condensate (Q_out) <Snowflake className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      {/* 6-Architecture Grid */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {HEAT_PIPE_TECHNOLOGIES.map((tech) => {
          const isActive = tech.id === selected;
          return (
            <button
              key={tech.id}
              type="button"
              onClick={() => setSelected(tech.id)}
              aria-pressed={isActive}
              className={`group flex cursor-pointer flex-col rounded-2xl border p-3 text-left transition-all ${
                isActive
                  ? 'border-sky-500 bg-gradient-to-b from-sky-50/90 via-white to-orange-50/40 shadow-md shadow-sky-900/10 ring-1 ring-sky-400/40'
                  : 'border-slate-200/80 bg-slate-50/60 hover:border-sky-300 hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span
                  className={`font-mono-tech text-[10px] font-bold uppercase tracking-wider ${
                    isActive ? 'text-sky-700' : 'text-slate-400 group-hover:text-slate-600'
                  }`}
                >
                  {tech.abbr}
                </span>
                <span className={`h-2 w-2 rounded-full ${isActive ? 'thermal-bar' : 'bg-slate-300'}`} />
              </div>

              <div className="my-2 h-[74px] w-full">
                <TechDiagram id={tech.id} />
              </div>

              <div className="mt-auto">
                <div className="line-clamp-1 font-display text-xs font-bold text-slate-900">
                  {isTh ? tech.nameTh : tech.nameEn}
                </div>
                <div className="mt-0.5 line-clamp-1 text-[10px] text-slate-500">
                  {isTh ? tech.drivingForceTh : tech.drivingForceEn}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Detailed Technical Inspector */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className="mt-5 grid items-center gap-6 rounded-2xl border border-slate-200/80 bg-gradient-to-r from-slate-50/90 via-white to-sky-50/40 p-5 sm:grid-cols-12"
        >
          <div className="sm:col-span-5">
            <div className="h-[145px] w-full rounded-xl border border-slate-200/80 bg-white p-2.5 shadow-xs">
              <TechDiagram id={active.id} large />
            </div>
          </div>

          <div className="sm:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-slate-900 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-white">
                {active.code}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-sky-200 bg-sky-50 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-sky-800">
                <Gauge className="h-3 w-3" />
                {isTh ? active.drivingForceTh : active.drivingForceEn}
              </span>
            </div>

            <h2 className="mt-2.5 font-display text-xl font-bold text-slate-900">
              {isTh ? `${active.nameTh} (${active.nameEn})` : `${active.nameEn} (${active.abbr})`}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {isTh ? active.descTh : active.descEn}
            </p>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200/80 bg-white/90 p-3 text-xs">
                <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {isTh ? 'โครงสร้างภายใน' : 'INTERNAL STRUCTURE'}
                </div>
                <div className="mt-1 font-medium text-slate-800">{isTh ? active.wickTh : active.wickEn}</div>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white/90 p-3 text-xs">
                <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {isTh ? 'เงื่อนไขมุมวาง / แรงโน้มถ่วง' : 'GRAVITY & ORIENTATION'}
                </div>
                <div className="mt-1 font-medium text-slate-800">{isTh ? active.gravityTh : active.gravityEn}</div>
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2 text-xs text-slate-700">
              <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
              <span>
                <strong>{isTh ? 'การประยุกต์ใช้งาน:' : 'Applications:'}</strong>{' '}
                {isTh ? active.appsTh : active.appsEn}
              </span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

'use client';

import React, { useId, useState } from 'react';
import { Flame, Snowflake, Cpu, Layers, Gauge, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export type TechKey = 'hp' | 'ts' | 'lhp' | 'lts' | 'php' | 'vc';

export interface HeatPipeTechSpec {
  id: TechKey;
  abbr: string;
  code: string;
  nameEn: string;
  nameTh: string;
  shortEn: string;
  shortTh: string;
  drivingForceEn: string;
  drivingForceTh: string;
  wickEn: string;
  wickTh: string;
  wickRequired: 'yes' | 'no' | 'partial';
  antiGravity: 'yes' | 'no' | 'conditional';
  antiGravityEn: string;
  antiGravityTh: string;
  distanceEn: string;
  distanceTh: string;
  limitEn: string;
  limitTh: string;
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
    nameEn: 'Conventional Heat Pipe',
    nameTh: 'ท่อความร้อนแบบไส้ดูดซับ',
    shortEn: 'Heat Pipe',
    shortTh: 'ท่อไส้ดูดซับ',
    drivingForceEn: 'Capillary Pumping (Porous Wick)',
    drivingForceTh: 'แรงคาปิลลารีผ่านชั้นไส้พรุน',
    wickEn: 'Sintered copper powder, wire screen mesh, or axial micro-grooves',
    wickTh: 'ผงทองแดงซินเตอร์ ตะแกรงลวด หรือร่องจุลภาคตามแนวแกน',
    wickRequired: 'yes',
    antiGravity: 'yes',
    antiGravityEn: 'Capable (within capillary limit ΔPc,max ≥ ΔPv + ΔPl + ΔPg)',
    antiGravityTh: 'ทำงานต้านแรงโน้มถ่วงได้ (ภายใต้ขีดจำกัดแรงคาปิลลารี)',
    distanceEn: '0.1 – 1.5 m',
    distanceTh: '0.1 – 1.5 เมตร',
    limitEn: 'Capillary, boiling, entrainment, sonic & viscous limits',
    limitTh: 'ขีดจำกัดคาปิลลารี, การเดือด, การพัดพาสวนทาง (Entrainment) และความเร็วเสียง',
    descEn:
      'An evacuated, sealed container lined internally with a porous wick saturated with working fluid. Heat entering the evaporator vaporizes the liquid; vapor travels through the open central core across the adiabatic section to the condenser, releases latent heat, and returns to the evaporator strictly inside the wick via capillary pressure.',
    descTh:
      'ท่อปิดสุญญากาศที่บุผิวภายในด้วยชั้นไส้พรุนอิ่มตัวด้วยสารทำงาน เมื่อรับความร้อนที่ส่วนระเหย ของเหลวจะเดือดกลายเป็นไอไหลผ่านแกนกลางผ่านช่วงอะเดียแบติกไปยังส่วนควบแน่นเพื่อคายความร้อนแฝง แล้วกลั่นตัวไหลกลับตามชั้นไส้พรุนด้วยแรงคาปิลลารี',
    appsEn: 'Laptops & servers, LED luminaires, aerospace thermal control, industrial heat exchangers',
    appsTh: 'ระบายความร้อนคอมพิวเตอร์/เซิร์ฟเวอร์ โคมไฟ LED ดาวเทียม และเครื่องแลกเปลี่ยนความร้อนอุตสาหกรรม',
  },
  {
    id: 'ts',
    abbr: 'TS',
    code: '02 · TPCT / TS',
    nameEn: 'Two-Phase Closed Thermosyphon',
    nameTh: 'เทอร์โมไซฟอนสองสถานะแบบปิด',
    shortEn: 'Thermosyphon',
    shortTh: 'เทอร์โมไซฟอน',
    drivingForceEn: 'Gravity & Buoyancy (Wickless)',
    drivingForceTh: 'แรงโน้มถ่วงและแรงลอยตัว (ไม่มีไส้พรุน)',
    wickEn: 'Wickless smooth or internally grooved inner wall',
    wickTh: 'ไม่มีไส้ดูดซับ (ผนังท่อเรียบหรือเซาะร่องช่วยควบแน่น)',
    wickRequired: 'no',
    antiGravity: 'no',
    antiGravityEn: 'No — Evaporator must be positioned below Condenser',
    antiGravityTh: 'ไม่ได้ — ส่วนระเหยต้องอยู่ต่ำกว่าส่วนควบแน่นเสมอ',
    distanceEn: '0.3 – 6 m',
    distanceTh: '0.3 – 6 เมตร',
    limitEn: 'Flooding / counter-current entrainment & dryout / boiling limits',
    limitTh: 'ขีดจำกัดการท่วมสวนทางของไอ–ฟิล์มของเหลว (Flooding) และการแห้งของบ่อของเหลว',
    descEn:
      'A gravity-assisted wickless two-phase closed tube. Working fluid boils in the bottom liquid pool; buoyant vapor rises up the central core to the upper cooled condenser, condenses on the inner wall, and drains back down as a continuous liquid film under gravity.',
    descTh:
      'ท่อปิดสองสถานะแบบไม่มีไส้ดูดซับ อาศัยแรงโน้มถ่วงในการหมุนเวียน สารทำงานในบ่อของเหลวด้านล่างรับความร้อนและเดือดเป็นไอลอยขึ้นตามแกนกลางไปยังส่วนควบแน่นด้านบน กลั่นตัวเป็นฟิล์มของเหลวไหลกลับลงตามผนังท่อด้านใน',
    appsEn: 'Industrial waste-heat recovery boilers, HVAC heat-pipe dehumidifiers, solar thermal collectors, permafrost stabilization',
    appsTh: 'หม้อไอน้ำกู้คืนความร้อนทิ้ง ระบบลดความชื้น HVAC แผงรับความร้อนแสงอาทิตย์ และงานวิศวกรรมพลังงาน',
  },
  {
    id: 'lhp',
    abbr: 'LHP',
    code: '03 · LHP',
    nameEn: 'Loop Heat Pipe',
    nameTh: 'ท่อความร้อนแบบวงรอบแยกท่อ',
    shortEn: 'Loop Heat Pipe',
    shortTh: 'ลูปฮีตไพป์',
    drivingForceEn: 'High-Pressure Fine-Pore Capillary Wick',
    drivingForceTh: 'แรงคาปิลลารีความดันสูง (ไส้พรุนละเอียด)',
    wickEn: 'Micro-porous primary wick localized inside Evaporator + Compensation Chamber (CC)',
    wickTh: 'ไส้พรุนละเอียดมากเฉพาะในส่วนระเหย เชื่อมต่อห้องชดเชย (Compensation Chamber)',
    wickRequired: 'partial',
    antiGravity: 'yes',
    antiGravityEn: 'Excellent — high capillary head (1–5 μm pores) overcomes large elevation',
    antiGravityTh: 'ดีเยี่ยม — รูพรุนละเอียดระดับไมครอนสร้างแรงดันต้านแรงโน้มถ่วงได้สูงมาก',
    distanceEn: '1 – 10+ m',
    distanceTh: '1 – 10+ เมตร',
    limitEn: 'Heat leak to CC, startup superheat & capillary limit',
    limitTh: 'ความร้อนรั่วไหลเข้าห้องชดเชย (Heat leak) และแรงดันคาปิลลารีสูงสุด',
    descEn:
      'A unidirectional two-phase closed loop with separate smooth-walled vapor and liquid transport lines. A fine-pore primary wick inside the evaporator generates high capillary pressure while the integrally coupled Compensation Chamber (CC) regulates two-phase fluid inventory and operating temperature, enabling multi-meter heat transport.',
    descTh:
      'ท่อความร้อนแบบวงรอบทิศทางเดียวที่แยกท่อส่งไอและท่อส่งของเหลวผนังเรียบออกจากกันอย่างสมบูรณ์ ใช้ไส้พรุนละเอียดเฉพาะในส่วนระเหยคู่กับห้องชดเชย (CC) เพื่อควบคุมปริมาณสารทำงานและอุณหภูมิ ทำให้ส่งความร้อนได้ไกลหลายเมตรโดยมีแรงเสียดทานต่ำมาก',
    appsEn: 'Satellites & spacecraft thermal buses, avionics, remote high-power electronics & data centers',
    appsTh: 'ดาวเทียมและระบบควบคุมอุณหภูมิยานอวกาศ อากาศยาน และศูนย์ข้อมูลที่ต้องส่งความร้อนระยะไกล',
  },
  {
    id: 'lts',
    abbr: 'LTS',
    code: '04 · LTS',
    nameEn: 'Loop Thermosyphon',
    nameTh: 'ลูปเทอร์โมไซฟอน',
    shortEn: 'Loop Thermosyphon',
    shortTh: 'ลูปเทอร์โมไซฟอน',
    drivingForceEn: 'Gravity Hydrostatic Head (Wickless Loop)',
    drivingForceTh: 'แรงดันสถิตจากแรงโน้มถ่วง (วงรอบไร้ไส้พรุน)',
    wickEn: 'Wickless closed loop with separate Vapor Riser and Liquid Downcomer',
    wickTh: 'ไม่มีไส้ดูดซับ แยกท่อไอขาขึ้น (Riser) และท่อของเหลวขาลง (Downcomer)',
    wickRequired: 'no',
    antiGravity: 'no',
    antiGravityEn: 'No — Condenser must sit above Evaporator (Δh > 0)',
    antiGravityTh: 'ไม่ได้ — ส่วนควบแน่นต้องติดตั้งสูงกว่าส่วนระเหย (Δh > 0)',
    distanceEn: '0.5 – 15+ m',
    distanceTh: '0.5 – 15+ เมตร',
    limitEn: 'Boiling crisis (CHF) & hydrostatic head vs. loop pressure drop',
    limitTh: 'ฟลักซ์ความร้อนวิกฤต (CHF) และสมดุลแรงดันสถิตกับความดันตกในวงรอบ',
    descEn:
      'A gravity-driven two-phase closed loop separating the upward vapor riser from the downward liquid downcomer. Because vapor and returning condensate flow co-currently in separate tubes rather than counter-currently, flooding/entrainment limits are eliminated, enabling very high heat-transfer rates.',
    descTh:
      'เทอร์โมไซฟอนแบบวงรอบที่แยกท่อไอขาขึ้นและท่อของเหลวขาลงออกจากกันอย่างเด็ดขาด ขจัดแรงเฉือนสวนทางระหว่างไอกับของเหลว (ไม่เกิด Flooding เหมือนท่อเดี่ยว) จึงรองรับภาระความร้อนสูงมากและเดินท่ออ้อมสิ่งกีดขวางได้ยืดหยุ่น',
    appsEn: 'High-power server racks, IGBT/power electronics cabinets, solar thermal loops, geothermal & industrial recovery',
    appsTh: 'ตู้เซิร์ฟเวอร์กำลังสูง ตู้ควบคุมกำลังไฟฟ้า ระบบพลังงานแสงอาทิตย์ และกู้คืนความร้อนอุตสาหกรรม',
  },
  {
    id: 'php',
    abbr: 'PHP',
    code: '05 · CLPHP / OHP',
    nameEn: 'Closed-Loop Pulsating Heat Pipe',
    nameTh: 'ท่อความร้อนแบบสั่นวงรอบปิด',
    shortEn: 'Pulsating HP',
    shortTh: 'ท่อสั่นวงรอบปิด',
    drivingForceEn: 'Self-Excited Thermal Pressure Oscillations',
    drivingForceTh: 'การสั่นและหมุนเวียนจากความต่างความดันไอ–ของเหลว',
    wickEn: 'Wickless meandering capillary tube (Di ≤ 2√[σ / g(ρl − ρv)], Bo ≤ 2)',
    wickTh: 'ท่อคาปิลลารีขดไปมาไร้ไส้พรุน (เส้นผ่านศูนย์กลางตามเกณฑ์ Bond number ≤ 2)',
    wickRequired: 'no',
    antiGravity: 'conditional',
    antiGravityEn: 'Conditional — orientation-flexible when turns exceed critical number & sufficient heat flux',
    antiGravityTh: 'ได้ภายใต้เงื่อนไข — ทำงานอิสระจากแรงโน้มถ่วงเมื่อจำนวนโค้งและภาระความร้อนสูงพอ',
    distanceEn: '0.1 – 1.0 m',
    distanceTh: '0.1 – 1.0 เมตร',
    limitEn: 'Startup heat flux, filling ratio (typically 40–60%), dryout at excessive heat load',
    limitTh: 'ภาระความร้อนเริ่มต้น (Startup), อัตราบรรจุสารทำงาน (มักอยู่ช่วง 40–60%) และการแห้งตัว',
    descEn:
      'A wickless meandering closed-loop capillary tube partially filled with working fluid. Because the inner diameter is small enough for surface tension to dominate gravity (Bo ≤ 2), liquid slugs and vapor plugs naturally alternate. Heating the evaporator and cooling the condenser drives self-sustaining pressure pulsations and circulation (sensible + latent heat transport).',
    descTh:
      'ท่อคาปิลลารีขนาดเล็กขดไปมาเป็นวงรอบปิด บรรจุสารทำงานบางส่วนจนแรงตึงผิวสร้างก้อนของเหลวสลับกับฟองไอ เมื่อให้ความร้อนที่ส่วนระเหยและระบายความร้อนที่ส่วนควบแน่น จะเกิดความต่างความดันผลักให้ก้อนของเหลว–ฟองไอสั่นและหมุนเวียน ถ่ายเททั้งความร้อนแฝงและความร้อนสัมผัส',
    appsEn: 'EV battery thermal management, power modules, aerospace radiators, flexible thermal straps & heat spreaders',
    appsTh: 'ระบบควบคุมอุณหภูมิแบตเตอรี่รถ EV โมดูลอิเล็กทรอนิกส์กำลัง แผงระบายความร้อนอวกาศ และงานวิจัยชั้นนำ',
  },
  {
    id: 'vc',
    abbr: 'VC',
    code: '06 · VC',
    nameEn: 'Vapor Chamber (Flat-Plate Heat Pipe)',
    nameTh: 'เวเปอร์แชมเบอร์ (ท่อความร้อนแบบแผ่นเรียบ)',
    shortEn: 'Vapor Chamber',
    shortTh: 'เวเปอร์แชมเบอร์',
    drivingForceEn: '2D Planar Vapor Spreading + Sintered Wick',
    drivingForceTh: 'การแผ่กระจายไอ 2 มิติ + แรงคาปิลลารีแผ่นเรียบ',
    wickEn: 'Planar sintered copper powder or micro-mesh wick lining all inner walls + support pillars',
    wickTh: 'ชั้นไส้พรุนทองแดงซินเตอร์บุผนังภายในทุกด้าน พร้อมเสาค้ำยันโครงสร้างและช่วยคืนของเหลว',
    wickRequired: 'yes',
    antiGravity: 'yes',
    antiGravityEn: 'Capable (ultra-thin 2D planar geometry minimizes hydrostatic head)',
    antiGravityTh: 'ทำงานได้ทุกมุมวาง (ความหนาน้อยมากทำให้แรงต้านแรงโน้มถ่วงต่ำ)',
    distanceEn: '0.03 – 0.35 m (2D)',
    distanceTh: '0.03 – 0.35 เมตร (2 มิติ)',
    limitEn: 'Boiling heat flux directly above hotspot & capillary return limit',
    limitTh: 'ขีดจำกัดการเดือดเหนือจุดร้อนเข้มข้น และขีดจำกัดแรงคาปิลลารีในการคืนของเหลว',
    descEn:
      'A planar two-phase heat spreader that converts a localized high-flux hotspot into a nearly isothermal 2D condensing surface. Vapor generated above the hotspot expands rapidly across the open cavity, condenses uniformly over the top cooled plate, and returns radially back to the evaporator via the perimeter and internal sintered wick.',
    descTh:
      'ท่อความร้อนทรงแผ่นแบน 2 มิติ ทำหน้าที่กระจายความร้อนเข้มข้นจากจุดร้อนขนาดเล็ก (เช่น ชิป GPU/AI) ให้แผ่สม่ำเสมอทั่วทั้งแผ่น ไอจะขยายตัวเต็มโพรงสุญญากาศ ควบแน่นตลอดผิวบน แล้วไหลกลับสู่จุดรับความร้อนผ่านชั้นไส้พรุนผนังข้างและผิวล่าง',
    appsEn: 'AI & GPU accelerators, smartphone & ultrathin laptop cooling, high-power LEDs, laser diodes & 5G base stations',
    appsTh: 'ชิปประมวลผล AI/GPU สมาร์ตโฟนและโน้ตบุ๊กบางเฉียบ หลอด LED กำลังสูง เลเซอร์ และสถานีฐาน 5G',
  },
];

// High-clarity, physics-accurate engineering schematics (viewBox 320 x 148).
// Every animated flow marker uses <mpath> locked strictly to the internal fluid centerline.
export function TechDiagram({ id }: { id: TechKey }) {
  const rawUid = useId();
  const uid = rawUid.replace(/:/g, '');

  if (id === 'hp') {
    const pVapor = `${uid}-hp-v`;
    const pTop = `${uid}-hp-t`;
    const pBot = `${uid}-hp-b`;
    return (
      <svg viewBox="0 0 320 148" className="h-full w-full" role="img" aria-label="Conventional Heat Pipe two-phase schematic">
        <defs>
          <linearGradient id={`${uid}-g`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <linearGradient id={`${uid}-f`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0.16" />
            <stop offset="50%" stopColor="#6366f1" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.16" />
          </linearGradient>
          <path id={pVapor} d="M 52 74 H 268" />
          <path id={pTop} d="M 268 47 H 52" />
          <path id={pBot} d="M 268 101 H 52" />
        </defs>

        {/* Zone brackets at top */}
        <text x="66" y="13" fontSize="8.5" fontFamily="monospace" fill="#c2410c" fontWeight="700" textAnchor="middle">EVAPORATOR (Q_in)</text>
        <text x="160" y="13" fontSize="8" fontFamily="monospace" fill="#475569" fontWeight="700" textAnchor="middle">ADIABATIC</text>
        <text x="254" y="13" fontSize="8.5" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="middle">CONDENSER (Q_out)</text>

        {/* Q_in arrows (entering evaporator top & bottom) */}
        <g stroke="#ea580c" strokeWidth="1.6" strokeLinecap="round" fill="none">
          <path d="M46 21 v11 m-3 -3 l3 3 l3 -3" />
          <path d="M66 21 v11 m-3 -3 l3 3 l3 -3" />
          <path d="M86 21 v11 m-3 -3 l3 3 l3 -3" />
          <path d="M46 127 v-11 m-3 3 l3 -3 l3 3" />
          <path d="M66 127 v-11 m-3 3 l3 -3 l3 3" />
          <path d="M86 127 v-11 m-3 3 l3 -3 l3 3" />
        </g>
        {/* Q_out arrows (leaving condenser top & bottom) */}
        <g stroke="#0284c7" strokeWidth="1.6" strokeLinecap="round" fill="none">
          <path d="M234 32 v-11 m-3 3 l3 -3 l3 3" />
          <path d="M254 32 v-11 m-3 3 l3 -3 l3 3" />
          <path d="M274 32 v-11 m-3 3 l3 -3 l3 3" />
          <path d="M234 116 v11 m-3 -3 l3 3 l3 -3" />
          <path d="M254 116 v11 m-3 -3 l3 3 l3 -3" />
          <path d="M274 116 v11 m-3 -3 l3 3 l3 -3" />
        </g>

        {/* Dashed section dividers */}
        <line x1="112" y1="36" x2="112" y2="112" stroke="#94a3b8" strokeWidth="0.9" strokeDasharray="3 3" />
        <line x1="208" y1="36" x2="208" y2="112" stroke="#94a3b8" strokeWidth="0.9" strokeDasharray="3 3" />

        {/* Outer sealed container */}
        <rect x="24" y="36" width="272" height="76" rx="26" fill={`url(#${uid}-f)`} stroke={`url(#${uid}-g)`} strokeWidth="2.2" />
        {/* Porous wick layers (top & bottom walls) */}
        <rect x="38" y="42" width="244" height="10" rx="5" fill="#cbd5e1" fillOpacity="0.55" stroke="#64748b" strokeWidth="0.9" strokeDasharray="3 3" />
        <rect x="38" y="96" width="244" height="10" rx="5" fill="#cbd5e1" fillOpacity="0.55" stroke="#64748b" strokeWidth="0.9" strokeDasharray="3 3" />

        {/* Vapor core streamline (L->R) & liquid wick return (R->L) */}
        <use href={`#${pVapor}`} stroke={`url(#${uid}-g)`} strokeWidth="2.4" strokeDasharray="8 6" fill="none" className="hp-flow-fwd" />
        <use href={`#${pTop}`} stroke="#0284c7" strokeWidth="1.4" strokeDasharray="4 6" fill="none" className="hp-flow-fwd" />
        <use href={`#${pBot}`} stroke="#0284c7" strokeWidth="1.4" strokeDasharray="4 6" fill="none" className="hp-flow-fwd" />

        <circle r="3.4" fill="#ea580c">
          <animateMotion dur="2.4s" repeatCount="indefinite"><mpath href={`#${pVapor}`} /></animateMotion>
        </circle>
        <circle r="3" fill="#4f46e5">
          <animateMotion dur="2.4s" begin="1.2s" repeatCount="indefinite"><mpath href={`#${pVapor}`} /></animateMotion>
        </circle>
        <circle r="2.3" fill="#0284c7">
          <animateMotion dur="3.4s" repeatCount="indefinite"><mpath href={`#${pTop}`} /></animateMotion>
        </circle>
        <circle r="2.3" fill="#0284c7">
          <animateMotion dur="3.4s" begin="1.7s" repeatCount="indefinite"><mpath href={`#${pBot}`} /></animateMotion>
        </circle>

        <text x="160" y="69" fontSize="8" fontFamily="monospace" fill="#334155" fontWeight="700" textAnchor="middle">VAPOR FLOW →</text>
        <text x="160" y="142" fontSize="8" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="middle">← LIQUID RETURN INSIDE POROUS WICK (CAPILLARY)</text>
      </svg>
    );
  }

  if (id === 'ts') {
    const pVap = `${uid}-ts-v`;
    const pFilmL = `${uid}-ts-fl`;
    const pFilmR = `${uid}-ts-fr`;
    return (
      <svg viewBox="0 0 320 148" className="h-full w-full" role="img" aria-label="Two-Phase Closed Thermosyphon schematic">
        <defs>
          <linearGradient id={`${uid}-g`} x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <path id={pVap} d="M 160 112 V 26" />
          <path id={pFilmL} d="M 134 28 V 100" />
          <path id={pFilmR} d="M 186 28 V 100" />
        </defs>

        {/* Left Labels */}
        <text x="108" y="34" fontSize="9" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="end">CONDENSER</text>
        <text x="108" y="46" fontSize="8" fontFamily="monospace" fill="#64748b" textAnchor="end">Q_out · Film ↓</text>
        <text x="108" y="76" fontSize="8" fontFamily="monospace" fill="#475569" fontWeight="700" textAnchor="end">ADIABATIC</text>
        <text x="108" y="110" fontSize="9" fontFamily="monospace" fill="#c2410c" fontWeight="700" textAnchor="end">EVAPORATOR</text>
        <text x="108" y="122" fontSize="8" fontFamily="monospace" fill="#64748b" textAnchor="end">Q_in · Pool Boiling</text>

        {/* Q_out arrows top-right & Q_in arrows bottom-right */}
        <g stroke="#0284c7" strokeWidth="1.6" strokeLinecap="round" fill="none">
          <path d="M198 30 h14 m-3.5 -3 l3.5 3 l-3.5 3" />
          <path d="M198 44 h14 m-3.5 -3 l3.5 3 l-3.5 3" />
        </g>
        <text x="220" y="40" fontSize="8.5" fontFamily="monospace" fill="#0369a1" fontWeight="700">Q_out</text>

        <g stroke="#ea580c" strokeWidth="1.6" strokeLinecap="round" fill="none">
          <path d="M212 106 h-14 m3.5 -3 l-3.5 3 l3.5 3" />
          <path d="M212 120 h-14 m3.5 -3 l-3.5 3 l3.5 3" />
        </g>
        <text x="220" y="116" fontSize="8.5" fontFamily="monospace" fill="#c2410c" fontWeight="700">Q_in</text>

        {/* Gravity Vector */}
        <g stroke="#475569" strokeWidth="1.6" fill="none">
          <path d="M284 36 V116 m-4.5 -5.5 l4.5 5.5 l4.5 -5.5" />
        </g>
        <text x="284" y="26" fontSize="9.5" fontFamily="monospace" fill="#334155" fontWeight="700" textAnchor="middle">g ↓</text>

        {/* Wickless closed vertical tube */}
        <rect x="126" y="12" width="68" height="124" rx="26" fill="#f8fafc" stroke={`url(#${uid}-g)`} strokeWidth="2.3" />
        {/* Bottom boiling liquid pool */}
        <path d="M 128 98 Q 160 93 192 98 V 110 A 24 24 0 0 1 168 134 H 152 A 24 24 0 0 1 128 110 Z" fill="#f97316" fillOpacity="0.26" />

        {/* Central rising vapor & wall falling condensate films */}
        <use href={`#${pVap}`} stroke={`url(#${uid}-g)`} strokeWidth="2.4" strokeDasharray="7 5" fill="none" className="hp-flow-fwd" />
        <use href={`#${pFilmL}`} stroke="#0284c7" strokeWidth="1.8" strokeDasharray="4 5" fill="none" className="hp-flow-fwd" />
        <use href={`#${pFilmR}`} stroke="#0284c7" strokeWidth="1.8" strokeDasharray="4 5" fill="none" className="hp-flow-fwd" />

        <circle r="3.4" fill="#ea580c">
          <animateMotion dur="2s" repeatCount="indefinite"><mpath href={`#${pVap}`} /></animateMotion>
        </circle>
        <circle r="2.8" fill="#f97316">
          <animateMotion dur="2s" begin="1s" repeatCount="indefinite"><mpath href={`#${pVap}`} /></animateMotion>
        </circle>
        <circle r="2.4" fill="#0284c7">
          <animateMotion dur="2.5s" repeatCount="indefinite"><mpath href={`#${pFilmL}`} /></animateMotion>
        </circle>
        <circle r="2.4" fill="#0284c7">
          <animateMotion dur="2.5s" begin="1.25s" repeatCount="indefinite"><mpath href={`#${pFilmR}`} /></animateMotion>
        </circle>
      </svg>
    );
  }

  if (id === 'lhp') {
    const pVap = `${uid}-lhp-v`;
    const pLiq = `${uid}-lhp-l`;
    return (
      <svg viewBox="0 0 320 148" className="h-full w-full" role="img" aria-label="Loop Heat Pipe schematic">
        <defs>
          <path id={pVap} d="M 116 56 H 164 C 180 56 186 42 204 42 H 224" />
          <path id={pLiq} d="M 224 96 H 184 C 164 96 156 112 138 112 H 42 V 96" />
        </defs>

        {/* Q_in arrows into Evaporator */}
        <g stroke="#ea580c" strokeWidth="1.5" strokeLinecap="round" fill="none">
          <path d="M74 22 v13 m-3 -3 l3 3 l3 -3" />
          <path d="M90 22 v13 m-3 -3 l3 3 l3 -3" />
          <path d="M106 22 v13 m-3 -3 l3 3 l3 -3" />
        </g>
        <text x="90" y="16" fontSize="8.5" fontFamily="monospace" fill="#c2410c" fontWeight="700" textAnchor="middle">Q_in</text>

        {/* Q_out arrows leaving Condenser */}
        <g stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" fill="none">
          <path d="M242 24 v-12 m-3 3 l3 -3 l3 3" />
          <path d="M262 24 v-12 m-3 3 l3 -3 l3 3" />
          <path d="M282 24 v-12 m-3 3 l3 -3 l3 3" />
        </g>

        {/* Compensation Chamber (CC) + Primary Wick Evaporator */}
        <rect x="20" y="40" width="44" height="56" rx="9" fill="#6366f1" fillOpacity="0.15" stroke="#4f46e5" strokeWidth="1.9" />
        <text x="42" y="65" fontSize="9.5" fontFamily="monospace" fill="#4338ca" fontWeight="700" textAnchor="middle">CC</text>
        <text x="42" y="77" fontSize="6.8" fontFamily="monospace" fill="#4338ca" textAnchor="middle">2-Phase</text>

        <rect x="64" y="40" width="52" height="56" rx="9" fill="#f97316" fillOpacity="0.18" stroke="#ea580c" strokeWidth="2.1" />
        {/* Fine-pore primary wick graphic inside evaporator */}
        <rect x="69" y="46" width="42" height="44" rx="5" fill="#fed7aa" fillOpacity="0.45" stroke="#ea580c" strokeWidth="0.9" strokeDasharray="2 2" />
        <text x="90" y="65" fontSize="8.5" fontFamily="monospace" fill="#9a3412" fontWeight="700" textAnchor="middle">EVAP</text>
        <text x="90" y="77" fontSize="7" fontFamily="monospace" fill="#c2410c" textAnchor="middle">Fine Wick</text>

        {/* Remote Condenser */}
        <rect x="224" y="28" width="76" height="80" rx="11" fill="#0284c7" fillOpacity="0.14" stroke="#0284c7" strokeWidth="2.1" />
        <path d="M236 42 H288 L236 58 H288 L236 74 H288 L236 90 H288" fill="none" stroke="#0284c7" strokeWidth="1.5" strokeOpacity="0.7" />
        <text x="262" y="122" fontSize="8.5" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="middle">CONDENSER (Q_out)</text>

        {/* Smooth Vapor & Liquid Transport Lines */}
        <use href={`#${pVap}`} fill="none" stroke="#ea580c" strokeWidth="7" strokeOpacity="0.14" strokeLinecap="round" />
        <use href={`#${pVap}`} fill="none" stroke="#ea580c" strokeWidth="2.3" strokeDasharray="7 5" className="hp-flow-fwd" />
        <use href={`#${pLiq}`} fill="none" stroke="#0284c7" strokeWidth="7" strokeOpacity="0.14" strokeLinecap="round" />
        <use href={`#${pLiq}`} fill="none" stroke="#0284c7" strokeWidth="2.2" strokeDasharray="7 5" className="hp-flow-fwd" />

        <text x="172" y="34" fontSize="8" fontFamily="monospace" fill="#c2410c" fontWeight="700" textAnchor="middle">VAPOR LINE →</text>
        <text x="148" y="130" fontSize="8" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="middle">← LIQUID RETURN TO CC</text>

        <circle r="3.2" fill="#ea580c">
          <animateMotion dur="2.2s" repeatCount="indefinite"><mpath href={`#${pVap}`} /></animateMotion>
        </circle>
        <circle r="2.7" fill="#f97316">
          <animateMotion dur="2.2s" begin="1.1s" repeatCount="indefinite"><mpath href={`#${pVap}`} /></animateMotion>
        </circle>
        <circle r="3" fill="#0284c7">
          <animateMotion dur="2.8s" repeatCount="indefinite"><mpath href={`#${pLiq}`} /></animateMotion>
        </circle>
        <circle r="2.5" fill="#0ea5e9">
          <animateMotion dur="2.8s" begin="1.4s" repeatCount="indefinite"><mpath href={`#${pLiq}`} /></animateMotion>
        </circle>
      </svg>
    );
  }

  if (id === 'lts') {
    const pRiser = `${uid}-lts-r`;
    const pDown = `${uid}-lts-d`;
    return (
      <svg viewBox="0 0 320 148" className="h-full w-full" role="img" aria-label="Loop Thermosyphon schematic">
        <defs>
          <path id={pRiser} d="M 74 88 V 44 C 74 33 82 28 96 28 H 196" />
          <path id={pDown} d="M 234 54 V 98 C 234 109 226 114 212 114 H 116" />
        </defs>

        {/* Gravity Vector */}
        <g stroke="#475569" strokeWidth="1.5" fill="none">
          <path d="M294 38 V106 m-4 -5 l4 5 l4 -5" />
        </g>
        <text x="294" y="28" fontSize="9.5" fontFamily="monospace" fill="#334155" fontWeight="700" textAnchor="middle">g ↓</text>

        {/* Elevation indicator Δh */}
        <line x1="158" y1="36" x2="158" y2="106" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
        <text x="158" y="75" fontSize="8.5" fontFamily="monospace" fill="#64748b" fontWeight="700" textAnchor="middle">Δh &gt; 0</text>

        {/* Elevated Condenser (top-right) + Q_out */}
        <rect x="196" y="14" width="76" height="40" rx="9" fill="#0284c7" fillOpacity="0.16" stroke="#0284c7" strokeWidth="2.1" />
        <text x="234" y="33" fontSize="8.5" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="middle">CONDENSER</text>
        <text x="234" y="45" fontSize="7.5" fontFamily="monospace" fill="#0369a1" textAnchor="middle">Q_out ↑</text>

        {/* Lower Evaporator (bottom-left) + Q_in */}
        <rect x="34" y="88" width="82" height="42" rx="9" fill="#f97316" fillOpacity="0.18" stroke="#ea580c" strokeWidth="2.1" />
        <text x="75" y="107" fontSize="8.5" fontFamily="monospace" fill="#9a3412" fontWeight="700" textAnchor="middle">EVAPORATOR</text>
        <text x="75" y="119" fontSize="7.5" fontFamily="monospace" fill="#c2410c" textAnchor="middle">Q_in ↑</text>

        {/* Separate Vapor Riser & Liquid Downcomer */}
        <use href={`#${pRiser}`} fill="none" stroke="#ea580c" strokeWidth="7" strokeOpacity="0.14" strokeLinecap="round" />
        <use href={`#${pRiser}`} fill="none" stroke="#ea580c" strokeWidth="2.3" strokeDasharray="7 5" className="hp-flow-fwd" />
        <use href={`#${pDown}`} fill="none" stroke="#0284c7" strokeWidth="7" strokeOpacity="0.14" strokeLinecap="round" />
        <use href={`#${pDown}`} fill="none" stroke="#0284c7" strokeWidth="2.2" strokeDasharray="7 5" className="hp-flow-fwd" />

        <text x="128" y="19" fontSize="8" fontFamily="monospace" fill="#c2410c" fontWeight="700" textAnchor="middle">VAPOR RISER ↑</text>
        <text x="186" y="132" fontSize="8" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="middle">← LIQUID DOWNCOMER (g)</text>

        <circle r="3.2" fill="#ea580c">
          <animateMotion dur="2.2s" repeatCount="indefinite"><mpath href={`#${pRiser}`} /></animateMotion>
        </circle>
        <circle r="2.7" fill="#f97316">
          <animateMotion dur="2.2s" begin="1.1s" repeatCount="indefinite"><mpath href={`#${pRiser}`} /></animateMotion>
        </circle>
        <circle r="3" fill="#0284c7">
          <animateMotion dur="2.4s" repeatCount="indefinite"><mpath href={`#${pDown}`} /></animateMotion>
        </circle>
        <circle r="2.6" fill="#0ea5e9">
          <animateMotion dur="2.4s" begin="1.2s" repeatCount="indefinite"><mpath href={`#${pDown}`} /></animateMotion>
        </circle>
      </svg>
    );
  }

  if (id === 'php') {
    // 100% continuous non-intersecting Closed-Loop PHP (CLPHP) with ZERO text overlapping the serpentine bends!
    const pLoop = `${uid}-php-loop`;
    return (
      <svg viewBox="0 0 320 148" className="h-full w-full" role="img" aria-label="Closed-Loop Pulsating Heat Pipe schematic">
        <defs>
          <linearGradient id={`${uid}-g`} x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <path
            id={pLoop}
            d="M 56 96 V 48 A 19 19 0 0 1 94 48 V 96 A 19 19 0 0 0 132 96 V 48 A 19 19 0 0 1 170 48 V 96 A 19 19 0 0 0 208 96 V 48 A 19 19 0 0 1 246 48 V 96 C 246 116 238 119 220 119 H 82 C 64 119 56 116 56 96 Z"
          />
        </defs>

        {/* Clean top & bottom thermal labels strictly OUTSIDE the tube bends */}
        <text x="151" y="13" fontSize="8.5" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="middle">CONDENSER SECTION (Q_out ↑)</text>
        <text x="151" y="142" fontSize="8.5" fontFamily="monospace" fill="#c2410c" fontWeight="700" textAnchor="middle">EVAPORATOR SECTION (Q_in ↑) · LIQUID SLUGS / VAPOR PLUGS</text>

        {/* Soft thermal zone bands behind the bends */}
        <rect x="34" y="20" width="234" height="32" rx="8" fill="#0284c7" fillOpacity="0.1" stroke="#0284c7" strokeOpacity="0.35" strokeWidth="1" />
        <rect x="34" y="92" width="234" height="34" rx="8" fill="#f97316" fillOpacity="0.12" stroke="#ea580c" strokeOpacity="0.35" strokeWidth="1" />

        {/* Capillary tube outer wall + hollow bore + alternating liquid slugs/vapor plugs */}
        <use href={`#${pLoop}`} fill="none" stroke={`url(#${uid}-g)`} strokeWidth="7.5" strokeOpacity="0.22" strokeLinejoin="round" />
        <use href={`#${pLoop}`} fill="none" stroke="#ffffff" strokeWidth="4.2" strokeLinejoin="round" />
        <use
          href={`#${pLoop}`}
          fill="none"
          stroke={`url(#${uid}-g)`}
          strokeWidth="3.2"
          strokeDasharray="13 11"
          strokeLinecap="round"
          className="hp-oscillate"
        />

        {/* Slugs & vapor plugs strictly locked to the closed serpentine centerline */}
        <circle r="3" fill="#ea580c">
          <animateMotion dur="9s" repeatCount="indefinite"><mpath href={`#${pLoop}`} /></animateMotion>
        </circle>
        <circle r="3" fill="#0284c7">
          <animateMotion dur="9s" begin="-3s" repeatCount="indefinite"><mpath href={`#${pLoop}`} /></animateMotion>
        </circle>
        <circle r="3" fill="#4f46e5">
          <animateMotion dur="9s" begin="-6s" repeatCount="indefinite"><mpath href={`#${pLoop}`} /></animateMotion>
        </circle>

        {/* Capillary criterion badge on right */}
        <text x="292" y="69" fontSize="7.5" fontFamily="monospace" fill="#475569" fontWeight="700" textAnchor="middle">Bo ≤ 2</text>
        <text x="292" y="80" fontSize="6.8" fontFamily="monospace" fill="#64748b" textAnchor="middle">Capillary</text>
      </svg>
    );
  }

  // Vapor Chamber (VC) — complete closed 2D vapor spreading + perimeter/bottom sintered wick return!
  const pVapL = `${uid}-vc-vl`;
  const pVapR = `${uid}-vc-vr`;
  const pLiqL = `${uid}-vc-ll`;
  const pLiqR = `${uid}-vc-lr`;
  return (
    <svg viewBox="0 0 320 148" className="h-full w-full" role="img" aria-label="Vapor Chamber 2D planar schematic">
      <defs>
        <radialGradient id={`${uid}-rg`} cx="50%" cy="88%" r="68%">
          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.24" />
          <stop offset="48%" stopColor="#6366f1" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.16" />
        </radialGradient>
        <path id={pVapL} d="M 154 88 C 138 58 106 46 42 46" />
        <path id={pVapR} d="M 166 88 C 182 58 214 46 278 46" />
        <path id={pLiqL} d="M 38 46 V 93 H 148" />
        <path id={pLiqR} d="M 282 46 V 93 H 172" />
      </defs>

      <text x="160" y="13" fontSize="8.5" fontFamily="monospace" fill="#0369a1" fontWeight="700" textAnchor="middle">UNIFORM ISOTHERMAL CONDENSER SURFACE (Q_out ↑)</text>

      {/* Uniform top cooling arrows */}
      <g stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" fill="none">
        <path d="M56 32 V20 m-3 3 l3 -3 l3 3" />
        <path d="M108 32 V20 m-3 3 l3 -3 l3 3" />
        <path d="M160 32 V20 m-3 3 l3 -3 l3 3" />
        <path d="M212 32 V20 m-3 3 l3 -3 l3 3" />
        <path d="M264 32 V20 m-3 3 l3 -3 l3 3" />
      </g>

      {/* Planar chamber enclosure */}
      <rect x="26" y="36" width="268" height="64" rx="11" fill={`url(#${uid}-rg)`} stroke="#0284c7" strokeWidth="2.2" />
      {/* All-wall sintered wick (top, bottom, and side return bridges) */}
      <rect x="33" y="40" width="254" height="7" rx="3" fill="#94a3b8" fillOpacity="0.4" stroke="#64748b" strokeWidth="0.7" strokeDasharray="3 3" />
      <rect x="33" y="89" width="254" height="7" rx="3" fill="#94a3b8" fillOpacity="0.45" stroke="#64748b" strokeWidth="0.7" strokeDasharray="3 3" />
      <rect x="33" y="47" width="8" height="42" rx="2" fill="#94a3b8" fillOpacity="0.38" />
      <rect x="279" y="47" width="8" height="42" rx="2" fill="#94a3b8" fillOpacity="0.38" />

      {/* Concentrated hotspot heat source */}
      <rect x="122" y="100" width="76" height="21" rx="5" fill="#ea580c" fillOpacity="0.2" stroke="#ea580c" strokeWidth="1.8" />
      <text x="160" y="113.5" fontSize="8.2" fontFamily="monospace" fill="#9a3412" fontWeight="700" textAnchor="middle">HOTSPOT Q_in</text>

      {/* 2D vapor spreading streamlines + closed wick condensate return */}
      <use href={`#${pVapL}`} fill="none" stroke="#ea580c" strokeWidth="2.2" strokeDasharray="7 5" className="hp-flow-fwd" />
      <use href={`#${pVapR}`} fill="none" stroke="#ea580c" strokeWidth="2.2" strokeDasharray="7 5" className="hp-flow-fwd" />
      <use href={`#${pLiqL}`} fill="none" stroke="#0284c7" strokeWidth="1.6" strokeDasharray="4 5" className="hp-flow-fwd" />
      <use href={`#${pLiqR}`} fill="none" stroke="#0284c7" strokeWidth="1.6" strokeDasharray="4 5" className="hp-flow-fwd" />

      <circle r="3.1" fill="#ea580c">
        <animateMotion dur="2s" repeatCount="indefinite"><mpath href={`#${pVapL}`} /></animateMotion>
      </circle>
      <circle r="3.1" fill="#ea580c">
        <animateMotion dur="2s" repeatCount="indefinite"><mpath href={`#${pVapR}`} /></animateMotion>
      </circle>
      <circle r="2.3" fill="#0284c7">
        <animateMotion dur="3.2s" repeatCount="indefinite"><mpath href={`#${pLiqL}`} /></animateMotion>
      </circle>
      <circle r="2.3" fill="#0284c7">
        <animateMotion dur="3.2s" repeatCount="indefinite"><mpath href={`#${pLiqR}`} /></animateMotion>
      </circle>

      <text x="160" y="140" fontSize="8" fontFamily="monospace" fill="#475569" fontWeight="700" textAnchor="middle">
        2D VAPOR EXPANSION + RADIAL SINTERED WICK RETURN
      </text>
    </svg>
  );
}

export function MultiHeatPipeShowcase() {
  const { lang } = useLanguage();
  const isTh = lang === 'th';
  const [selected, setSelected] = useState<TechKey>('hp');

  const active = HEAT_PIPE_TECHNOLOGIES.find((p) => p.id === selected) || HEAT_PIPE_TECHNOLOGIES[0];

  const antiGravityBadge =
    active.antiGravity === 'yes'
      ? { icon: CheckCircle2, cls: 'bg-emerald-50 text-emerald-800 border-emerald-200', label: isTh ? 'ต้านแรงโน้มถ่วงได้' : 'Anti-Gravity Capable' }
      : active.antiGravity === 'conditional'
      ? { icon: AlertCircle, cls: 'bg-amber-50 text-amber-800 border-amber-200', label: isTh ? 'ได้ตามเงื่อนไข (จำนวนโค้ง/ภาระความร้อน)' : 'Conditional Anti-Gravity' }
      : { icon: XCircle, cls: 'bg-slate-100 text-slate-700 border-slate-200', label: isTh ? 'ต้องอาศัยแรงโน้มถ่วง (ส่วนระเหยอยู่ล่าง)' : 'Gravity-Assisted Only' };

  const AgIcon = antiGravityBadge.icon;

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-md shadow-sky-900/5">
      {/* Top Bar: Legend + Compact 6-Technology Pill Tabs (zero scroll hunting on mobile!) */}
      <div className="border-b border-slate-200/80 bg-gradient-to-r from-sky-50/80 via-white to-orange-50/50 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white shadow-xs">
              <Layers className="h-4 w-4" />
            </span>
            <div>
              <div className="font-mono-tech text-xs font-bold uppercase tracking-wider text-sky-800">
                {isTh ? 'แผนภาพจำลองการไหล 6 เทคโนโลยีหลัก' : 'INTERACTIVE TWO-PHASE LAB VIEWER · 6 ARCHITECTURES'}
              </div>
              <div className="text-xs text-slate-500">
                {isTh
                  ? 'แตะเลือกประเภทท่อความร้อนเพื่อดูแผนภาพและสเปกทางวิศวกรรมทันที'
                  : 'Select any architecture below to inspect its verified two-phase cycle and thermal limits'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 font-mono-tech text-[11px] font-semibold text-slate-600">
            <span className="inline-flex items-center gap-1 text-orange-600">
              <Flame className="h-3.5 w-3.5" /> {isTh ? 'ไอ (Q_in)' : 'Vapor (Q_in)'}
            </span>
            <span className="h-1.5 w-10 rounded-full thermal-bar" />
            <span className="inline-flex items-center gap-1 text-sky-600">
              {isTh ? 'ของเหลว (Q_out)' : 'Liquid (Q_out)'} <Snowflake className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>

        {/* Crisp 6-Tab Selector — always visible directly above the viewer, zero text truncation! */}
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {HEAT_PIPE_TECHNOLOGIES.map((tech) => {
            const isActive = tech.id === selected;
            return (
              <button
                key={tech.id}
                type="button"
                onClick={() => setSelected(tech.id)}
                aria-pressed={isActive}
                className={`flex min-h-[52px] cursor-pointer flex-col items-center justify-center rounded-xl border px-2 py-2 text-center transition-all ${
                  isActive
                    ? 'border-sky-600 bg-sky-600 text-white shadow-sm shadow-sky-600/25'
                    : 'border-slate-200/90 bg-white text-slate-700 hover:border-sky-400 hover:bg-sky-50/50'
                }`}
              >
                <span className={`font-mono-tech text-xs font-bold tracking-wider ${isActive ? 'text-white' : 'text-sky-700'}`}>
                  {tech.abbr}
                </span>
                <span className={`mt-0.5 text-[11px] font-medium leading-tight ${isActive ? 'text-sky-100' : 'text-slate-600'}`}>
                  {isTh ? tech.shortTh : tech.shortEn}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Live Stage: Large Physics Schematic + Complete Technical Specification */}
      <div className="grid items-center gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:gap-8">
        {/* Large Crystal-Clear SVG Schematic */}
        <div className="lg:col-span-6">
          <div className="flex h-[210px] w-full items-center justify-center rounded-2xl border border-slate-200/90 bg-slate-50/60 p-3 sm:h-[260px] sm:p-4">
            <TechDiagram id={active.id} />
          </div>
        </div>

        {/* Accurate Engineering Specification Panel */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-wider text-white">
              {active.code}
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-sky-800">
              <Gauge className="h-3.5 w-3.5" />
              {isTh ? active.drivingForceTh : active.drivingForceEn}
            </span>
            <span className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${antiGravityBadge.cls}`}>
              <AgIcon className="h-3.5 w-3.5 shrink-0" />
              {antiGravityBadge.label}
            </span>
          </div>

          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900">
            {isTh ? `${active.nameTh} (${active.nameEn})` : `${active.nameEn} (${active.abbr})`}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {isTh ? active.descTh : active.descEn}
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-xs">
              <div className="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {isTh ? 'โครงสร้างภายใน' : 'INTERNAL STRUCTURE'}
              </div>
              <div className="mt-1 font-medium leading-relaxed text-slate-800">
                {isTh ? active.wickTh : active.wickEn}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-xs">
              <div className="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {isTh ? 'เงื่อนไขแรงโน้มถ่วง / มุมวาง' : 'GRAVITY & ORIENTATION'}
              </div>
              <div className="mt-1 font-medium leading-relaxed text-slate-800">
                {isTh ? active.antiGravityTh : active.antiGravityEn}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-xs">
              <div className="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {isTh ? 'ขีดจำกัดทางความร้อนหลัก' : 'KEY THERMAL LIMITS'}
              </div>
              <div className="mt-1 font-medium leading-relaxed text-slate-800">
                {isTh ? active.limitTh : active.limitEn}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-xs">
              <div className="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {isTh ? 'ระยะส่งถ่ายความร้อนทั่วไป' : 'TYPICAL TRANSPORT DISTANCE'}
              </div>
              <div className="mt-1 font-mono-tech text-sm font-bold text-sky-800">
                {isTh ? active.distanceTh : active.distanceEn}
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-xl border border-orange-200/70 bg-orange-50/50 p-3.5 text-xs text-slate-800">
            <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
            <span>
              <strong className="text-slate-900">{isTh ? 'การประยุกต์ใช้งานจริง:' : 'Key Applications:'}</strong>{' '}
              {isTh ? active.appsTh : active.appsEn}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

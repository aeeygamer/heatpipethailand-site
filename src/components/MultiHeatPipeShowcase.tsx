'use client';

import React, { useId, useState } from 'react';
import { Flame, Snowflake, Cpu, Layers, Gauge, CheckCircle2, XCircle, AlertCircle, Sparkles } from 'lucide-react';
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
  orientationEn: string;
  orientationTh: string;
  benefitEn: string;
  benefitTh: string;
  descEn: string;
  descTh: string;
  appsEn: string;
  appsTh: string;
}

// Terminology verified against standard heat pipe textbooks (Faghri; Reay, Kew & McGlen),
// IHPC&S classifications, and Thai mechanical engineering conventions (CMU Heat Pipe Lab / ThaiJO).
export const HEAT_PIPE_TECHNOLOGIES: HeatPipeTechSpec[] = [
  {
    id: 'hp',
    abbr: 'HP',
    code: '01 · HP',
    nameEn: 'Conventional Heat Pipe',
    nameTh: 'ท่อความร้อนแบบทั่วไป',
    shortEn: 'Heat Pipe',
    shortTh: 'ท่อความร้อน',
    drivingForceEn: 'Capillary Force (Wick Structure)',
    drivingForceTh: 'แรงแคปิลลารีผ่านโครงสร้างวัสดุพรุน (Wick)',
    wickEn: 'Internal porous wick structure (sintered powder, wire screen mesh, or axial grooves)',
    wickTh: 'โครงสร้างวัสดุพรุนภายในท่อ (ผงโลหะซินเตอร์ ตะแกรงลวด หรือร่องตามแนวแกน)',
    wickRequired: 'yes',
    antiGravity: 'yes',
    orientationEn: 'Capable of operating in any orientation, including against gravity',
    orientationTh: 'ทำงานได้หลายมุมเอียง รวมถึงการทำงานต้านแรงโน้มถ่วง',
    benefitEn: 'Compact, versatile, and reliable passive heat transfer without moving parts',
    benefitTh: 'กะทัดรัด ใช้งานได้หลากหลาย และถ่ายเทความร้อนได้เสถียรโดยไม่ใช้พลังงานภายนอก',
    descEn:
      'A sealed, evacuated container lined internally with a porous wick structure saturated with working fluid. Heat applied at the evaporator section vaporizes the working fluid; vapor flows through the adiabatic core to the condenser section, releases latent heat of vaporization, and returns as liquid through the wick structure by capillary action.',
    descTh:
      'ภาชนะปิดสุญญากาศที่บุผนังด้านในด้วยโครงสร้างวัสดุพรุน (Wick structure) ซึ่งอิ่มตัวด้วยสารทำงาน เมื่อรับความร้อนที่ส่วนทำระเหย สารทำงานจะดูดซับความร้อนแฝงของการกลายเป็นไอและไหลผ่านส่วนกันความร้อนไปยังส่วนควบแน่นเพื่อคายความร้อนออก จากนั้นของเหลวจะไหลกลับสู่ส่วนทำระเหยตามโครงสร้างวัสดุพรุนด้วยแรงแคปิลลารี',
    appsEn: 'Computers and servers, LED lighting, aerospace thermal control, and compact heat exchangers',
    appsTh: 'ระบายความร้อนคอมพิวเตอร์และเซิร์ฟเวอร์ โคมไฟ LED ระบบควบคุมอุณหภูมิอวกาศ และเครื่องแลกเปลี่ยนความร้อน',
  },
  {
    id: 'ts',
    abbr: 'TS',
    code: '02 · TPCT / TS',
    nameEn: 'Two-Phase Closed Thermosyphon',
    nameTh: 'เทอร์โมไซฟอนแบบปิดสองสถานะ',
    shortEn: 'Thermosyphon',
    shortTh: 'เทอร์โมไซฟอน',
    drivingForceEn: 'Gravity and Buoyancy (Wickless)',
    drivingForceTh: 'แรงโน้มถ่วงและแรงลอยตัว (ไม่มีโครงสร้างวัสดุพรุน)',
    wickEn: 'Wickless sealed tube (smooth or internally grooved wall)',
    wickTh: 'ท่อปิดไร้โครงสร้างวัสดุพรุน (ผนังท่อเรียบหรือเซาะร่องภายใน)',
    wickRequired: 'no',
    antiGravity: 'no',
    orientationEn: 'Gravity-assisted — evaporator section must be located below the condenser section',
    orientationTh: 'อาศัยแรงโน้มถ่วง — ส่วนทำระเหยต้องอยู่ต่ำกว่าส่วนควบแน่น',
    benefitEn: 'Simple construction, cost-effective, and high heat transfer capacity',
    benefitTh: 'โครงสร้างเรียบง่าย ต้นทุนคุ้มค่า และมีสมรรถนะการถ่ายเทความร้อนสูง',
    descEn:
      'A wickless, gravity-assisted two-phase closed tube. Working fluid boils in the liquid pool at the lower evaporator section; vapor rises upward through the central vapor space to the upper condenser section, condenses on the cooled inner wall, and drains back down as a liquid film under gravity.',
    descTh:
      'ท่อปิดสองสถานะแบบไม่มีโครงสร้างวัสดุพรุน อาศัยแรงโน้มถ่วงในการหมุนเวียนสารทำงาน โดยสารทำงานในส่วนทำระเหยด้านล่างจะเดือดกลายเป็นไอลอยขึ้นสู่ส่วนควบแน่นด้านบน คายความร้อนและกลั่นตัวเป็นฟิล์มของเหลวไหลกลับลงตามผนังท่อด้านในสู่ส่วนทำระเหย',
    appsEn: 'Industrial waste-heat recovery, HVAC heat-pipe heat exchangers, solar collectors, and thermal energy systems',
    appsTh: 'การนำความร้อนทิ้งกลับมาใช้ในอุตสาหกรรม เครื่องแลกเปลี่ยนความร้อนในระบบปรับอากาศ HVAC และแผงรับความร้อนแสงอาทิตย์',
  },
  {
    id: 'lhp',
    abbr: 'LHP',
    code: '03 · LHP',
    nameEn: 'Loop Heat Pipe',
    nameTh: 'ท่อความร้อนแบบวงรอบ',
    shortEn: 'Loop Heat Pipe',
    shortTh: 'ท่อแบบวงรอบ',
    drivingForceEn: 'Capillary Force (Fine-Pore Evaporator Wick)',
    drivingForceTh: 'แรงแคปิลลารีความดันสูง (วัสดุพรุนละเอียดในส่วนทำระเหย)',
    wickEn: 'Fine-pore primary wick localized in the evaporator, coupled with a Compensation Chamber (CC)',
    wickTh: 'โครงสร้างวัสดุพรุนละเอียดเฉพาะในส่วนทำระเหย เชื่อมต่อกับห้องชดเชยปริมาตร (Compensation Chamber)',
    wickRequired: 'partial',
    antiGravity: 'yes',
    orientationEn: 'Long-distance, flexible routing, and anti-gravity capable',
    orientationTh: 'ส่งถ่ายความร้อนระยะไกล เดินท่อได้ยืดหยุ่น และทำงานต้านแรงโน้มถ่วงได้ดีเยี่ยม',
    benefitEn: 'Passive long-distance heat transport with low pressure drop in separate vapor and liquid lines',
    benefitTh: 'ส่งถ่ายความร้อนระยะไกลโดยไม่ใช้ปั๊ม ลดความดันตกด้วยการแยกท่อไอและท่อของเหลวออกจากกัน',
    descEn:
      'A unidirectional two-phase closed loop with separate smooth-walled vapor and liquid transport lines. A fine-pore wick localized inside the evaporator generates high capillary pressure, while the integrally coupled Compensation Chamber (CC) regulates working fluid inventory and operating stability.',
    descTh:
      'ท่อความร้อนแบบวงรอบทิศทางเดียวที่แยกท่อส่งไอ (Vapor line) และท่อส่งของเหลวกลับ (Liquid line) ผนังเรียบออกจากกันอย่างสมบูรณ์ ใช้โครงสร้างวัสดุพรุนละเอียดเฉพาะในส่วนทำระเหยคู่กับห้องชดเชยปริมาตร (Compensation Chamber) เพื่อรักษาสมดุลสารทำงานและเสถียรภาพของระบบ',
    appsEn: 'Satellites and spacecraft thermal control, avionics, and remote high-power electronics cooling',
    appsTh: 'ดาวเทียมและระบบควบคุมอุณหภูมิยานอวกาศ อากาศยาน และระบบระบายความร้อนอิเล็กทรอนิกส์ระยะไกล',
  },
  {
    id: 'lts',
    abbr: 'LTS',
    code: '04 · LTS',
    nameEn: 'Loop Thermosyphon',
    nameTh: 'เทอร์โมไซฟอนแบบวงรอบ',
    shortEn: 'Loop Thermosyphon',
    shortTh: 'เทอร์โมไซฟอนวงรอบ',
    drivingForceEn: 'Gravity Natural Circulation (Wickless Loop)',
    drivingForceTh: 'การหมุนเวียนตามธรรมชาติด้วยแรงโน้มถ่วง (วงรอบไร้วัสดุพรุน)',
    wickEn: 'Wickless closed loop with separate vapor riser and liquid downcomer',
    wickTh: 'วงรอบปิดไร้โครงสร้างวัสดุพรุน แยกท่อไอขาขึ้น (Vapor riser) และท่อของเหลวขาลง (Liquid downcomer)',
    wickRequired: 'no',
    antiGravity: 'no',
    orientationEn: 'Gravity-assisted — condenser section elevated above the evaporator section',
    orientationTh: 'อาศัยแรงโน้มถ่วง — ส่วนควบแน่นติดตั้งในระดับสูงกว่าส่วนทำระเหย',
    benefitEn: 'High heat transfer capacity without counter-current vapor–liquid flow interaction',
    benefitTh: 'ถ่ายเทความร้อนได้สูงและขจัดปัญหาการไหลสวนทางกันระหว่างไอกับของเหลว',
    descEn:
      'A gravity-driven two-phase closed loop that separates the upward vapor riser from the downward liquid downcomer. Eliminating counter-current vapor–liquid shear enables high heat transfer capacity and flexible layout between heat source and heat sink.',
    descTh:
      'เทอร์โมไซฟอนแบบวงรอบที่แยกท่อไอขาขึ้นและท่อของเหลวขาลงออกจากกันอย่างชัดเจน ช่วยขจัดแรงเฉือนจากการไหลสวนทางกันระหว่างไอกับของเหลว ทำให้รองรับภาระความร้อนสูงและจัดวางตำแหน่งส่วนทำระเหยกับส่วนควบแน่นได้ยืดหยุ่นขึ้น',
    appsEn: 'High-power server racks, power electronics cabinets, solar thermal loops, and industrial waste-heat recovery',
    appsTh: 'ตู้เซิร์ฟเวอร์กำลังสูง ตู้ควบคุมอิเล็กทรอนิกส์กำลัง ระบบความร้อนแสงอาทิตย์ และกู้คืนความร้อนอุตสาหกรรม',
  },
  {
    id: 'php',
    abbr: 'PHP',
    code: '05 · PHP / OHP',
    nameEn: 'Pulsating (Oscillating) Heat Pipe',
    nameTh: 'ท่อความร้อนแบบสั่น',
    shortEn: 'Pulsating HP',
    shortTh: 'ท่อความร้อนแบบสั่น',
    drivingForceEn: 'Thermally Driven Pressure Oscillations',
    drivingForceTh: 'การสั่นและหมุนเวียนจากความต่างความดันไอ–ของเหลว',
    wickEn: 'Wickless meandering capillary tube containing alternating liquid slugs and vapor plugs',
    wickTh: 'ท่อคาปิลลารีขดไปมาแบบไม่มีโครงสร้างวัสดุพรุน เกิดก้อนของเหลว (Liquid slugs) สลับฟองไอ (Vapor plugs)',
    wickRequired: 'no',
    antiGravity: 'conditional',
    orientationEn: 'Orientation-flexible depending on loop design and operating heat load',
    orientationTh: 'มีความยืดหยุ่นต่อมุมวางและดัดขึ้นรูปได้ตามการออกแบบวงรอบและภาระความร้อน',
    benefitEn: 'Simple wickless structure, lightweight geometry, and rapid thermal response',
    benefitTh: 'โครงสร้างเรียบง่ายไม่มีวัสดุพรุน น้ำหนักเบา ดัดเข้ารูปชิ้นงานได้ และตอบสนองทางความร้อนรวดเร็ว',
    descEn:
      'A wickless meandering closed-loop capillary tube partially filled with working fluid that naturally forms alternating liquid slugs and vapor plugs. Heating at the evaporator section and cooling at the condenser section induce self-sustaining pressure oscillations and circulation that transport both sensible and latent heat.',
    descTh:
      'ท่อคาปิลลารีขนาดเล็กขดไปมาเป็นวงรอบปิดแบบไม่มีโครงสร้างวัสดุพรุน บรรจุสารทำงานบางส่วนจนแรงตึงผิวทำให้เกิดก้อนของเหลว (Liquid slugs) สลับกับฟองไอ (Vapor plugs) เมื่อรับความร้อนที่ส่วนทำระเหยและระบายความร้อนที่ส่วนควบแน่น จะเกิดความต่างความดันผลักให้ก้อนของเหลวและฟองไอสั่นและหมุนเวียน ถ่ายเททั้งความร้อนสัมผัสและความร้อนแฝง',
    appsEn: 'EV battery thermal management, power electronics modules, aerospace radiators, and flat heat spreaders',
    appsTh: 'ระบบจัดการความร้อนแบตเตอรี่รถ EV โมดูลอิเล็กทรอนิกส์กำลัง แผงระบายความร้อนอวกาศ และแผงกระจายความร้อน',
  },
  {
    id: 'vc',
    abbr: 'VC',
    code: '06 · VC',
    nameEn: 'Vapor Chamber (Flat-Plate Heat Pipe)',
    nameTh: 'เวเปอร์แชมเบอร์ (ท่อความร้อนแบบแผ่นเรียบ)',
    shortEn: 'Vapor Chamber',
    shortTh: 'เวเปอร์แชมเบอร์',
    drivingForceEn: '2D Vapor Spreading and Capillary Return',
    drivingForceTh: 'การกระจายไอสองมิติและแรงแคปิลลารีผ่านโครงสร้างวัสดุพรุน',
    wickEn: 'Planar porous wick lining internal surfaces with structural support columns',
    wickTh: 'โครงสร้างวัสดุพรุนแผ่นเรียบบุผนังภายในพร้อมเสาค้ำยันโครงสร้าง',
    wickRequired: 'yes',
    antiGravity: 'yes',
    orientationEn: 'Orientation-independent thin planar two-phase heat spreader',
    orientationTh: 'ทำงานได้ทุกมุมวาง รูปทรงแผ่นบาง ช่วยกระจายความร้อนสองมิติได้สม่ำเสมอ',
    benefitEn: 'Spreads concentrated hotspots into a nearly uniform isothermal condensing surface',
    benefitTh: 'กระจายความร้อนจากจุดความร้อนเข้มข้นเฉพาะจุดให้สม่ำเสมอทั่วทั้งพื้นผิวระบายความร้อน',
    descEn:
      'A flat-plate two-phase heat pipe designed for two-dimensional heat spreading. Vapor generated above a concentrated heat source expands across the evacuated internal cavity, condenses uniformly along the cooled condensing plate, and returns radially to the evaporator through the sintered wick structure.',
    descTh:
      'ท่อความร้อนแบบแผ่นเรียบที่ออกแบบมาเพื่อการกระจายความร้อนแบบสองมิติ (Two-dimensional heat spreading) ไอที่ระเหยเหนือแหล่งความร้อนเฉพาะจุดจะขยายตัวเต็มโพรงสุญญากาศ คายความร้อนและควบแน่นสม่ำเสมอทั่วแผ่นด้านบน แล้วไหลกลับสู่บริเวณรับความร้อนผ่านโครงสร้างวัสดุพรุน',
    appsEn: 'AI and GPU processors, smartphones and ultrathin laptops, high-power LEDs, laser diodes, and 5G telecom hardware',
    appsTh: 'ชิปประมวลผล AI/GPU สมาร์ตโฟนและโน้ตบุ๊กบางเฉียบ หลอด LED กำลังสูง เลเซอร์ และอุปกรณ์สื่อสาร 5G',
  },
];

// Clean, textbook-accurate conceptual schematics (viewBox 320 x 148).
// Every animated marker uses <mpath> locked strictly to internal fluid paths.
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

        <text x="66" y="13" fontSize="8.5" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#c2410c" fontWeight="700" textAnchor="middle">EVAPORATOR (HEAT IN)</text>
        <text x="160" y="13" fontSize="8" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#475569" fontWeight="700" textAnchor="middle">ADIABATIC</text>
        <text x="254" y="13" fontSize="8.5" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#0369a1" fontWeight="700" textAnchor="middle">CONDENSER (HEAT OUT)</text>

        <g stroke="#ea580c" strokeWidth="1.6" strokeLinecap="round" fill="none">
          <path d="M46 21 v11 m-3 -3 l3 3 l3 -3" />
          <path d="M66 21 v11 m-3 -3 l3 3 l3 -3" />
          <path d="M86 21 v11 m-3 -3 l3 3 l3 -3" />
          <path d="M46 127 v-11 m-3 3 l3 -3 l3 3" />
          <path d="M66 127 v-11 m-3 3 l3 -3 l3 3" />
          <path d="M86 127 v-11 m-3 3 l3 -3 l3 3" />
        </g>
        <g stroke="#0284c7" strokeWidth="1.6" strokeLinecap="round" fill="none">
          <path d="M234 32 v-11 m-3 3 l3 -3 l3 3" />
          <path d="M254 32 v-11 m-3 3 l3 -3 l3 3" />
          <path d="M274 32 v-11 m-3 3 l3 -3 l3 3" />
          <path d="M234 116 v11 m-3 -3 l3 3 l3 -3" />
          <path d="M254 116 v11 m-3 -3 l3 3 l3 -3" />
          <path d="M274 116 v11 m-3 -3 l3 3 l3 -3" />
        </g>

        <line x1="112" y1="36" x2="112" y2="112" stroke="#94a3b8" strokeWidth="0.9" strokeDasharray="3 3" />
        <line x1="208" y1="36" x2="208" y2="112" stroke="#94a3b8" strokeWidth="0.9" strokeDasharray="3 3" />

        <rect x="24" y="36" width="272" height="76" rx="26" fill={`url(#${uid}-f)`} stroke={`url(#${uid}-g)`} strokeWidth="2.2" />
        <rect x="38" y="42" width="244" height="10" rx="5" fill="#cbd5e1" fillOpacity="0.55" stroke="#64748b" strokeWidth="0.9" strokeDasharray="3 3" />
        <rect x="38" y="96" width="244" height="10" rx="5" fill="#cbd5e1" fillOpacity="0.55" stroke="#64748b" strokeWidth="0.9" strokeDasharray="3 3" />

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

        <text x="160" y="69" fontSize="8" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#334155" fontWeight="700" textAnchor="middle">VAPOR FLOW →</text>
        <text x="160" y="142" fontSize="8" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#0369a1" fontWeight="700" textAnchor="middle">← LIQUID RETURN IN WICK STRUCTURE (CAPILLARY)</text>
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

        <text x="108" y="34" fontSize="9" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#0369a1" fontWeight="700" textAnchor="end">CONDENSER</text>
        <text x="108" y="46" fontSize="8" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#64748b" textAnchor="end">Liquid Film ↓</text>
        <text x="108" y="76" fontSize="8" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#475569" fontWeight="700" textAnchor="end">ADIABATIC</text>
        <text x="108" y="110" fontSize="9" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#c2410c" fontWeight="700" textAnchor="end">EVAPORATOR</text>
        <text x="108" y="122" fontSize="8" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#64748b" textAnchor="end">Liquid Pool</text>

        <g stroke="#0284c7" strokeWidth="1.6" strokeLinecap="round" fill="none">
          <path d="M198 30 h14 m-3.5 -3 l3.5 3 l-3.5 3" />
          <path d="M198 44 h14 m-3.5 -3 l3.5 3 l-3.5 3" />
        </g>
        <text x="218" y="40" fontSize="8" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#0369a1" fontWeight="700">HEAT OUT</text>

        <g stroke="#ea580c" strokeWidth="1.6" strokeLinecap="round" fill="none">
          <path d="M212 106 h-14 m3.5 -3 l-3.5 3 l3.5 3" />
          <path d="M212 120 h-14 m3.5 -3 l-3.5 3 l3.5 3" />
        </g>
        <text x="218" y="116" fontSize="8" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#c2410c" fontWeight="700">HEAT IN</text>

        <g stroke="#475569" strokeWidth="1.6" fill="none">
          <path d="M286 36 V116 m-4.5 -5.5 l4.5 5.5 l4.5 -5.5" />
        </g>
        <text x="286" y="26" fontSize="8.5" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#334155" fontWeight="700" textAnchor="middle">GRAVITY</text>

        <rect x="126" y="12" width="68" height="124" rx="26" fill="#f8fafc" stroke={`url(#${uid}-g)`} strokeWidth="2.3" />
        <path d="M 128 98 Q 160 93 192 98 V 110 A 24 24 0 0 1 168 134 H 152 A 24 24 0 0 1 128 110 Z" fill="#f97316" fillOpacity="0.26" />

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

        <g stroke="#ea580c" strokeWidth="1.5" strokeLinecap="round" fill="none">
          <path d="M74 22 v13 m-3 -3 l3 3 l3 -3" />
          <path d="M90 22 v13 m-3 -3 l3 3 l3 -3" />
          <path d="M106 22 v13 m-3 -3 l3 3 l3 -3" />
        </g>
        <text x="90" y="16" fontSize="8.5" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#c2410c" fontWeight="700" textAnchor="middle">HEAT IN</text>

        <g stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" fill="none">
          <path d="M242 24 v-12 m-3 3 l3 -3 l3 3" />
          <path d="M262 24 v-12 m-3 3 l3 -3 l3 3" />
          <path d="M282 24 v-12 m-3 3 l3 -3 l3 3" />
        </g>

        <rect x="20" y="40" width="44" height="56" rx="9" fill="#6366f1" fillOpacity="0.15" stroke="#4f46e5" strokeWidth="1.9" />
        <text x="42" y="65" fontSize="9.5" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#4338ca" fontWeight="700" textAnchor="middle">CC</text>
        <text x="42" y="77" fontSize="6.8" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#4338ca" textAnchor="middle">Chamber</text>

        <rect x="64" y="40" width="52" height="56" rx="9" fill="#f97316" fillOpacity="0.18" stroke="#ea580c" strokeWidth="2.1" />
        <rect x="69" y="46" width="42" height="44" rx="5" fill="#fed7aa" fillOpacity="0.45" stroke="#ea580c" strokeWidth="0.9" strokeDasharray="2 2" />
        <text x="90" y="65" fontSize="8.5" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#9a3412" fontWeight="700" textAnchor="middle">EVAP</text>
        <text x="90" y="77" fontSize="7" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#c2410c" textAnchor="middle">Primary Wick</text>

        <rect x="224" y="28" width="76" height="80" rx="11" fill="#0284c7" fillOpacity="0.14" stroke="#0284c7" strokeWidth="2.1" />
        <path d="M236 42 H288 L236 58 H288 L236 74 H288 L236 90 H288" fill="none" stroke="#0284c7" strokeWidth="1.5" strokeOpacity="0.7" />
        <text x="262" y="122" fontSize="8.5" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#0369a1" fontWeight="700" textAnchor="middle">CONDENSER (HEAT OUT)</text>

        <use href={`#${pVap}`} fill="none" stroke="#ea580c" strokeWidth="7" strokeOpacity="0.14" strokeLinecap="round" />
        <use href={`#${pVap}`} fill="none" stroke="#ea580c" strokeWidth="2.3" strokeDasharray="7 5" className="hp-flow-fwd" />
        <use href={`#${pLiq}`} fill="none" stroke="#0284c7" strokeWidth="7" strokeOpacity="0.14" strokeLinecap="round" />
        <use href={`#${pLiq}`} fill="none" stroke="#0284c7" strokeWidth="2.2" strokeDasharray="7 5" className="hp-flow-fwd" />

        <text x="172" y="34" fontSize="8" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#c2410c" fontWeight="700" textAnchor="middle">VAPOR LINE →</text>
        <text x="148" y="130" fontSize="8" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#0369a1" fontWeight="700" textAnchor="middle">← LIQUID LINE TO CC</text>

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

        <g stroke="#475569" strokeWidth="1.5" fill="none">
          <path d="M294 38 V106 m-4 -5 l4 5 l4 -5" />
        </g>
        <text x="294" y="28" fontSize="8.5" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#334155" fontWeight="700" textAnchor="middle">GRAVITY</text>

        <rect x="196" y="14" width="76" height="40" rx="9" fill="#0284c7" fillOpacity="0.16" stroke="#0284c7" strokeWidth="2.1" />
        <text x="234" y="33" fontSize="8.5" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#0369a1" fontWeight="700" textAnchor="middle">CONDENSER</text>
        <text x="234" y="45" fontSize="7.5" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#0369a1" textAnchor="middle">HEAT OUT ↑</text>

        <rect x="34" y="88" width="82" height="42" rx="9" fill="#f97316" fillOpacity="0.18" stroke="#ea580c" strokeWidth="2.1" />
        <text x="75" y="107" fontSize="8.5" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#9a3412" fontWeight="700" textAnchor="middle">EVAPORATOR</text>
        <text x="75" y="119" fontSize="7.5" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#c2410c" textAnchor="middle">HEAT IN ↑</text>

        <use href={`#${pRiser}`} fill="none" stroke="#ea580c" strokeWidth="7" strokeOpacity="0.14" strokeLinecap="round" />
        <use href={`#${pRiser}`} fill="none" stroke="#ea580c" strokeWidth="2.3" strokeDasharray="7 5" className="hp-flow-fwd" />
        <use href={`#${pDown}`} fill="none" stroke="#0284c7" strokeWidth="7" strokeOpacity="0.14" strokeLinecap="round" />
        <use href={`#${pDown}`} fill="none" stroke="#0284c7" strokeWidth="2.2" strokeDasharray="7 5" className="hp-flow-fwd" />

        <text x="128" y="19" fontSize="8" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#c2410c" fontWeight="700" textAnchor="middle">VAPOR RISER ↑</text>
        <text x="186" y="132" fontSize="8" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#0369a1" fontWeight="700" textAnchor="middle">← LIQUID DOWNCOMER</text>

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
    const pLoop = `${uid}-php-loop`;
    return (
      <svg viewBox="0 0 320 148" className="h-full w-full" role="img" aria-label="Pulsating Heat Pipe schematic">
        <defs>
          <linearGradient id={`${uid}-g`} x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <path
            id={pLoop}
            d="M 65 96 V 48 A 19 19 0 0 1 103 48 V 96 A 19 19 0 0 0 141 96 V 48 A 19 19 0 0 1 179 48 V 96 A 19 19 0 0 0 217 96 V 48 A 19 19 0 0 1 255 48 V 96 C 255 116 247 119 229 119 H 91 C 73 119 65 116 65 96 Z"
          />
        </defs>

        <text x="160" y="13" fontSize="8.5" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#0369a1" fontWeight="700" textAnchor="middle">CONDENSER SECTION (HEAT OUT ↑)</text>
        <text x="160" y="142" fontSize="8.5" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#c2410c" fontWeight="700" textAnchor="middle">EVAPORATOR SECTION (HEAT IN ↑) · LIQUID SLUGS / VAPOR PLUGS</text>

        <rect x="40" y="20" width="240" height="32" rx="8" fill="#0284c7" fillOpacity="0.1" stroke="#0284c7" strokeOpacity="0.35" strokeWidth="1" />
        <rect x="40" y="92" width="240" height="34" rx="8" fill="#f97316" fillOpacity="0.12" stroke="#ea580c" strokeOpacity="0.35" strokeWidth="1" />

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

        <circle r="3" fill="#ea580c">
          <animateMotion dur="9s" repeatCount="indefinite"><mpath href={`#${pLoop}`} /></animateMotion>
        </circle>
        <circle r="3" fill="#0284c7">
          <animateMotion dur="9s" begin="-3s" repeatCount="indefinite"><mpath href={`#${pLoop}`} /></animateMotion>
        </circle>
        <circle r="3" fill="#4f46e5">
          <animateMotion dur="9s" begin="-6s" repeatCount="indefinite"><mpath href={`#${pLoop}`} /></animateMotion>
        </circle>
      </svg>
    );
  }

  // Vapor Chamber (VC)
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

      <text x="160" y="13" fontSize="8.5" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#0369a1" fontWeight="700" textAnchor="middle">UNIFORM CONDENSING SURFACE (HEAT OUT ↑)</text>

      <g stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" fill="none">
        <path d="M56 32 V20 m-3 3 l3 -3 l3 3" />
        <path d="M108 32 V20 m-3 3 l3 -3 l3 3" />
        <path d="M160 32 V20 m-3 3 l3 -3 l3 3" />
        <path d="M212 32 V20 m-3 3 l3 -3 l3 3" />
        <path d="M264 32 V20 m-3 3 l3 -3 l3 3" />
      </g>

      <rect x="26" y="36" width="268" height="64" rx="11" fill={`url(#${uid}-rg)`} stroke="#0284c7" strokeWidth="2.2" />
      <rect x="33" y="40" width="254" height="7" rx="3" fill="#94a3b8" fillOpacity="0.4" stroke="#64748b" strokeWidth="0.7" strokeDasharray="3 3" />
      <rect x="33" y="89" width="254" height="7" rx="3" fill="#94a3b8" fillOpacity="0.45" stroke="#64748b" strokeWidth="0.7" strokeDasharray="3 3" />
      <rect x="33" y="47" width="8" height="42" rx="2" fill="#94a3b8" fillOpacity="0.38" />
      <rect x="279" y="47" width="8" height="42" rx="2" fill="#94a3b8" fillOpacity="0.38" />

      <rect x="122" y="100" width="76" height="21" rx="5" fill="#ea580c" fillOpacity="0.2" stroke="#ea580c" strokeWidth="1.8" />
      <text x="160" y="113.5" fontSize="8.2" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#9a3412" fontWeight="700" textAnchor="middle">HEAT SOURCE</text>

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

      <text x="160" y="140" fontSize="8" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#475569" fontWeight="700" textAnchor="middle">
        2D VAPOR SPREADING + WICK STRUCTURE RETURN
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
      ? { icon: AlertCircle, cls: 'bg-amber-50 text-amber-800 border-amber-200', label: isTh ? 'ยืดหยุ่นตามการออกแบบ' : 'Orientation-Flexible' }
      : { icon: XCircle, cls: 'bg-slate-100 text-slate-700 border-slate-200', label: isTh ? 'อาศัยแรงโน้มถ่วง (ส่วนทำระเหยอยู่ล่าง)' : 'Gravity-Assisted' };

  const AgIcon = antiGravityBadge.icon;

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-md shadow-sky-900/5">
      {/* Top Bar: Legend + Compact 6-Technology Pill Tabs */}
      <div className="border-b border-slate-200/80 bg-gradient-to-r from-sky-50/80 via-white to-orange-50/50 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white shadow-xs">
              <Layers className="h-4 w-4" />
            </span>
            <div>
              <div className="font-mono-tech text-xs font-bold uppercase tracking-wider text-sky-800">
                {isTh ? 'ภาพรวมเทคโนโลยีท่อความร้อน 6 รูปแบบ' : 'HEAT PIPE & THERMOSYPHON OVERVIEW · 6 CONFIGURATIONS'}
              </div>
              <div className="text-xs text-slate-500">
                {isTh
                  ? 'แตะเลือกแต่ละประเภทเพื่อดูหลักการทำงาน โครงสร้าง และการประยุกต์ใช้งาน'
                  : 'Select a configuration to explore its operating principle, structure, and real-world applications'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 font-mono-tech text-[11px] font-semibold text-slate-600">
            <span className="inline-flex items-center gap-1 text-orange-600">
              <Flame className="h-3.5 w-3.5" /> {isTh ? 'ไอ (รับความร้อน)' : 'Vapor (Heat In)'}
            </span>
            <span className="h-1.5 w-10 rounded-full thermal-bar" />
            <span className="inline-flex items-center gap-1 text-sky-600">
              {isTh ? 'ของเหลว (คายความร้อน)' : 'Liquid (Heat Out)'} <Snowflake className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>

        {/* Crisp 6-Tab Selector */}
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

      {/* Main Live Stage: Large Physics Schematic + Textbook Overview */}
      <div className="grid items-center gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <div className="flex h-[210px] w-full items-center justify-center rounded-2xl border border-slate-200/90 bg-slate-50/60 p-3 sm:h-[260px] sm:p-4">
            <TechDiagram id={active.id} />
          </div>
        </div>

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
                {isTh ? 'โครงสร้างภายใน' : 'KEY STRUCTURE'}
              </div>
              <div className="mt-1 font-medium leading-relaxed text-slate-800">
                {isTh ? active.wickTh : active.wickEn}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-xs">
              <div className="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {isTh ? 'ลักษณะการติดตั้งและมุมเอียง' : 'ORIENTATION'}
              </div>
              <div className="mt-1 font-medium leading-relaxed text-slate-800">
                {isTh ? active.orientationTh : active.orientationEn}
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-start gap-2 rounded-xl border border-sky-200/70 bg-sky-50/50 p-3.5 text-xs text-slate-800">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
            <span>
              <strong className="text-slate-900">{isTh ? 'จุดเด่นหลัก:' : 'Key Benefit:'}</strong>{' '}
              {isTh ? active.benefitTh : active.benefitEn}
            </span>
          </div>

          <div className="mt-3 flex items-start gap-2 rounded-xl border border-orange-200/70 bg-orange-50/50 p-3.5 text-xs text-slate-800">
            <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
            <span>
              <strong className="text-slate-900">{isTh ? 'การประยุกต์ใช้งาน:' : 'Applications:'}</strong>{' '}
              {isTh ? active.appsTh : active.appsEn}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

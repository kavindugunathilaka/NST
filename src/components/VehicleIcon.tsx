import type { Icon } from "@/lib/data";

const paths: Record<Icon, React.ReactNode> = {
  bike: (<><circle cx="40" cy="70" r="16" fill="none" stroke="#1b1214" strokeWidth="7" /><circle cx="130" cy="70" r="16" fill="none" stroke="#1b1214" strokeWidth="7" /><path d="M40 70 L70 40 H110 L130 70 M90 40 L98 24 H116" stroke="#8d153a" strokeWidth="9" fill="none" strokeLinecap="round" /></>),
  tuk: (<><path d="M30 74 V44 Q30 20 60 20 H120 Q142 20 146 44 L154 74Z" fill="#0e6f78" /><path d="M46 32 H90 V56 H40Z" fill="#cfeef0" /><circle cx="52" cy="78" r="11" fill="#1b1214" /><circle cx="140" cy="78" r="11" fill="#1b1214" /></>),
  car: (<><path d="M10 66 L30 42 Q38 34 52 34 H116 Q132 34 142 46 L162 66 V78 H10Z" fill="#8d153a" /><path d="M40 44 H82 V60 H28Z M90 44 H124 L138 60 H90Z" fill="#ffe3ea" /><circle cx="46" cy="80" r="11" fill="#1b1214" /><circle cx="130" cy="80" r="11" fill="#1b1214" /></>),
  suv: (<><path d="M10 70 V40 Q10 26 26 26 H120 Q136 26 146 40 L164 56 V80 H10Z" fill="#0e6f78" /><path d="M22 34 H66 V54 H22Z M74 34 H118 L136 54 H74Z" fill="#cfeef0" /><circle cx="46" cy="82" r="12" fill="#1b1214" /><circle cx="132" cy="82" r="12" fill="#1b1214" /></>),
  van: (<><path d="M8 78 V30 Q8 16 24 16 H128 Q146 16 156 40 L166 56 V78Z" fill="#ffffff" stroke="#1b1214" strokeWidth="3" /><path d="M20 26 H50 V46 H20Z M58 26 H88 V46 H58Z M96 26 H126 V46 H96Z M134 26 L150 50 H134Z" fill="#9fd6db" /><circle cx="40" cy="80" r="11" fill="#1b1214" /><circle cx="136" cy="80" r="11" fill="#1b1214" /></>),
  bus: (<><rect x="4" y="14" width="168" height="62" rx="10" fill="#8d153a" /><rect x="14" y="24" width="148" height="22" rx="4" fill="#ffe3ea" /><circle cx="36" cy="80" r="11" fill="#1b1214" /><circle cx="142" cy="80" r="11" fill="#1b1214" /></>),
  lux: (<><path d="M6 68 L28 44 Q40 36 58 36 H112 Q132 36 146 48 L168 64 V78 H6Z" fill="#1b1214" /><path d="M40 46 H82 V60 H28Z M90 46 H124 L140 60 H90Z" fill="#9fd6db" /><path d="M60 36 Q86 20 112 36" stroke="#fff" strokeWidth="4" fill="none" /><circle cx="104" cy="28" r="6" fill="#fff" /><circle cx="42" cy="80" r="11" fill="#555" /><circle cx="134" cy="80" r="11" fill="#555" /></>),
};

export function VehicleIcon({ icon }: { icon: Icon }) {
  return <svg viewBox="0 0 176 96" aria-hidden="true">{paths[icon]}</svg>;
}

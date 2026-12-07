import React from 'react';
import { FARMERS, FarmId, ProductIllustrationKey } from '../data/liwaData';

/**
 * Minimalist inline SVG logo: stylized date palm silhouette inside a warm golden desert sun/arch.
 */
export const LiwaLogoSvg: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M8 38V24C8 15.1634 15.1634 8 24 8C32.8366 8 40 15.1634 40 24V38"
      fill="#D97706"
      fillOpacity="0.16"
      stroke="#D97706"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <circle cx="24" cy="20" r="8.5" fill="#D97706" fillOpacity="0.88" />
    <path
      d="M7 38C13 35.2 19 35.2 24 37.5C29 39.8 35 37.2 41 38"
      stroke="#2C1E16"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M24 37.5C23.8 31.5 24.4 26 25.2 21.5"
      stroke="#1E4620"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <path
      d="M25.2 21.5C21.5 18 16.5 18.2 13.5 21M25.2 21.5C21 15.5 16.8 14 14 14.8M25.2 21.5C25.5 15.5 28.5 12.8 32 13M25.2 21.5C29.5 17.5 34.5 18.2 37 21.2M25.2 21.5C28.8 21.2 32.5 23 34.5 25.5M25.2 21.5C21.2 21.5 17.5 23.2 15.8 25.8"
      stroke="#1E4620"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Atmospheric Hero Oasis & Liwa Dunes illustration
 */
export const HeroOasisSvg: React.FC<{ className?: string }> = ({ className = 'w-full h-full' }) => (
  <svg
    viewBox="0 0 640 480"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Liwa Oasis and Al Dhafra desert dunes"
  >
    <defs>
      <linearGradient id="skyWarm" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F6EAD7" />
        <stop offset="65%" stopColor="#FDE8C8" />
        <stop offset="100%" stopColor="#F5D0A2" />
      </linearGradient>
      <linearGradient id="duneBack" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E6B882" />
        <stop offset="100%" stopColor="#C98A4B" />
      </linearGradient>
      <linearGradient id="duneFront" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#D49553" />
        <stop offset="100%" stopColor="#A6652E" />
      </linearGradient>
      <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.95" />
        <stop offset="70%" stopColor="#D97706" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
      </radialGradient>
    </defs>

    <rect width="640" height="480" rx="20" fill="url(#skyWarm)" />
    <path
      d="M36 450V180C36 86 140 36 320 36C500 36 604 86 604 180V450"
      stroke="#D97706"
      strokeOpacity="0.22"
      strokeWidth="2"
    />
    <circle cx="450" cy="148" r="108" fill="url(#sunGlow)" />
    <circle cx="450" cy="148" r="52" fill="#D97706" fillOpacity="0.85" />
    <path
      d="M0 305C110 245 200 220 315 268C430 316 530 225 640 258V480H0V305Z"
      fill="url(#duneBack)"
    />
    <g opacity="0.92">
      <rect x="442" y="216" width="52" height="72" rx="2" fill="#B57B45" />
      <path d="M438 216L446 206H490L498 216H438Z" fill="#9A6332" />
      <rect x="441" y="200" width="8" height="8" fill="#B57B45" />
      <rect x="456" y="200" width="8" height="8" fill="#B57B45" />
      <rect x="472" y="200" width="8" height="8" fill="#B57B45" />
      <rect x="487" y="200" width="8" height="8" fill="#B57B45" />
      <path d="M460 288V258C460 253.5 463.5 250 468 250C472.5 250 476 253.5 476 258V288H460Z" fill="#5A3921" />
    </g>
    <path
      d="M0 360C140 318 265 342 385 372C495 398 565 352 640 336V480H0V360Z"
      fill="url(#duneFront)"
    />
    <ellipse cx="220" cy="406" rx="145" ry="18" fill="#1E4620" fillOpacity="0.16" />
    <path
      d="M95 404C160 392 275 392 350 404C295 416 155 418 95 404Z"
      fill="#1E4620"
      fillOpacity="0.88"
    />
    <path d="M188 402C184 330 192 252 214 185" stroke="#4D331F" strokeWidth="14" strokeLinecap="round" />
    <path d="M188 402C184 330 192 252 214 185" stroke="#6C492D" strokeWidth="7" strokeDasharray="6 8" strokeLinecap="round" />
    <g fill="#D97706">
      <ellipse cx="198" cy="204" rx="7" ry="12" transform="rotate(14 198 204)" />
      <ellipse cx="228" cy="204" rx="7" ry="12" transform="rotate(-18 228 204)" />
      <circle cx="195" cy="215" r="4" fill="#B45309" />
      <circle cx="204" cy="218" r="4" fill="#F59E0B" />
      <circle cx="226" cy="216" r="4" fill="#B45309" />
      <circle cx="233" cy="212" r="4" fill="#F59E0B" />
    </g>
    <g stroke="#1E4620" strokeWidth="6" strokeLinecap="round" fill="none">
      <path d="M214 185C172 150 120 156 88 188" />
      <path d="M214 185C180 125 135 110 98 122" />
      <path d="M214 185C210 122 232 95 268 96" />
      <path d="M214 185C255 138 308 135 344 162" />
      <path d="M214 185C262 175 305 198 326 230" />
      <path d="M214 185C168 185 130 212 114 246" />
    </g>
    <g stroke="#2D6A31" strokeWidth="3" strokeLinecap="round" fill="none">
      <path d="M214 185C185 138 148 126 112 134" />
      <path d="M214 185C246 146 286 145 322 168" />
    </g>
    <path d="M292 404C296 355 290 302 278 262" stroke="#5B3D25" strokeWidth="10" strokeLinecap="round" />
    <g stroke="#1E4620" strokeWidth="4.5" strokeLinecap="round" fill="none">
      <path d="M278 262C246 236 212 242 192 264" />
      <path d="M278 262C258 220 230 210 206 216" />
      <path d="M278 262C284 218 306 208 332 214" />
      <path d="M278 262C314 236 346 244 366 268" />
      <path d="M278 262C312 262 338 282 350 304" />
    </g>
    <circle cx="268" cy="276" r="5" fill="#D97706" />
    <circle cx="288" cy="276" r="5" fill="#D97706" />
    <g transform="translate(388, 374)">
      <path d="M12 28H88L78 62H22L12 28Z" fill="#C28D4E" stroke="#784C22" strokeWidth="2" />
      <path d="M16 39H84M19 50H81" stroke="#784C22" strokeWidth="1.5" strokeDasharray="5 4" />
      <ellipse cx="34" cy="24" rx="9" ry="6" fill="#92400E" />
      <ellipse cx="48" cy="22" rx="10" ry="6" fill="#B45309" />
      <ellipse cx="64" cy="24" rx="9" ry="6" fill="#78350F" />
      <ellipse cx="42" cy="17" rx="8" ry="5" fill="#D97706" />
      <ellipse cx="57" cy="17" rx="8" ry="5" fill="#92400E" />
    </g>
  </svg>
);

/**
 * Custom illustrated SVG portraits for all 10 Al Dhafra Farmers & Crafters
 */
export const FarmerPortraitSvg: React.FC<{ farmId: FarmId; className?: string }> = ({
  farmId,
  className = 'w-16 h-16',
}) => {
  const farmer = FARMERS.find((f) => f.id === farmId) || FARMERS[0];
  const isElder = farmId === 'mazrouei' || farmId === 'qubaisi' || farmId === 'marri';
  const isRedGhutra = farmId === 'qubaisi' || farmId === 'suwaidi';
  const ghutraColor = isRedGhutra ? '#FDF7F5' : '#FFFFFF';
  const ghutraTrim = isRedGhutra ? '#991B1B' : '#D6C7B2';

  if (farmer.gender === 'female') {
    const shaylaAccent =
      farmId === 'mansoori'
        ? '#D97706'
        : farmId === 'muhairi'
        ? '#1E4620'
        : farmId === 'ketbi'
        ? '#B45309'
        : '#F59E0B';
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
        <circle cx="60" cy="60" r="58" fill="#F3ECE1" stroke={farmer.accentTone} strokeOpacity="0.4" strokeWidth="2" />
        <circle cx="60" cy="54" r="38" stroke={shaylaAccent} strokeOpacity="0.2" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M22 110C25 84 38 74 60 74C82 74 95 84 98 110" fill="#2C1E16" />
        <path d="M33 46C33 27 45 18 60 18C75 18 87 27 87 46L91 95H29L33 46Z" fill="#2C1E16" />
        <path d="M37 47C37 31 47 22 60 22C73 22 83 31 83 47" stroke={shaylaAccent} strokeWidth="2.5" strokeDasharray="3 3" />
        <path d="M43 45C43 35 50 28 60 28C70 28 77 35 77 45V56C77 66 69 73 60 73C51 73 43 66 43 56V45Z" fill="#D9A377" />
        <circle cx="52" cy="49" r="2.1" fill="#2C1E16" />
        <circle cx="68" cy="49" r="2.1" fill="#2C1E16" />
        <path d="M48 44C50 42.5 54 42.5 56 44M64 44C66 42.5 70 42.5 72 44" stroke="#2C1E16" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M54 60C57 63 63 63 66 60" stroke="#8C4E32" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M47 80C53 86 67 86 73 80" stroke={shaylaAccent} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="60" cy="85" r="2.6" fill={shaylaAccent} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="58" fill="#F3ECE1" stroke={farmer.accentTone} strokeOpacity="0.4" strokeWidth="2" />
      <path d="M26 88C34 72 44 68 54 70" stroke={farmer.accentTone} strokeOpacity="0.22" strokeWidth="3" strokeLinecap="round" />
      <path d="M94 88C86 72 76 68 66 70" stroke={farmer.accentTone} strokeOpacity="0.22" strokeWidth="3" strokeLinecap="round" />
      <path d="M22 110C26 88 40 80 60 80C80 80 94 88 98 110" fill="#FFFFFF" stroke="#E2D5C3" strokeWidth="1.5" />
      <path
        d="M32 48C32 30 44 20 60 20C76 20 88 30 88 48L94 96C84 99 74 96 74 96L76 58H44L46 96C46 96 36 99 26 96L32 48Z"
        fill={ghutraColor}
        stroke={ghutraTrim}
        strokeWidth="1.5"
      />
      <path d="M43 44C43 35 50 29 60 29C70 29 77 35 77 44V57C77 67 69 75 60 75C51 75 43 67 43 57V44Z" fill="#CE9467" />
      <path
        d="M43 56C43 69 50 78 60 78C70 78 77 69 77 56C74 62 67 65 60 65C53 65 46 62 43 56Z"
        fill={isElder ? '#E6E2DC' : '#3B291E'}
      />
      <path d="M54 61C56.5 63.5 63.5 63.5 66 61" stroke={isElder ? '#7A4F30' : '#D99B72'} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="52" cy="48" r="2.1" fill="#2C1E16" />
      <circle cx="68" cy="48" r="2.1" fill="#2C1E16" />
      <path d="M48 43C50 41.5 54 41.5 56 43M64 43C66 41.5 70 41.5 72 43" stroke="#2C1E16" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="37" y="25" width="46" height="6.5" rx="3.2" fill="#2C1E16" />
      <rect x="38" y="31" width="44" height="4" rx="2" fill="#1A120D" />
    </svg>
  );
};

/**
 * Artisanal Product Illustrations for all 14 products across 10 farms
 */
export const ProductIllustrationSvg: React.FC<{
  kind: ProductIllustrationKey;
  className?: string;
}> = ({ kind, className = 'w-full h-44' }) => {
  if (kind === 'khalas' || kind === 'khenaizi' || kind === 'rutab') {
    const dateColor = kind === 'khenaizi' ? '#7F1D1D' : kind === 'rutab' ? '#B45309' : '#92400E';
    const dateLight = kind === 'khenaizi' ? '#991B1B' : kind === 'rutab' ? '#F59E0B' : '#D97706';
    return (
      <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
        <rect width="320" height="200" fill="#F4EDE2" />
        <circle cx="160" cy="100" r="76" fill="#D97706" fillOpacity="0.09" />
        <path d="M68 92H252L240 162H80L68 92Z" fill="#C68E53" stroke="#7C4D25" strokeWidth="2.2" />
        <path d="M74 114H246M77 138H243" stroke="#7C4D25" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="8 6" />
        <rect x="62" y="84" width="196" height="14" rx="4" fill="#B57B40" stroke="#7C4D25" strokeWidth="2" />
        <rect x="142" y="106" width="36" height="22" rx="3" fill="#1E4620" stroke="#D97706" strokeWidth="1.5" />
        <ellipse cx="105" cy="79" rx="15" ry="9" transform="rotate(-10 105 79)" fill={dateColor} />
        <ellipse cx="132" cy="76" rx="16" ry="9" transform="rotate(8 132 76)" fill={dateLight} />
        <ellipse cx="162" cy="75" rx="16" ry="9.5" fill={dateColor} />
        <ellipse cx="192" cy="77" rx="15" ry="9" transform="rotate(-8 192 77)" fill={dateLight} />
        <ellipse cx="218" cy="80" rx="14" ry="8.5" transform="rotate(12 218 80)" fill={dateColor} />
        <ellipse cx="146" cy="65" rx="15" ry="8.5" transform="rotate(-6 146 65)" fill={dateLight} />
        <ellipse cx="176" cy="65" rx="15" ry="8.5" transform="rotate(7 176 65)" fill={dateColor} />
        <path d="M236 62C250 50 264 52 272 60" stroke="#1E4620" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === 'date-paste') {
    return (
      <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
        <rect width="320" height="200" fill="#F4EDE2" />
        <circle cx="160" cy="100" r="76" fill="#1E4620" fillOpacity="0.08" />
        <rect x="92" y="56" width="136" height="106" rx="12" fill="#78350F" stroke="#D97706" strokeWidth="2.2" />
        <rect x="108" y="84" width="104" height="52" rx="6" fill="#FAF6F0" />
        <circle cx="160" cy="106" r="12" fill="#1E4620" />
        <path d="M160 100V112M154 106H166" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
        <rect x="116" y="44" width="88" height="14" rx="4" fill="#D97706" />
      </svg>
    );
  }

  if (kind === 'dabbas' || kind === 'almond-dates') {
    return (
      <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
        <rect width="320" height="200" fill="#F4EDE2" />
        <circle cx="160" cy="100" r="76" fill="#1E4620" fillOpacity="0.07" />
        <ellipse cx="160" cy="144" rx="108" ry="26" fill="#8C5A2E" stroke="#D97706" strokeWidth="2.5" />
        <ellipse cx="160" cy="138" rx="98" ry="21" fill="#FAF6F0" stroke="#C8A27A" strokeWidth="1.5" />
        <line x1="160" y1="118" x2="160" y2="158" stroke="#D97706" strokeWidth="1.5" strokeDasharray="3 3" />
        <ellipse cx="110" cy="132" rx="13" ry="8" fill="#D97706" />
        <ellipse cx="130" cy="126" rx="13" ry="8" fill="#B45309" />
        <ellipse cx="122" cy="138" rx="13" ry="8" fill="#F59E0B" />
        <ellipse cx="182" cy="134" rx="13" ry="8" fill="#4A2511" />
        <ellipse cx="204" cy="130" rx="13" ry="8" fill="#5E2F15" />
        <ellipse cx="194" cy="140" rx="13" ry="8" fill="#3B1C0C" />
        {kind === 'almond-dates' && (
          <g fill="#FEF3C7">
            <ellipse cx="110" cy="131" rx="5" ry="2.5" />
            <ellipse cx="182" cy="133" rx="5" ry="2.5" fill="#84CC16" />
            <ellipse cx="204" cy="129" rx="5" ry="2.5" />
          </g>
        )}
      </svg>
    );
  }

  if (kind === 'sidr' || kind === 'samar' || kind === 'honeycomb') {
    const honeyFill = kind === 'samar' ? '#92400E' : '#D97706';
    return (
      <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
        <rect width="320" height="200" fill="#F4EDE2" />
        <circle cx="160" cy="100" r="76" fill="#D97706" fillOpacity="0.12" />
        <path
          d="M72 72L86 64L100 72V88L86 96L72 88V72ZM220 112L234 104L248 112V128L234 136L220 128V112Z"
          stroke="#D97706"
          strokeOpacity="0.3"
          strokeWidth="1.8"
        />
        <rect x="114" y="64" width="92" height="100" rx="16" fill="#F59E0B" fillOpacity="0.22" stroke="#B45309" strokeWidth="2.2" />
        <path d="M117 82C136 88 184 78 203 84V148C203 156 196 162 188 162H132C124 162 117 156 117 148V82Z" fill={honeyFill} />
        {kind === 'honeycomb' && (
          <rect x="134" y="92" width="52" height="54" rx="6" fill="#FDE68A" fillOpacity="0.85" stroke="#B45309" strokeWidth="1.5" />
        )}
        <rect x="130" y="102" width="60" height="40" rx="4" fill="#FAF6F0" stroke="#2C1E16" strokeOpacity="0.2" strokeWidth="1" />
        <path d="M148 116H172M142 125H178" stroke="#1E4620" strokeWidth="2" strokeLinecap="round" />
        <rect x="122" y="48" width="76" height="18" rx="4" fill="#78350F" />
        <path d="M150 48H170V66L160 61L150 66V48Z" fill="#1E4620" />
        <line x1="215" y1="154" x2="256" y2="82" stroke="#9A6332" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="258" cy="78" rx="9" ry="12" transform="rotate(30 258 78)" fill="#B45309" />
      </svg>
    );
  }

  if (kind === 'gahwa') {
    return (
      <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
        <rect width="320" height="200" fill="#F4EDE2" />
        <circle cx="160" cy="100" r="76" fill="#78350F" fillOpacity="0.08" />
        {/* Kraft Coffee Pouch */}
        <path d="M104 54H200L208 162H96L104 54Z" fill="#B57B40" stroke="#5A3921" strokeWidth="2.2" />
        <rect x="116" y="84" width="72" height="52" rx="6" fill="#FAF6F0" />
        <circle cx="152" cy="106" r="11" fill="#1E4620" />
        <circle cx="152" cy="106" r="5" fill="#D97706" />
        {/* Emirati Finjan cup & cardamom pods */}
        <path d="M214 128H254L248 162H220L214 128Z" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
        <ellipse cx="234" cy="128" rx="20" ry="5" fill="#D97706" />
        <ellipse cx="268" cy="156" rx="7" ry="4" fill="#65A30D" />
      </svg>
    );
  }

  if (kind === 'bezar') {
    return (
      <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
        <rect width="320" height="200" fill="#F4EDE2" />
        <circle cx="160" cy="100" r="76" fill="#D97706" fillOpacity="0.09" />
        {/* Two Spice & Chutney Jars */}
        <rect x="86" y="72" width="66" height="88" rx="10" fill="#B45309" stroke="#78350F" strokeWidth="2" />
        <rect x="94" y="60" width="50" height="14" rx="3" fill="#1E4620" />
        <rect x="96" y="96" width="46" height="40" rx="4" fill="#FAF6F0" />
        <rect x="168" y="72" width="66" height="88" rx="10" fill="#7F1D1D" stroke="#450A0A" strokeWidth="2" />
        <rect x="176" y="60" width="50" height="14" rx="3" fill="#D97706" />
        <rect x="178" y="96" width="46" height="40" rx="4" fill="#FAF6F0" />
      </svg>
    );
  }

  if (kind === 'maamoul') {
    return (
      <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
        <rect width="320" height="200" fill="#F4EDE2" />
        <circle cx="160" cy="100" r="76" fill="#D97706" fillOpacity="0.1" />
        <rect x="74" y="68" width="172" height="92" rx="12" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.2" />
        <circle cx="122" cy="114" r="22" fill="#E6B882" stroke="#9A6332" strokeWidth="2" />
        <circle cx="160" cy="114" r="22" fill="#D49553" stroke="#9A6332" strokeWidth="2" />
        <circle cx="198" cy="114" r="22" fill="#E6B882" stroke="#9A6332" strokeWidth="2" />
        <path d="M114 114H130M122 106V122M152 114H168M160 106V122M190 114H206M198 106V122" stroke="#78350F" strokeWidth="1.5" />
      </svg>
    );
  }

  // Dibs & Stuffed Dates Gift Tin
  return (
    <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect width="320" height="200" fill="#F4EDE2" />
      <circle cx="160" cy="100" r="76" fill="#D97706" fillOpacity="0.09" />
      <rect x="132" y="68" width="118" height="94" rx="10" fill="#1E4620" stroke="#D97706" strokeWidth="2.2" />
      <path
        d="M138 116L148 106L158 116L168 106L178 116L188 106L198 116L208 106L218 116L228 106L238 116"
        stroke="#D97706"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <ellipse cx="164" cy="66" rx="14" ry="8" fill="#78350F" />
      <ellipse cx="164" cy="65" rx="6" ry="3" fill="#84CC16" />
      <ellipse cx="196" cy="65" rx="14" ry="8" fill="#92400E" />
      <ellipse cx="196" cy="64" rx="6" ry="3" fill="#FDE68A" />
      <ellipse cx="226" cy="67" rx="13" ry="7.5" fill="#78350F" />
      <path d="M74 96C74 88 82 82 90 80V64H106V80C114 82 122 88 122 96V154C122 159 118 162 113 162H83C78 162 74 159 74 154V96Z" fill="#451A03" stroke="#D97706" strokeWidth="2" />
      <rect x="87" y="54" width="22" height="11" rx="2" fill="#C28D4E" />
      <rect x="82" y="106" width="32" height="34" rx="3" fill="#FAF6F0" />
      <circle cx="98" cy="123" r="6" fill="#D97706" fillOpacity="0.85" />
    </svg>
  );
};

/**
 * Deterministic crisp 25x25 SVG QR Code matrix unique to each farm seed
 */
export const QrCodeSvg: React.FC<{ seed: string; className?: string }> = ({
  seed,
  className = 'w-44 h-44',
}) => {
  const size = 25;
  const cells: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  const placeFinder = (rowOffset: number, colOffset: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        cells[rowOffset + r][colOffset + c] = isBorder || isCenter;
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  for (let i = 8; i < size - 8; i++) {
    cells[6][i] = i % 2 === 0;
    cells[i][6] = i % 2 === 0;
  }

  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= size - 8;
      const inBottomLeft = r >= size - 8 && c < 8;
      const onTiming = r === 6 || c === 6;
      if (inTopLeft || inTopRight || inBottomLeft || onTiming) continue;

      if (r >= 16 && r <= 20 && c >= 16 && c <= 20) {
        const dr = r - 16;
        const dc = c - 16;
        cells[r][c] = dr === 0 || dr === 4 || dc === 0 || dc === 4 || (dr === 2 && dc === 2);
        continue;
      }

      h ^= (r * 37 + c * 17) & 0xff;
      h = Math.imul(h, 16777619);
      cells[r][c] = ((h >>> 0) % 10) < 5;
    }
  }

  return (
    <svg
      viewBox={`0 0 ${size + 2} ${size + 2}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`QR Code for ${seed}`}
    >
      <rect width={size + 2} height={size + 2} rx="1" fill="#FFFFFF" />
      {cells.map((row, r) =>
        row.map((filled, c) =>
          filled ? (
            <rect
              key={`${r}-${c}`}
              x={c + 1}
              y={r + 1}
              width="1"
              height="1"
              fill="#1E4620"
            />
          ) : null
        )
      )}
    </svg>
  );
};

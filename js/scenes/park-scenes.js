/**
 * Full-Bleed 1920x1080 Scenic Park Backdrops & Animated Transport (6 Parks)
 */
import { buildSharedDefs, buildMonorailUnit, SKYLINER_UNIT, buildFerryUnit } from './transport.js';

export function buildParkSceneSVG(key) {
  const sharedDefs = buildSharedDefs(key);

  if (key === 'mk') {
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="w-full h-full">
        ${sharedDefs}
        <defs>
          <linearGradient id="btmrRock" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#9a3412" />
            <stop offset="55%" stop-color="#5c2416" />
            <stop offset="100%" stop-color="#1e1b2e" />
          </linearGradient>
          <linearGradient id="spaceDome" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e2e8f0" />
            <stop offset="65%" stop-color="#64748b" />
            <stop offset="100%" stop-color="#1e293b" />
          </linearGradient>
        </defs>
        <!-- Distant Treeline -->
        <path d="M0,890 Q240,830 520,860 T1160,855 T1920,850 L1920,1080 L0,1080 Z" fill="#0d2247" />
        <!-- Big Thunder Mountain Layered Red-Rock Buttes (Left) -->
        <g>
          <path d="M50,885 L125,740 L175,770 L235,665 L285,735 L335,685 L395,785 L455,750 L515,885 Z" fill="url(#btmrRock)" opacity="0.92" />
          <path d="M125,740 L150,885 M235,665 L260,885 M335,685 L360,885" stroke="#3b160e" stroke-width="4" opacity="0.55" />
          <rect x="218" y="758" width="38" height="24" fill="#1c1917" />
          <polygon points="212,758 237,738 262,758" fill="#44403c" />
          <rect x="232" y="766" width="10" height="10" fill="#fde047" opacity="0.85" />
        </g>
        <!-- Main Street U.S.A. Rooflines Flanking Center -->
        <g fill="#162850" opacity="0.9">
          <rect x="520" y="795" width="195" height="90" />
          <polygon points="520,795 570,758 620,795" />
          <rect x="640" y="768" width="52" height="27" />
          <rect x="1205" y="795" width="195" height="90" />
          <polygon points="1280,795 1335,755 1390,795" />
          <g fill="#fde047" opacity="0.72">
            <rect x="542" y="815" width="14" height="22" rx="2" /><rect x="572" y="815" width="14" height="22" rx="2" />
            <rect x="652" y="815" width="14" height="22" rx="2" /><rect x="682" y="815" width="14" height="22" rx="2" />
            <rect x="1228" y="815" width="14" height="22" rx="2" /><rect x="1258" y="815" width="14" height="22" rx="2" />
            <rect x="1320" y="815" width="14" height="22" rx="2" /><rect x="1350" y="815" width="14" height="22" rx="2" />
          </g>
        </g>
        <!-- Space Mountain Ribbed Dome (Right) -->
        <g>
          <path d="M1455,885 Q1625,635 1795,885 Z" fill="url(#spaceDome)" opacity="0.92" />
          <g stroke="#f8fafc" stroke-width="2.5" opacity="0.4" fill="none">
            <path d="M1625,650 L1625,885" />
            <path d="M1625,650 Q1555,765 1515,885" />
            <path d="M1625,650 Q1695,765 1735,885" />
            <path d="M1625,650 Q1515,755 1475,885" />
            <path d="M1625,650 Q1735,755 1775,885" />
          </g>
          <rect x="1485" y="838" width="280" height="8" rx="4" fill="#38bdf8" opacity="0.45" />
        </g>
        <!-- Detailed Cinderella Castle (Center) -->
        <g transform="translate(755, 330)">
          <rect x="28" y="388" width="354" height="167" fill="url(#stoneDark-mk)" />
          <rect x="52" y="365" width="306" height="190" fill="url(#stone-mk)" />
          <g fill="#e2e8f0">
            <rect x="56" y="355" width="16" height="12" /><rect x="82" y="355" width="16" height="12" />
            <rect x="312" y="355" width="16" height="12" /><rect x="338" y="355" width="16" height="12" />
          </g>
          <rect x="108" y="275" width="194" height="105" fill="url(#stone-mk)" />
          <rect x="24" y="285" width="30" height="120" fill="url(#stone-mk)" />
          <polygon points="39,215 18,288 60,288" fill="url(#spire-mk)" />
          <circle cx="39" cy="212" r="3.5" fill="#F5C542" />
          <rect x="356" y="285" width="30" height="120" fill="url(#stone-mk)" />
          <polygon points="371,215 350,288 392,288" fill="url(#spire-mk)" />
          <circle cx="371" cy="212" r="3.5" fill="#F5C542" />
          <rect x="64" y="242" width="32" height="145" fill="url(#stone-mk)" />
          <polygon points="80,164 58,245 102,245" fill="url(#spire-mk)" />
          <line x1="80" y1="164" x2="80" y2="146" stroke="#F5C542" stroke-width="3" />
          <rect x="314" y="242" width="32" height="145" fill="url(#stone-mk)" />
          <polygon points="330,164 308,245 352,245" fill="url(#spire-mk)" />
          <line x1="330" y1="164" x2="330" y2="146" stroke="#F5C542" stroke-width="3" />
          <rect x="116" y="176" width="34" height="114" fill="url(#stone-mk)" />
          <polygon points="133,92 110,180 156,180" fill="url(#spire-mk)" />
          <line x1="133" y1="92" x2="133" y2="70" stroke="#F5C542" stroke-width="3" />
          <polygon points="133,70 150,76 133,82" fill="#F5C542" />
          <rect x="260" y="176" width="34" height="114" fill="url(#stone-mk)" />
          <polygon points="277,92 254,180 300,180" fill="url(#spire-mk)" />
          <line x1="277" y1="92" x2="277" y2="70" stroke="#F5C542" stroke-width="3" />
          <polygon points="277,70 294,76 277,82" fill="#F5C542" />
          <rect x="178" y="128" width="54" height="156" fill="url(#stone-mk)" />
          <polygon points="205,6 171,134 239,134" fill="url(#spire-mk)" />
          <rect x="176" y="130" width="58" height="6" fill="url(#goldTrim-mk)" />
          <line x1="205" y1="6" x2="205" y2="-22" stroke="#F5C542" stroke-width="4" />
          <polygon points="205,-22 232,-12 205,-2" fill="#F5C542" />
          <circle cx="205" cy="396" r="20" fill="#1e3a8a" stroke="#F5C542" stroke-width="3.5" />
          <circle cx="205" cy="396" r="15" fill="#f8fafc" />
          <line x1="205" y1="396" x2="205" y2="386" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" />
          <line x1="205" y1="396" x2="213" y2="396" stroke="#0f172a" stroke-width="2" stroke-linecap="round" />
          <path d="M174,555 L174,462 Q205,428 236,462 L236,555 Z" fill="#0f172a" />
          <path d="M180,555 L180,468 Q205,438 230,468 L230,555 Z" fill="#fbbf24" opacity="0.9" />
          <g fill="#fde047" opacity="0.95">
            <rect x="134" y="305" width="16" height="34" rx="8" />
            <rect x="197" y="294" width="16" height="40" rx="8" />
            <rect x="260" y="305" width="16" height="34" rx="8" />
            <rect x="92" y="420" width="14" height="28" rx="7" />
            <rect x="128" y="420" width="14" height="28" rx="7" />
            <rect x="268" y="420" width="14" height="28" rx="7" />
            <rect x="304" y="420" width="14" height="28" rx="7" />
          </g>
        </g>
        <!-- Seven Seas Lagoon & Shimmering Reflections -->
        <rect x="0" y="885" width="1920" height="195" fill="url(#lagoon-mk)" />
        <g fill="#fbbf24" opacity="0.28">
          <rect x="875" y="902" width="170" height="5" rx="2.5" />
          <rect x="905" y="920" width="110" height="4" rx="2" />
          <rect x="930" y="938" width="60" height="3.5" rx="1.5" />
          <rect x="1555" y="906" width="140" height="4" rx="2" fill="#38bdf8" />
        </g>
        ${buildMonorailUnit('#ef4444', 845, false)}
        ${buildFerryUnit(920, false)}
      </svg>
    `;
  }

  if (key === 'epcot') {
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="w-full h-full">
        ${sharedDefs}
        <defs>
          <radialGradient id="sseGlow" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#f5d0fe" />
            <stop offset="45%" stop-color="#38bdf8" />
            <stop offset="82%" stop-color="#1e3a8a" />
            <stop offset="100%" stop-color="#0f172a" />
          </radialGradient>
        </defs>
        <path d="M0,885 Q480,850 960,875 T1920,865 L1920,1080 L0,1080 Z" fill="#0d2247" />
        <!-- Mexico Stepped Pyramid (Far Left) -->
        <g fill="#1e293b">
          <polygon points="115,885 155,835 305,835 345,885" />
          <polygon points="145,835 178,788 282,788 315,835" />
          <polygon points="175,788 205,746 255,746 285,788" />
          <rect x="208" y="728" width="44" height="18" />
          <rect x="224" y="838" width="12" height="47" fill="#fbbf24" opacity="0.55" />
        </g>
        <!-- Japan / China Multi-Tiered Pagoda (Mid-Left) -->
        <g fill="#1e293b">
          <rect x="462" y="750" width="48" height="135" />
          <polygon points="430,764 486,732 542,764" />
          <polygon points="438,800 486,772 534,800" />
          <polygon points="444,834 486,810 528,834" />
          <line x1="486" y1="732" x2="486" y2="704" stroke="#94a3b8" stroke-width="3" />
          <rect x="476" y="846" width="20" height="39" fill="#fde047" opacity="0.5" />
        </g>
        <!-- American Adventure Rotunda (Mid-Right) -->
        <g fill="#1e293b">
          <rect x="1285" y="810" width="150" height="75" />
          <polygon points="1318,810 1360,774 1402,810" />
          <rect x="1348" y="746" width="24" height="32" />
          <polygon points="1346,746 1360,722 1374,746" />
          <rect x="1332" y="832" width="12" height="22" fill="#fde047" opacity="0.6" />
          <rect x="1376" y="832" width="12" height="22" fill="#fde047" opacity="0.6" />
        </g>
        <!-- France Eiffel Tower Lattice (Far Right) -->
        <g fill="#1e293b">
          <path d="M1535,885 L1576,680 L1594,680 L1635,885 L1610,885 L1585,788 L1560,885 Z" />
          <rect x="1552" y="795" width="66" height="7" fill="#334155" />
          <rect x="1564" y="745" width="42" height="6" fill="#334155" />
          <line x1="1585" y1="680" x2="1585" y2="652" stroke="#fde047" stroke-width="3" />
          <circle cx="1585" cy="652" r="3.5" fill="#fde047" />
        </g>
        <!-- Detailed Spaceship Earth Geodesic Sphere (Center) -->
        <g>
          <line x1="888" y1="772" x2="848" y2="890" stroke="#0f172a" stroke-width="24" />
          <line x1="1032" y1="772" x2="1072" y2="890" stroke="#0f172a" stroke-width="24" />
          <line x1="960" y1="798" x2="960" y2="890" stroke="#1e293b" stroke-width="18" />
          <circle cx="960" cy="642" r="168" fill="url(#sseGlow)" />
          <g stroke="#ffffff" stroke-width="1.4" opacity="0.34" fill="none">
            <line x1="802" y1="592" x2="1118" y2="592" />
            <line x1="792" y1="642" x2="1128" y2="642" />
            <line x1="802" y1="692" x2="1118" y2="692" />
            <line x1="835" y1="542" x2="1085" y2="542" />
            <line x1="835" y1="742" x2="1085" y2="742" />
            <line x1="880" y1="490" x2="880" y2="794" />
            <line x1="960" y1="474" x2="960" y2="810" />
            <line x1="1040" y1="490" x2="1040" y2="794" />
            <line x1="832" y1="532" x2="1088" y2="752" />
            <line x1="1088" y1="532" x2="832" y2="752" />
            <line x1="880" y1="490" x2="1118" y2="692" />
            <line x1="1040" y1="490" x2="802" y2="692" />
          </g>
          <g>
            <circle cx="912" cy="580" r="4.5" fill="#fde047" />
            <circle cx="1012" cy="614" r="4.5" fill="#ffffff" />
            <circle cx="952" cy="702" r="4.5" fill="#f472b6" />
            <circle cx="876" cy="642" r="3.5" fill="#38bdf8" />
            <circle cx="1044" cy="670" r="3.5" fill="#fde047" />
            <circle cx="960" cy="542" r="4" fill="#ffffff" />
          </g>
        </g>
        <rect x="0" y="885" width="1920" height="195" fill="url(#lagoon-epcot)" />
        <rect x="850" y="906" width="220" height="5" rx="2.5" fill="#38bdf8" opacity="0.38" />
        <rect x="890" y="925" width="140" height="4" rx="2" fill="#f0abfc" opacity="0.32" />
        <rect x="920" y="942" width="80" height="3" rx="1.5" fill="#fde047" opacity="0.25" />
        ${SKYLINER_UNIT}
        ${buildMonorailUnit('#38bdf8', 845, true)}
      </svg>
    `;
  }

  if (key === 'hs') {
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="w-full h-full">
        ${sharedDefs}
        <defs>
          <linearGradient id="totStucco" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#b89888" />
            <stop offset="55%" stop-color="#6b4f45" />
            <stop offset="100%" stop-color="#2c1f1d" />
          </linearGradient>
        </defs>
        <!-- Sweeping Hollywood Premiere Searchlights -->
        <g opacity="0.18">
          <polygon class="anim-search-l" points="1020,890 880,180 1010,180" fill="#fde047" />
          <polygon class="anim-search-r" points="1340,890 1380,180 1510,180" fill="#fde047" />
        </g>
        <!-- Galaxy's Edge Batuu Spires (Left) -->
        <g fill="#1e293b">
          <path d="M90,885 L155,730 L195,775 L255,645 L305,745 L365,670 L425,775 L475,720 L540,885 Z" />
          <path d="M255,645 L270,885 M365,670 L380,885" stroke="#0f172a" stroke-width="4" opacity="0.55" />
        </g>
        <!-- Detailed Chinese Theatre (Center-Left) -->
        <g>
          <rect x="635" y="758" width="280" height="127" fill="#334155" />
          <rect x="665" y="788" width="220" height="97" fill="#1e293b" />
          <path d="M605,764 Q775,692 945,764 Q775,748 605,764 Z" fill="#0f766e" />
          <path d="M660,724 Q775,664 890,724 Q775,710 660,724 Z" fill="#115e59" />
          <rect x="744" y="802" width="62" height="83" fill="#fbbf24" opacity="0.82" />
          <rect x="688" y="818" width="26" height="44" fill="#fde047" opacity="0.55" />
          <rect x="836" y="818" width="26" height="44" fill="#fde047" opacity="0.55" />
        </g>
        <!-- Detailed Hollywood Tower Hotel / Tower of Terror (Right) -->
        <g transform="translate(1065, 430)">
          <rect x="-32" y="235" width="72" height="220" fill="#3d2c28" />
          <polygon points="-38,238 4,205 46,238" fill="#0f766e" />
          <rect x="205" y="195" width="82" height="260" fill="#3d2c28" />
          <polygon points="198,198 246,162 294,198" fill="#0f766e" />
          <rect x="38" y="118" width="168" height="337" fill="url(#totStucco)" />
          <rect x="66" y="64" width="112" height="58" fill="url(#totStucco)" />
          <polygon points="56,68 122,14 188,68" fill="#0f766e" />
          <path d="M104,24 Q122,-4 140,24 Z" fill="#115e59" />
          <rect x="98" y="152" width="48" height="62" rx="4" fill="#0f172a" />
          <rect x="104" y="158" width="36" height="50" fill="#fde047" opacity="0.65" />
          <g fill="#1c1917" opacity="0.75">
            <rect x="54" y="290" width="18" height="34" rx="9" />
            <rect x="113" y="290" width="18" height="34" rx="9" />
            <rect x="172" y="290" width="18" height="34" rx="9" />
            <rect x="54" y="352" width="18" height="34" rx="9" />
            <rect x="172" y="352" width="18" height="34" rx="9" />
          </g>
          <rect class="anim-neon" x="52" y="242" width="140" height="18" rx="4" fill="#ef4444" />
        </g>
        <rect x="0" y="885" width="1920" height="195" fill="url(#lagoon-hs)" />
        <rect x="1120" y="906" width="120" height="4" rx="2" fill="#ef4444" opacity="0.35" />
        <rect x="740" y="910" width="80" height="4" rx="2" fill="#fbbf24" opacity="0.32" />
        ${SKYLINER_UNIT}
        ${buildFerryUnit(915, true)}
      </svg>
    `;
  }

  if (key === 'ak') {
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="w-full h-full">
        ${sharedDefs}
        <!-- Pandora Floating Mountains with Waterfalls & Vines (Left) -->
        <g>
          <path d="M135,610 Q220,535 305,610 L262,725 L195,725 Z" fill="#1e3a5f" opacity="0.92" />
          <path d="M165,585 Q220,560 275,585" stroke="#10b981" stroke-width="8" fill="none" opacity="0.65" />
          <line x1="230" y1="620" x2="230" y2="875" stroke="#7dd3fc" stroke-width="3.5" opacity="0.45" />
          <path d="M335,655 Q395,595 455,655 L418,742 L372,742 Z" fill="#1e3a5f" opacity="0.88" />
          <line x1="395" y1="670" x2="395" y2="875" stroke="#7dd3fc" stroke-width="2.5" opacity="0.35" />
        </g>
        <!-- Expedition Everest Himalayan Peaks & Snowcaps (Right) -->
        <g>
          <path d="M1310,885 L1455,595 L1535,698 L1640,540 L1755,710 L1870,885 Z" fill="#1e293b" />
          <path d="M1640,540 L1588,645 L1640,615 L1692,650 Z" fill="#f8fafc" opacity="0.82" />
          <path d="M1455,595 L1420,665 L1455,648 L1490,670 Z" fill="#e2e8f0" opacity="0.65" />
        </g>
        <!-- Detailed Tree of Life (Center) -->
        <g>
          <path d="M845,885 Q905,795 904,692 L1016,692 Q1015,795 1075,885 Z" fill="#5c4033" />
          <path d="M890,885 Q935,805 935,710 M960,885 L960,705 M1030,885 Q985,805 985,710" stroke="#3e2723" stroke-width="7" fill="none" opacity="0.7" />
          <ellipse cx="960" cy="672" rx="235" ry="92" fill="#064e3b" />
          <ellipse cx="820" cy="692" rx="140" ry="62" fill="#065f46" />
          <ellipse cx="1100" cy="688" rx="142" ry="62" fill="#047857" />
          <ellipse cx="960" cy="614" rx="172" ry="62" fill="#059669" opacity="0.88" />
          <ellipse cx="895" cy="596" rx="95" ry="38" fill="#10b981" opacity="0.65" />
          <ellipse cx="1028" cy="602" rx="90" ry="36" fill="#34d399" opacity="0.45" />
        </g>
        <!-- Soaring Birds -->
        <g class="anim-birds" stroke="#f1f5f9" stroke-width="3.5" fill="none" opacity="0.9">
          <path d="M20,560 Q36,542 52,560 Q68,542 84,560" />
          <path d="M105,532 Q117,518 129,532 Q141,518 153,532" />
          <path d="M68,595 Q80,582 92,595 Q104,582 116,595" />
        </g>
        <!-- Savanna Bank & Acacia Tree Silhouettes -->
        <path d="M0,885 Q480,842 980,875 T1920,865 L1920,910 L0,910 Z" fill="#14532d" />
        <g fill="#0c2f1b">
          <rect x="590" y="810" width="8" height="65" />
          <ellipse cx="594" cy="806" rx="46" ry="12" />
          <rect x="1225" y="815" width="8" height="60" />
          <ellipse cx="1229" cy="812" rx="42" ry="11" />
        </g>
        <!-- Kilimanjaro Safari Truck -->
        <g class="anim-safari">
          <g transform="translate(0, 825)">
            <rect x="0" y="16" width="136" height="32" rx="6" fill="#d97706" />
            <rect x="12" y="2" width="110" height="15" rx="4" fill="#fef3c7" />
            <rect x="20" y="18" width="22" height="12" fill="#0f172a" opacity="0.5" />
            <rect x="52" y="18" width="22" height="12" fill="#0f172a" opacity="0.5" />
            <rect x="84" y="18" width="22" height="12" fill="#0f172a" opacity="0.5" />
            <circle cx="28" cy="48" r="12" fill="#0f172a" />
            <circle cx="108" cy="48" r="12" fill="#0f172a" />
          </g>
        </g>
        <rect x="0" y="895" width="1920" height="185" fill="url(#lagoon-ak)" />
        ${buildFerryUnit(922, false)}
      </svg>
    `;
  }

  if (key === 'dl') {
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="w-full h-full">
        ${sharedDefs}
        <!-- Space Mountain Dome (Left) -->
        <g>
          <path d="M135,885 Q285,675 435,885 Z" fill="#334155" />
          <path d="M285,688 L285,885 M285,688 Q225,785 185,885 M285,688 Q345,785 385,885" stroke="#94a3b8" stroke-width="2" opacity="0.4" fill="none" />
        </g>
        <!-- Matterhorn Bobsleds Jagged Alpine Peak (Right) -->
        <g>
          <path d="M1330,885 L1465,610 L1510,540 L1560,625 L1615,670 L1695,885 Z" fill="#334155" />
          <path d="M1510,540 L1462,648 L1510,624 L1560,654 Z" fill="#f8fafc" opacity="0.85" />
        </g>
        <!-- Detailed Sleeping Beauty Castle (Center) -->
        <g transform="translate(755, 480)">
          <rect x="20" y="270" width="370" height="135" fill="#e2e8f0" />
          <rect x="65" y="218" width="280" height="65" fill="#fbcfe8" />
          <rect x="115" y="172" width="180" height="60" fill="#f9a8d4" />
          <rect x="30" y="205" width="32" height="70" fill="#e2e8f0" />
          <polygon points="46,145 24,208 68,208" fill="#2563eb" />
          <rect x="348" y="205" width="32" height="70" fill="#e2e8f0" />
          <polygon points="364,145 342,208 386,208" fill="#2563eb" />
          <polygon points="108,118 80,222 136,222" fill="#2563eb" />
          <circle cx="108" cy="114" r="4" fill="#F5C542" />
          <polygon points="302,118 274,222 330,222" fill="#2563eb" />
          <circle cx="302" cy="114" r="4" fill="#F5C542" />
          <polygon points="205,46 164,178 246,178" fill="#1d4ed8" />
          <line x1="205" y1="46" x2="205" y2="24" stroke="#F5C542" stroke-width="3.5" />
          <polygon points="205,24 226,32 205,40" fill="#F5C542" />
          <path d="M174,405 L174,324 Q205,292 236,324 L236,405 Z" fill="#fbbf24" opacity="0.92" />
          <rect x="115" y="315" width="14" height="26" rx="7" fill="#fde047" />
          <rect x="281" y="315" width="14" height="26" rx="7" fill="#fde047" />
        </g>
        <rect x="0" y="885" width="1920" height="195" fill="url(#lagoon-dl)" />
        <rect x="895" y="906" width="130" height="4.5" rx="2" fill="#fbbf24" opacity="0.28" />
        ${buildMonorailUnit('#22c55e', 845, false)}
        ${buildFerryUnit(915, true)}
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="w-full h-full">
      ${sharedDefs}
      <!-- Grizzly Peak Bear-Shaped Mountain Silhouette (Right) -->
      <g>
        <path d="M1230,885 L1365,655 L1430,618 L1462,592 L1505,622 L1548,660 L1645,710 L1760,885 Z" fill="#334155" />
        <path d="M1430,618 Q1462,585 1505,622" stroke="#64748b" stroke-width="4" fill="none" opacity="0.6" />
      </g>
      <!-- Incredicoaster Track & Iconic Red Loop -->
      <g stroke="#e2e8f0" stroke-width="7" fill="none" opacity="0.9">
        <path d="M705,885 Q875,665 1045,885" />
        <path d="M1015,885 Q1135,735 1245,885" stroke-width="5" opacity="0.7" />
        <circle cx="875" cy="755" r="70" stroke="#ef4444" stroke-width="9" />
      </g>
      <!-- Detailed Pixar Pal-A-Round with Mickey Hub -->
      <g>
        <line x1="540" y1="740" x2="452" y2="890" stroke="#1e293b" stroke-width="15" />
        <line x1="540" y1="740" x2="628" y2="890" stroke="#1e293b" stroke-width="15" />
        <g class="anim-ferris">
          <circle cx="540" cy="740" r="128" stroke="#f8fafc" stroke-width="9" fill="none" />
          <circle cx="540" cy="740" r="128" stroke="#38bdf8" stroke-width="4" stroke-dasharray="14 18" fill="none" />
          <circle cx="540" cy="740" r="78" stroke="#fbbf24" stroke-width="5" fill="none" />
          <line x1="540" y1="612" x2="540" y2="868" stroke="#cbd5e1" stroke-width="4" />
          <line x1="412" y1="740" x2="668" y2="740" stroke="#cbd5e1" stroke-width="4" />
          <line x1="450" y1="650" x2="630" y2="830" stroke="#cbd5e1" stroke-width="4" />
          <line x1="630" y1="650" x2="450" y2="830" stroke="#cbd5e1" stroke-width="4" />
          <circle cx="540" cy="612" r="9" fill="#ef4444" /><circle cx="540" cy="868" r="9" fill="#38bdf8" />
          <circle cx="412" cy="740" r="9" fill="#F5C542" /><circle cx="668" cy="740" r="9" fill="#34d399" />
          <circle cx="450" cy="650" r="9" fill="#a78bfa" /><circle cx="630" cy="830" r="9" fill="#f472b6" />
          <circle cx="630" cy="650" r="9" fill="#F5C542" /><circle cx="450" cy="830" r="9" fill="#ef4444" />
        </g>
        <circle cx="540" cy="740" r="36" fill="#F5C542" stroke="#0f172a" stroke-width="3" />
        <circle cx="523" cy="712" r="13" fill="#0f172a" />
        <circle cx="557" cy="712" r="13" fill="#0f172a" />
        <circle cx="540" cy="742" r="18" fill="#0f172a" />
      </g>
      <!-- Paradise Bay & Reflections -->
      <rect x="0" y="885" width="1920" height="195" fill="url(#lagoon-dca)" />
      <rect x="470" y="906" width="140" height="4.5" rx="2" fill="#38bdf8" opacity="0.35" />
      <rect x="815" y="910" width="120" height="4" rx="2" fill="#ef4444" opacity="0.32" />
      <rect x="0" y="882" width="1920" height="6" fill="#475569" />
      <!-- Red Car Trolley -->
      <g class="anim-trolley">
        <g transform="translate(0, 836)">
          <rect x="0" y="10" width="150" height="38" rx="6" fill="#dc2626" />
          <rect x="8" y="2" width="134" height="9" rx="4" fill="#f8fafc" />
          <g fill="#fef08a">
            <rect x="18" y="18" width="20" height="14" rx="2" />
            <rect x="48" y="18" width="20" height="14" rx="2" />
            <rect x="78" y="18" width="20" height="14" rx="2" />
            <rect x="108" y="18" width="20" height="14" rx="2" />
          </g>
        </g>
      </g>
    </svg>
  `;
}

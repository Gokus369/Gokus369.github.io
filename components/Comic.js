// Comic book panels for the role scenes: a cartoon Gokul, a prop for the job,
// a sound effect and a speech bubble. Flat colours and bold outlines, tinted by the scene's hue.
const INK = "#111";
const line = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" };

function Gokul() {
  return (
    <g className="toon" {...line}>
      <path d="M40 490Q50 382 112 366h76q62 16 72 124z" fill="#1d1d26" />
      <path d="M118 366l32 56 32-56z" fill="#fff" />
      <path d="M143 372h14l5 56-12 16-12-16z" fill={INK} strokeWidth="2" />
      <rect x="132" y="330" width="36" height="42" fill="#b9753f" />
      <ellipse cx="92" cy="288" rx="10" ry="15" fill="#c98548" />
      <ellipse cx="208" cy="288" rx="10" ry="15" fill="#c98548" />
      <ellipse cx="150" cy="280" rx="58" ry="66" fill="#c98548" />
      <path d="M88 270q-20-38 8-64-4-36 34-34 22-28 50-4 38-8 36 36 20 28-4 66-6-34-32-44-30 14-62 0-22 10-30 44z" fill="#16161c" />
      <rect x="99" y="268" width="47" height="34" rx="9" fill="#cfe8ff" fillOpacity=".55" strokeWidth="7" />
      <rect x="154" y="268" width="47" height="34" rx="9" fill="#cfe8ff" fillOpacity=".55" strokeWidth="7" />
      <path d="M146 280h8" strokeWidth="7" />
      <circle cx="123" cy="286" r="4" fill={INK} stroke="none" />
      <circle cx="177" cy="286" r="4" fill={INK} stroke="none" />
      <path d="M128 320q22 18 44 0" fill="none" />
    </g>
  );
}

// One entry per scene, in the order of DATA.scenes: sound effect, bubble lines and the prop drawing.
const PANELS = [
  {
    sfx: "TAP TAP!",
    says: ["Ship it!"],
    prop: (
      <>
        <text x="300" y="258" fontSize="46" fill="#fde047" stroke={INK} strokeWidth="3" textAnchor="middle">{"</>"}</text>
        <rect x="236" y="296" width="142" height="100" rx="8" fill="#14141c" />
        <g stroke="none">
          <rect x="250" y="314" width="60" height="9" rx="4" fill="#7dd3fc" />
          <rect x="250" y="333" width="96" height="9" rx="4" fill="#fde047" />
          <rect x="264" y="352" width="70" height="9" rx="4" fill="#f472b6" />
          <rect x="250" y="371" width="44" height="9" rx="4" fill="#86efac" />
        </g>
        <path d="M218 400h178l-10 24H228z" fill="#d4d4d8" />
      </>
    ),
  },
  {
    sfx: "SKETCH!",
    says: ["Make it", "pop!"],
    prop: (
      <>
        <rect x="240" y="232" width="140" height="176" fill="#fff" />
        <circle cx="282" cy="282" r="26" fill="#f472b6" />
        <path d="M318 372l32-58 30 58z" fill="#fde047" />
        <rect x="258" y="334" width="44" height="44" fill="#38bdf8" />
        <g transform="rotate(-38 250 440)">
          <rect x="246" y="430" width="96" height="20" fill="#fde047" />
          <path d="M246 430l-26 10 26 10z" fill="#f5d0a9" />
          <rect x="342" y="430" width="16" height="20" fill="#f472b6" />
        </g>
      </>
    ),
  },
  {
    sfx: "SNIP!",
    says: ["Cut.", "Print."],
    prop: (
      <>
        <rect x="232" y="236" width="156" height="78" fill="#14141c" />
        <g stroke="none" fill="#fff">
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={242 + i * 25} y="243" width="12" height="8" rx="2" />)}
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={242 + i * 25} y="299" width="12" height="8" rx="2" />)}
        </g>
        <g strokeWidth="3">
          <rect x="242" y="258" width="42" height="34" fill="#f472b6" />
          <rect x="289" y="258" width="42" height="34" fill="#fde047" />
          <rect x="336" y="258" width="42" height="34" fill="#38bdf8" />
        </g>
        <path d="M262 352l96 60M262 412l96-60" strokeWidth="8" />
        <circle cx="250" cy="346" r="15" fill="#f87171" />
        <circle cx="250" cy="418" r="15" fill="#f87171" />
        <g strokeWidth="3">
          <rect x="232" y="440" width="70" height="14" rx="4" fill="#86efac" />
          <rect x="306" y="440" width="82" height="14" rx="4" fill="#c4b5fd" />
        </g>
      </>
    ),
  },
  {
    sfx: "BOOM!",
    says: ["Results", "are in!"],
    prop: (
      <>
        <rect x="244" y="236" width="136" height="190" rx="16" fill="#fff" />
        <g strokeWidth="3">
          <rect x="262" y="366" width="22" height="40" fill="#38bdf8" />
          <rect x="292" y="340" width="22" height="66" fill="#f472b6" />
          <rect x="322" y="306" width="22" height="100" fill="#fde047" />
        </g>
        <path d="M260 330l36-30 22 14 44-48M340 262h24v24" fill="none" stroke="#16a34a" strokeWidth="7" />
        <path className="pop" d="M226 226c-10-16-34-4-22 14l22 22 22-22c12-18-12-30-22-14z" fill="#f87171" />
        <path className="pop" d="M372 212c-7-11-24-3-15 10l15 15 15-15c9-13-8-21-15-10z" fill="#f87171" />
      </>
    ),
  },
  {
    sfx: "CLAP!",
    says: ["And…", "action!"],
    prop: (
      <>
        <path d="M304 338l-44 126M304 338v126M304 338l44 126" fill="none" strokeWidth="7" />
        <circle cx="282" cy="250" r="26" fill="#3f3f46" />
        <circle cx="336" cy="244" r="32" fill="#3f3f46" />
        <circle cx="282" cy="250" r="7" fill="#fde047" strokeWidth="3" />
        <circle cx="336" cy="244" r="9" fill="#fde047" strokeWidth="3" />
        <rect x="252" y="272" width="118" height="68" rx="8" fill="#14141c" />
        <path d="M252 290l-30-12v56l30-12z" fill="#3f3f46" />
        <circle cx="352" cy="290" r="6" fill="#f87171" stroke="none" />
      </>
    ),
  },
];

export default function Comic({ index, number }) {
  const panel = PANELS[index % PANELS.length];
  const dots = `dots-${index}`;
  return (
    <svg className="comic" viewBox="0 0 400 480" aria-hidden="true">
      <defs>
        <pattern id={dots} width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="2.6" fill="#000" fillOpacity=".22" />
        </pattern>
      </defs>
      <rect width="400" height="480" fill="hsl(var(--h) 72% 54%)" />
      <circle cx="170" cy="300" r="190" fill="hsl(var(--h) 85% 68%)" />
      <rect width="400" height="480" fill={`url(#${dots})`} />

      <g className="prop" {...line}>{panel.prop}</g>
      <Gokul />

      <g {...line} strokeWidth="4">
        <rect x="14" y="14" width="122" height="36" fill="#fde047" />
        <text x="75" y="40" fontSize="22" textAnchor="middle" fill={INK} stroke="none">SCENE {number}</text>
      </g>
      <text className="sfx" x="22" y="118" fontSize="50" fill="#fde047" stroke={INK} strokeWidth="3" transform="rotate(-9 22 118)">{panel.sfx}</text>

      <g className="bubble" {...line}>
        <ellipse cx="296" cy="86" rx="90" ry="54" fill="#fff" />
        <path d="M246 128l-22 52 62-44" fill="#fff" />
        <path d="M244 122l44 10" stroke="#fff" strokeWidth="9" />
        {panel.says.map((text, i) => (
          <text key={text} x="296" y={96 + (i - (panel.says.length - 1) / 2) * 34} fontSize="32" textAnchor="middle" fill={INK} stroke="none">{text}</text>
        ))}
      </g>

      <rect x="5" y="5" width="390" height="470" fill="none" stroke={INK} strokeWidth="10" />
    </svg>
  );
}

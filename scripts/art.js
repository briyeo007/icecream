// 아이스크림 일러스트 생성기 — 모든 그림은 이 코드로 직접 그린 오리지널 SVG입니다.
const shade = (hex, k) => "#" + [1, 3, 5].map((i) => {
  const v = parseInt(hex.slice(i, i + 2), 16);
  return Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k).toString(16).padStart(2, "0");
}).join("");

const random = (text) => {
  let s = [...text].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
};

const SCOOP = "M42 88C40 50 68 26 100 26s60 24 58 62c9 5 9 19 0 24-7 4-15-1-22 4-8 6-17-2-26 3-9 6-18 4-26-1-9 4-17-3-26-2-13 2-20-16-16-28z";

const BITS = {
  dot: (c, r) => `<circle r="${(1.1 + r * 1.1).toFixed(1)}" fill="${c}"/>`,
  round: (c, r) => `<circle r="${(4 + r * 2).toFixed(1)}" fill="${c}"/><circle cx="-1.5" cy="-1.5" r="1.2" fill="#fff" opacity=".5"/>`,
  chunk: (c, r) => `<path d="M-6-3 0-7l7 3-1 8-7 3-6-4z" fill="${c}" transform="scale(${(0.6 + r * 0.6).toFixed(2)})"/>`,
  shard: (c, r) => `<rect x="-5" y="-1.7" width="${(7 + r * 5).toFixed(1)}" height="3.4" rx=".8" fill="${c}"/>`,
  leafbit: (c) => `<path d="M-5 0Q0-5 5 0 0 5-5 0z" fill="${c}"/>`,
  nut: (c, r) => `<ellipse rx="${(4.5 + r * 2).toFixed(1)}" ry="3.6" fill="${c}"/><path d="M-3 0h6" stroke="#fff" stroke-width=".8" opacity=".45"/>`,
};

const citrus = (rind, pulp) => `<g transform="translate(128 34) rotate(18)"><circle r="20" fill="${rind}"/><circle r="17" fill="#FFF8E6"/>${
  [0, 60, 120, 180, 240, 300].map((a) => `<path d="M0-2 6.4-13A15 15 0 0 0-6.4-13z" fill="${pulp}" transform="rotate(${a})"/>`).join("")}</g>`;

const TOPS = {
  leaf: `<g fill="#5E8A4E"><path d="M100 32C92 12 104 2 124 2c2 18-6 30-24 30z"/><path d="M98 32C80 32 72 22 74 8c16 0 26 8 24 24z" fill="#7BA768"/></g>`,
  berry: `<g transform="translate(112 24)"><path d="M-15-6C-15-18 15-18 15-6 15 8 5 18 0 18S-15 8-15-6z" fill="#D4404F"/><path d="M-13-11 0-17l13 6-8 1-5 5-5-5z" fill="#5E8A4E"/><g fill="#F8D9A0"><circle cx="-6" cy="0" r="1.2"/><circle cx="5" cy="1" r="1.2"/><circle cx="0" cy="8" r="1.2"/></g></g>`,
  cherry: `<path d="M104 18Q108 4 124 2" fill="none" stroke="#5E8A4E" stroke-width="2.5" stroke-linecap="round"/><circle cx="102" cy="26" r="12" fill="#B92D45"/><circle cx="98" cy="22" r="3" fill="#fff" opacity=".55"/>`,
  bean: `<g fill="#4A3226"><ellipse cx="92" cy="26" rx="11" ry="7.5" transform="rotate(-24 92 26)"/><ellipse cx="114" cy="25" rx="11" ry="7.5" transform="rotate(20 114 25)"/></g><path d="M83 30q9-1 18-8M104 21q8 5 20 8" fill="none" stroke="#8B6A55" stroke-width="1.6"/>`,
  lime: citrus("#7DA043", "#B9D36F"),
  orange: citrus("#F08A24", "#FFB347"),
  lemon: citrus("#F2C230", "#FBE272"),
  cane: `<g fill="none" stroke-linecap="round"><path d="M116 44V16a11 11 0 0 1 22 0v4" stroke="#fff" stroke-width="8"/><path d="M116 44V16a11 11 0 0 1 22 0v4" stroke="#CF3E48" stroke-width="8" stroke-dasharray="5 11"/></g>`,
};

const cone = (id) => `<defs><pattern id="w-${id}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0h14M0 0v14" stroke="#B97D3F" stroke-width="2.4"/></pattern></defs>
<path d="M54 104h92l-41 108q-5 6-10 0z" fill="#E2AC68"/><path d="M54 104h92l-41 108q-5 6-10 0z" fill="url(#w-${id})"/><path d="M122 104h24l-41 108q-3 4-6 2z" fill="#8A5526" opacity=".18"/>`;

const cup = (color) => `<path d="M48 108h104l-12 100q-1 6-8 6H68q-7 0-8-6z" fill="${color}"/><path d="M124 108h28l-12 100q-1 6-8 6h-20z" fill="#000" opacity=".12"/><path d="M53 150h94l-3 26H56z" fill="#fff" opacity=".9"/><path d="M94 160a6 6 0 1 1 12 0l-6 12z" fill="${color}"/>`;

const CUPS = { seasonal: "#6B4F4F", vegan: "#32373C" };

function scoopBody(x) {
  const r = random(x.id), a = x.art, k = x.id;
  let inner = "";
  if (a.swirl) inner += `<g fill="none" stroke="${a.swirl}" stroke-linecap="round" opacity=".88"><path d="M34 74Q62 48 92 66t72-18" stroke-width="9"/><path d="M36 104Q70 78 102 96t62-16" stroke-width="7"/></g>`;
  for (const [type, color, n] of a.bits || [])
    for (let i = 0; i < n; i++) {
      // 황금각 배치로 고르게 흩뿌림
      const d = Math.sqrt((i + 0.5) / n) * 54, t = i * 2.39996 + r() * 0.7;
      inner += `<g transform="translate(${(100 + Math.cos(t) * d).toFixed(1)} ${(76 + Math.sin(t) * d * 0.9).toFixed(1)}) rotate(${Math.round(r() * 360)})">${BITS[type](color, r())}</g>`;
    }
  return `<clipPath id="c-${k}"><path d="${SCOOP}"/></clipPath>
<path d="${SCOOP}" fill="${a.base}"/><g clip-path="url(#c-${k})">${inner}
<path d="M158 40c14 40-6 74-70 78l80 12z" fill="${shade(a.base, -0.5)}" opacity=".2"/><path d="M58 70q6-24 28-32" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".5"/></g>
<path d="${SCOOP}" fill="none" stroke="${shade(a.base, -0.28)}" stroke-width="1.5" opacity=".6"/>${a.top ? TOPS[a.top] : ""}`;
}

const illustration = (x) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" width="200" height="220">
${x.cat === "classic" ? cone(x.id) : cup(CUPS[x.cat])}
${scoopBody(x)}
</svg>
`;

// 404: 녹아 버린 아이스크림
const melted = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 260" width="320" height="260">
<path d="M22 226c-8-18 24-22 42-24 10-20 54-30 92-26 46-6 88 6 98 24 30 2 54 12 44 26-12 14-70 14-140 14S34 242 22 226z" fill="#F0A7AC"/>
<path d="M52 222c30-10 64-6 96-12" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/>
<g transform="rotate(180 160 110) translate(60 8)">${cone("melt")}</g>
<path d="M104 112c0 34-8 40-8 62 0 14 18 14 18 0 0-10 6-10 6 0v22c0 14 20 14 20 0 0-16 8-18 8-4 0 18 18 18 18 0 0-12 8-12 8-2 0 14 18 14 18 0 0-30 20-40 12-78z" fill="#F3B8BD"/>
<g fill="#D4545F"><circle cx="70" cy="214" r="5"/><circle cx="214" cy="212" r="6"/><circle cx="252" cy="224" r="4"/><circle cx="126" cy="132" r="5"/><circle cx="172" cy="146" r="4"/></g>
</svg>
`;

const favicon = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#32373C"/><path d="M22 34h20L32 56z" fill="#E2AC68"/><path d="M18 30a14 14 0 1 1 28 0q0 6-6 5-4 4-8 0-4 4-8 0-6 1-6-5z" fill="#fff"/></svg>
`;

module.exports = { illustration, melted, favicon };

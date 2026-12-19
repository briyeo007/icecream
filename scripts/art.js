// 404 그림과 파비콘 — 이 프로젝트를 위해 직접 그린 오리지널 SVG입니다. (상품 이미지가 아닙니다)
const cone = (id) => `<defs><pattern id="w-${id}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0h14M0 0v14" stroke="#B97D3F" stroke-width="2.4"/></pattern></defs>
<path d="M54 104h92l-41 108q-5 6-10 0z" fill="#E2AC68"/><path d="M54 104h92l-41 108q-5 6-10 0z" fill="url(#w-${id})"/><path d="M122 104h24l-41 108q-3 4-6 2z" fill="#8A5526" opacity=".18"/>`;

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

module.exports = { melted, favicon };

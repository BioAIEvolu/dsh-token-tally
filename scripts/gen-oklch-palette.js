#!/usr/bin/env node
// 参考 dsh-context OKLCH 配色生成 12 色色板
// 策略：中高明度（L 60-77%）+ 适度色度（C 0.12-0.22）+ 色温排序

// dsh-context 实测 OKLCH：
// amber(76.9% .188) teal(70.4% .14) blue(62.3% .214) purple(62.7% .265)
// 特征：明度 60-77%，色度 0.14-0.27，不追求最大饱和

const palette = [
  // 冷色组（紫 → 蓝）Chroma 0.18-0.22
  { name: 'c1',  oklch: 'oklch(68% .20 285)', desc: '浅紫（高明度低饱和）' },
  { name: 'c2',  oklch: 'oklch(62% .22 290)', desc: '深紫（中明度）' },
  { name: 'c3',  oklch: 'oklch(70% .18 250)', desc: '浅蓝（高明度）' },

  // 青色组（蓝 → 青）Chroma 0.14-0.18
  { name: 'c4',  oklch: 'oklch(65% .19 240)', desc: '深蓝（中明度）' },
  { name: 'c5',  oklch: 'oklch(72% .14 195)', desc: '浅青（参考 teal-500）' },
  { name: 'c6',  oklch: 'oklch(68% .16 180)', desc: '深青（中明度）' },

  // 绿黄组（绿 → 黄）Chroma 0.16-0.19
  { name: 'c7',  oklch: 'oklch(75% .17 145)', desc: '浅绿（高明度）' },
  { name: 'c8',  oklch: 'oklch(70% .18 110)', desc: '黄绿（中明度）' },
  { name: 'c9',  oklch: 'oklch(77% .19 80)',  desc: '浅黄（参考 amber-500）' },

  // 暖色组（橙 → 粉）Chroma 0.18-0.24
  { name: 'c10', oklch: 'oklch(72% .20 50)',  desc: '橙色（中明度）' },
  { name: 'c11', oklch: 'oklch(70% .18 25)',  desc: '红橙（中明度拉开色相）' },
  { name: 'c12', oklch: 'oklch(68% .22 350)', desc: '粉红（收尾品红）' }
];

console.log('OKLCH 色板（12色）：\n');
palette.forEach((c, i) => {
  console.log(`--mca-${c.name}: ${c.oklch}; /* ${c.desc} */`);
});

console.log('\n单行 CSS 变量：');
const cssVars = palette.map(c => `--mca-${c.name}:${c.oklch}`).join(';');
console.log(cssVars);

console.log('\n\n色度层次分析：');
palette.forEach((c, i) => {
  const chromaMatch = c.oklch.match(/\.(\d+)/);
  const chroma = chromaMatch ? parseInt(chromaMatch[1]) / 100 : 0;
  const temp = i < 6 ? '冷' : '暖';
  console.log(`${i + 1}. C=${chroma.toFixed(2)} L=${c.oklch.match(/oklch\((\d+)%/)[1]}% ${c.desc} - ${temp}色`);
});

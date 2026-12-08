#!/usr/bin/env node
// 参考 new-api 配色特征生成 12 色色板：
// - 高饱和明亮（像素点鲜艳可见）
// - 色相跳跃（紫→粉→青→品红，不是连续光谱）
// - 明暗交替（相邻色用明度拉开）
// - 色温排序：冷色在前，暖色在后（紫→红）

// new-api 实测颜色（从截图采样）：
// 深紫 #8B5CF6, 浅粉 #F0ABFC, 青绿 #34D399, 深品红 #EC4899

// 策略：12 色分成 4 组，每组 3 个色相邻明暗交替
const palette = [
  // 冷色组（紫 → 蓝）明暗交替
  { name: 'c1',  hex: '#A78BFA', desc: '浅紫' },   // 明
  { name: 'c2',  hex: '#7C3AED', desc: '深紫' },   // 暗
  { name: 'c3',  hex: '#60A5FA', desc: '浅蓝' },   // 明

  // 青色组（蓝 → 青）明暗交替
  { name: 'c4',  hex: '#0EA5E9', desc: '深蓝' },   // 暗
  { name: 'c5',  hex: '#22D3EE', desc: '浅青' },   // 明
  { name: 'c6',  hex: '#14B8A6', desc: '深青' },   // 暗

  // 暖色组前段（绿 → 黄）明暗交替
  { name: 'c7',  hex: '#4ADE80', desc: '浅绿' },   // 明
  { name: 'c8',  hex: '#EAB308', desc: '深黄' },   // 暗
  { name: 'c9',  hex: '#FBBF24', desc: '浅黄' },   // 明

  // 暖色组后段（橙 → 红/粉）明暗交替
  { name: 'c10', hex: '#F97316', desc: '深橙' },   // 暗
  { name: 'c11', hex: '#FB7185', desc: '浅粉红' }, // 明（new-api 粉色调）
  { name: 'c12', hex: '#EC4899', desc: '深品红' }  // 暗（new-api 品红）
];

// 生成 CSS 变量声明
const cssVars = palette.map(c => `--mca-${c.name}:${c.hex}`).join(';');
console.log('CSS 变量（单行）：');
console.log(cssVars);

console.log('\n分行格式（便于检查）：');
palette.forEach(c => {
  console.log(`--mca-${c.name}: ${c.hex}; /* ${c.desc} */`);
});

console.log('\n色温排序（自下而上）：');
palette.forEach((c, i) => {
  const temp = i < 6 ? '冷' : '暖';
  const brightness = i % 3 === 0 ? '明' : (i % 3 === 1 ? '暗' : '明');
  console.log(`${i + 1}. ${c.hex} (${c.desc}) - ${temp}色 ${brightness}`);
});

// Một nguồn số đo duy nhất (đơn vị: mm) cho trang hướng dẫn và mẫu in A4.
const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
// Thẻ ảnh 60×92, bo 2 góc bên PHẢI (bán kính 5mm)
const card = (x, y, n) => ({
  name: 'Thẻ ảnh' + (n ? ' ' + n : ''), size: '6 × 9,2',
  path: `M${x},${y}H${x + 55}a5,5 0 0 1 5,5V${y + 87}a5,5 0 0 1 -5,5H${x}Z`,
  at: [x + 30, y + 44],
});
const vfold = (x, y1, y2) => [x, y1, x, y2];
const hfold = (y, x1, x2) => [x1, y, x2, y];

const SHEETS = [
  {
    id: 'X1', color: 'green', w: 210, h: 297, title: 'Xanh 1 — Thân phong bì',
    pieces: [{
      name: 'THÂN', size: '18 × 29,7', at: [90, 128],
      pts: [[0, 49], [90, 0], [180, 49], [180, 297], [0, 297]],
      folds: [hfold(69, 0, 180), hfold(72, 0, 180), hfold(184, 0, 180), hfold(187, 0, 180)],
    }],
    marks: [[132, 8, '← đỉnh: giữa 9 cm'], [30, 60, '↑ vai: cách mép trên 4,9'], [45, 78.5, 'từ mép dưới: 22,8 và 22,5'], [45, 193.5, 'từ mép dưới: 11,3 và 11'], [195, 150, 'bỏ']],
    cut: [
      'Đặt giấy DỌC. Mép trái, mép dưới của giấy chính là mép của Thân.',
      'Kẻ 1 đường dọc cách mép trái 18 cm, cắt bỏ dải 3 cm bên phải.',
      'Chấm đỉnh ở mép trên, cách mép trái 9 cm.',
      'Chấm 2 điểm vai ở mép trái và mép phải, cách mép trên 4,9 cm.',
      'Nối đỉnh với 2 vai, cắt bỏ 2 tam giác góc.',
      'Kẻ chìm 4 vạch gấp, đo từ mép DƯỚI lên (góc trên đã cắt): 11 · 11,3 · 22,5 · 22,8 cm.',
    ],
  },
  {
    id: 'X2', color: 'green', w: 297, h: 210, title: 'Xanh 2 — Cánh phải, cánh trái, 3 thẻ',
    pieces: [
      { name: 'CÁNH PHẢI', size: '20 × 10,5', at: [115, 52], pts: rect(0, 0, 200, 105), folds: [vfold(30, 0, 105)] },
      { name: 'CÁNH TRÁI', size: '17,5 × 10,5', at: [72, 157], pts: rect(0, 105, 175, 105), folds: [vfold(145, 105, 210)] },
      card(200, 0), card(175, 105), card(235, 105),
    ],
    marks: [[15, 8, '← 3 →'], [160, 202, '← 3 →'], [279, 50, 'bỏ']],
    cut: [
      'Đặt giấy NGANG (rộng 29,7 · cao 21).',
      'Cắt đôi theo chiều ngang ở 10,5 cm → 2 dải.',
      'Dải trên: cắt dọc ở 20 cm (Cánh phải) và 26 cm. Miếng 6 cm cắt cao còn 9,2 → 1 thẻ.',
      'Dải dưới: cắt dọc ở 17,5 cm (Cánh trái), 23,5 và 29,5 cm. 2 miếng 6 cm cắt cao còn 9,2 → 2 thẻ.',
      'Kẻ gấp: Cánh phải cách mép TRÁI 3 cm. Cánh trái cách mép PHẢI 3 cm.',
    ],
  },
  {
    id: 'X3', color: 'green', w: 210, h: 297, title: 'Xanh 3 — Tấm giữa, 1 thẻ',
    pieces: [
      { name: 'TẤM GIỮA', size: '16,8 × 10,5', at: [84, 52], pts: rect(0, 0, 168, 105) },
      card(0, 105),
    ],
    marks: [[135, 245, 'phần thừa: để dành làm lại / trang trí']],
    cut: [
      'Đặt giấy DỌC.',
      'Tấm giữa: 16,8 ngang × 10,5 cao, lấy ở góc trên trái.',
      'Ngay bên dưới, cắt 1 thẻ 6 ngang × 9,2 cao.',
    ],
  },
  {
    id: 'K1', color: 'cream', w: 297, h: 210, title: 'Kem 1 — Thanh trượt, lót đáy, 2 thẻ',
    pieces: [
      { name: 'THANH TRƯỢT', size: '29,7 × 9,2', at: [78, 46], pts: rect(0, 0, 297, 92),
        folds: [157, 167, 177, 187, 197, 207, 217, 227, 237].map(x => vfold(x, 0, 92)) },
      { name: 'LÓT ĐÁY', size: '17 × 10', at: [85, 142], pts: rect(0, 92, 170, 100) },
      card(170, 92), card(230, 92),
    ],
    marks: [[78, 12, '← đuôi kéo 15,7 →'], [197, 6, '8 ô × 1 cm'], [267, 12, '← 6 →'], [150, 202, 'phần dưới: bỏ']],
    cut: [
      'Đặt giấy NGANG.',
      'Cắt 1 dải cao 9,2 cm dọc hết chiều 29,7 → Thanh trượt.',
      'Kẻ 9 vạch gấp, đo từ mép TRÁI: 15,7 · 16,7 · 17,7 · 18,7 · 19,7 · 20,7 · 21,7 · 22,7 · 23,7 cm. Đầu phải còn đúng 6 cm.',
      'Phần còn lại: Lót đáy 17 × 10 ở bên trái.',
      'Bên phải Lót đáy: 2 thẻ 6 × 9,2 (từ 17 → 23 → 29 cm).',
    ],
  },
  {
    id: 'K2', color: 'cream', w: 210, h: 297, title: 'Kem 2 — Lót nắp, đai, 2 thẻ',
    pieces: [
      { name: 'LÓT NẮP', size: '17 × 6', at: [85, 38], pts: [[0, 45], [85, 0], [170, 45], [170, 60], [0, 60]] },
      { name: 'ĐAI', size: '20 × 2,5', at: [86, 72], pts: rect(0, 60, 200, 25), folds: [vfold(38, 60, 85), vfold(135, 60, 85)] },
      card(0, 85), card(60, 85),
    ],
    marks: [[19, 65, '3,8'], [168, 65, '6,5'], [110, 230, 'phần thừa: để dành']],
    cut: [
      'Đặt giấy DỌC.',
      'Lót nắp: cắt ngang dải cao 6 cm ở trên cùng, rồi cắt dọc ở 17 cm (từ mép trái), bỏ phần bên phải.',
      'Trên miếng 17 × 6: chấm đỉnh ở mép trên cách mép trái 8,5 cm, chấm 2 vai ở hai mép bên cách mép trên 4,5 cm. Nối vai với đỉnh, cắt bỏ 2 góc.',
      'Đai: cắt tiếp dải cao 2,5 cm, rồi cắt dọc ở 20 cm (từ mép trái).',
      'Thẻ: cắt tiếp dải cao 9,2 cm, lấy 2 thẻ rộng 6 cm cạnh nhau tính từ mép trái.',
      'Đai gấp ở 3,8 và 13,5 cm (đo từ mép trái) — gấp lỏng, đừng miết chết.',
    ],
  },
];

const PAPER = { green: '#bccb93', cream: '#ecd6a6' };

function sheetSVG(s, mono) {
  const fill = mono ? '#fff' : PAPER[s.color];
  const body = s.pieces.map(p => {
    const shape = p.path
      ? `<path d="${p.path}"`
      : `<polygon points="${p.pts.map(q => q.join(',')).join(' ')}"`;
    const small = p.name.startsWith('Thẻ') || p.name === 'ĐAI';
    const fs = small ? 6 : 8;
    const label = p.name === 'ĐAI'
      ? `<text x="${p.at[0]}" y="${p.at[1] + 3}" font-size="7" font-weight="700">ĐAI · 20 × 2,5</text>`
      : `<text x="${p.at[0]}" y="${p.at[1]}" font-size="${fs}" font-weight="700">${p.name}</text>
         <text x="${p.at[0]}" y="${p.at[1] + fs + 2}" font-size="${fs - 1}">${p.size} cm</text>`;
    const folds = (p.folds || []).map(f =>
      `<line x1="${f[0]}" y1="${f[1]}" x2="${f[2]}" y2="${f[3]}" stroke="#2f6b3a" stroke-width=".4" stroke-dasharray="2.5 1.8"/>`).join('');
    return `${shape} fill="${fill}" stroke="#222" stroke-width=".5"/>${folds}${label}`;
  }).join('');
  const marks = (s.marks || []).map(m => `<text x="${m[0]}" y="${m[1]}" font-size="4.6" fill="#333">${m[2]}</text>`).join('');
  return `<svg viewBox="0 0 ${s.w} ${s.h}" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" text-anchor="middle" fill="#222">
    <rect width="${s.w}" height="${s.h}" fill="#fff" stroke="#999" stroke-width=".6"/>${body}${marks}</svg>`;
}

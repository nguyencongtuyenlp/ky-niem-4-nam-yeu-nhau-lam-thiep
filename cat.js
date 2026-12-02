// Hoạt hoạ cắt 5 tờ A4. Toạ độ mm trên tờ giấy gốc; khung hình = hàm của (tờ, bước, tiến độ) nên tua tới lui tự do.
const box = (id, x1, y1, x2, y2, name, size) => ({ id, pts: [[x1, y1], [x2, y1], [x2, y2], [x1, y2]], name, size });
const tri = (id, ...pts) => ({ id, pts });
const the = (id, x, y) => ({ ...box(id, x, y, x + 60, y + 92, 'Thẻ', '6 × 9,2'), card: true });
const G = 7; // khe hở sau khi cắt rời

const ANIM = [
  { // Xanh 1
    regions: [
      { id: 'than', pts: [[0, 49], [90, 0], [180, 49], [180, 297], [0, 297]], name: 'THÂN', size: '18 × 29,7' },
      tri('a', [0, 0], [90, 0], [0, 49]), tri('b', [90, 0], [180, 0], [180, 49]),
      box('c', 180, 0, 210, 297),
    ],
    ops: [
      { cap: 'Đặt tờ A4 xanh theo chiều DỌC: rộng 21 cm, cao 29,7 cm.', dim: [[0, 0, 210, 0, '21 cm'], [0, 0, 0, 297, '29,7 cm']] },
      { cap: 'Đo từ mép trái 18 cm, kẻ đường dọc rồi cắt bỏ dải 3 cm.', dim: [[0, 150, 180, 150, '18 cm']], cut: [180, 0, 180, 297], on: 'than', drop: ['c'] },
      { cap: 'Mép trên: chấm đỉnh cách mép trái 9 cm.', dim: [[0, 0, 90, 0, '9 cm']], dots: [['than', 90, 0]] },
      { cap: 'Hai mép bên: chấm điểm vai cách mép trên 4,9 cm.', dim: [[0, 0, 0, 49, '4,9 cm'], [180, 0, 180, 49, '4,9 cm']], dots: [['than', 0, 49], ['than', 180, 49]] },
      { cap: 'Nối vai trái với đỉnh, cắt bỏ góc trái.', cut: [0, 49, 90, 0], on: 'than', drop: ['a'], away: [-25, -15] },
      { cap: 'Nối đỉnh với vai phải, cắt bỏ góc phải. Xong hình dáng Thân.', cut: [90, 0, 180, 49], on: 'than', drop: ['b'], away: [25, -15] },
      { cap: 'Kẻ chìm 2 vạch gáy trên: đo từ mép DƯỚI lên 22,8 cm và 22,5 cm (góc trên đã cắt nên đo từ dưới).', dim: [[35, 297, 35, 69, '22,8'], [145, 297, 145, 72, '22,5']], fold: [['than', 0, 69, 180, 69], ['than', 0, 72, 180, 72]] },
      { cap: 'Kẻ chìm 2 vạch gáy dưới: đo từ mép DƯỚI lên 11,3 cm và 11 cm.', dim: [[35, 297, 35, 184, '11,3'], [145, 297, 145, 187, '11']], fold: [['than', 0, 184, 180, 184], ['than', 0, 187, 180, 187]] },
      { cap: 'Xong tờ 1: Thân 18 × 29,7 cm.', done: true },
    ],
  },
  { // Xanh 2
    regions: [
      box('rf', 0, 0, 200, 105, 'CÁNH PHẢI', '20 × 10,5'), the('t0', 200, 0), box('o0', 200, 92, 260, 105), box('w1', 260, 0, 297, 105),
      box('lf', 0, 105, 175, 210, 'CÁNH TRÁI', '17,5 × 10,5'), the('t1', 175, 105), box('o1', 175, 197, 235, 210),
      the('t2', 235, 105), box('o2', 235, 197, 295, 210), box('w2', 295, 105, 297, 210),
    ],
    ops: [
      { cap: 'Đặt tờ A4 xanh theo chiều NGANG: rộng 29,7 cm, cao 21 cm.', dim: [[0, 0, 297, 0, '29,7 cm'], [0, 0, 0, 210, '21 cm']] },
      { cap: 'Đo từ mép trên 10,5 cm, cắt đôi tờ giấy theo chiều ngang.', dim: [[20, 0, 20, 105, '10,5 cm']], cut: [0, 105, 297, 105], on: 'rf', move: [['lf', 't1', 'o1', 't2', 'o2', 'w2'], 0, G] },
      { cap: 'Dải trên: đo từ mép trái 20 cm, cắt → được CÁNH PHẢI.', dim: [[0, 52, 200, 52, '20 cm']], cut: [200, 0, 200, 105], on: 'rf', move: [['t0', 'o0', 'w1'], G, 0] },
      { cap: 'Đo tiếp 6 cm, cắt bỏ phần thừa bên phải.', dim: [[200, 45, 260, 45, '6 cm']], cut: [260, 0, 260, 105], on: 't0', drop: ['w1'] },
      { cap: 'Cắt miếng 6 cm cho cao còn 9,2 cm → thẻ thứ 1.', dim: [[210, 0, 210, 92, '9,2 cm']], cut: [200, 92, 260, 92], on: 't0', drop: ['o0'], away: [0, 20] },
      { cap: 'Dải dưới: đo từ mép trái 17,5 cm, cắt → được CÁNH TRÁI.', dim: [[0, 157, 175, 157, '17,5 cm']], cut: [175, 105, 175, 210], on: 'lf', move: [['t1', 'o1', 't2', 'o2', 'w2'], G, 0] },
      { cap: 'Đo thêm 6 cm, cắt tách miếng thẻ.', dim: [[175, 150, 235, 150, '6 cm']], cut: [235, 105, 235, 210], on: 't1', move: [['t2', 'o2', 'w2'], G, 0] },
      { cap: 'Đo thêm 6 cm nữa, cắt bỏ mẩu 2 mm còn dư.', dim: [[235, 150, 295, 150, '6 cm']], cut: [295, 105, 295, 210], on: 't2', drop: ['w2'] },
      { cap: 'Cắt miếng 6 cm thứ nhất (cạnh Cánh trái) cho cao 9,2 cm → thẻ thứ 2. Không cắt vào Cánh trái.', dim: [[185, 105, 185, 197, '9,2 cm']], cut: [175, 197, 235, 197], on: 't1', drop: ['o1'], away: [0, 20] },
      { cap: 'Làm tương tự với miếng còn lại → thẻ thứ 3.', dim: [[245, 105, 245, 197, '9,2 cm']], cut: [235, 197, 295, 197], on: 't2', drop: ['o2'], away: [0, 20] },
      { cap: 'Cánh phải: kẻ chìm vạch gấp cách mép TRÁI 3 cm.', dim: [[0, 25, 30, 25, '3 cm']], fold: [['rf', 30, 0, 30, 105]] },
      { cap: 'Cánh trái: kẻ chìm vạch gấp cách mép PHẢI 3 cm.', dim: [[175, 130, 145, 130, '3 cm']], fold: [['lf', 145, 105, 145, 210]] },
      { cap: 'Bo tròn 2 góc bên PHẢI của 3 thẻ (bán kính khoảng 5 mm).', round: ['t0', 't1', 't2'] },
      { cap: 'Xong tờ 2: Cánh phải, Cánh trái, 3 thẻ xanh.', done: true },
    ],
  },
  { // Xanh 3
    regions: [
      box('giua', 0, 0, 168, 105, 'TẤM GIỮA', '16,8 × 10,5'), box('r', 168, 0, 210, 105),
      the('t', 0, 105), box('wa', 60, 105, 210, 197), box('wb', 0, 197, 210, 297),
    ],
    ops: [
      { cap: 'Đặt tờ A4 xanh thứ 3 theo chiều DỌC: 21 × 29,7 cm.', dim: [[0, 0, 210, 0, '21 cm'], [0, 0, 0, 297, '29,7 cm']] },
      { cap: 'Đo từ mép trên 10,5 cm, cắt ngang.', dim: [[25, 0, 25, 105, '10,5 cm']], cut: [0, 105, 210, 105], on: 'giua', move: [['t', 'wa', 'wb'], 0, G] },
      { cap: 'Dải trên: đo từ mép trái 16,8 cm, cắt → được TẤM GIỮA.', dim: [[0, 52, 168, 52, '16,8 cm']], cut: [168, 0, 168, 105], on: 'giua', drop: ['r'] },
      { cap: 'Phần dưới: đo xuống 9,2 cm, cắt ngang. Mảnh dưới để dành.', dim: [[25, 105, 25, 197, '9,2 cm']], cut: [0, 197, 210, 197], on: 't', move: [['wb'], 0, G], spare: ['wb'] },
      { cap: 'Đo 6 cm từ mép trái, cắt → được thẻ thứ 4.', dim: [[0, 150, 60, 150, '6 cm']], cut: [60, 105, 60, 197], on: 't', move: [['wa'], G, 0], spare: ['wa'] },
      { cap: 'Bo tròn 2 góc bên phải của thẻ.', round: ['t'] },
      { cap: 'Xong tờ 3: Tấm giữa, 1 thẻ. Đủ 4 thẻ xanh.', done: true },
    ],
  },
  { // Kem 1
    regions: [
      box('truot', 0, 0, 297, 92, 'THANH TRƯỢT', '29,7 × 9,2'),
      box('lot', 0, 92, 170, 192, 'LÓT ĐÁY', '17 × 10'), box('wl', 0, 192, 170, 210),
      the('t1', 170, 92), box('o1', 170, 184, 230, 210), the('t2', 230, 92), box('o2', 230, 184, 290, 210), box('wr', 290, 92, 297, 210),
    ],
    ops: [
      { cap: 'Đặt tờ A4 kem theo chiều NGANG: 29,7 × 21 cm.', dim: [[0, 0, 297, 0, '29,7 cm'], [0, 0, 0, 210, '21 cm']] },
      { cap: 'Đo từ mép trên 9,2 cm, cắt một dải dài hết tờ → THANH TRƯỢT.', dim: [[20, 0, 20, 92, '9,2 cm']], cut: [0, 92, 297, 92], on: 'truot', move: [['lot', 'wl', 't1', 'o1', 't2', 'o2', 'wr'], 0, G * 2] },
      { cap: 'Phần dưới: đo 17 cm từ mép trái, cắt dọc.', dim: [[0, 140, 170, 140, '17 cm']], cut: [170, 92, 170, 210], on: 'lot', move: [['t1', 'o1', 't2', 'o2', 'wr'], G, 0] },
      { cap: 'Cắt Lót đáy cho cao 10 cm → LÓT ĐÁY 17 × 10.', dim: [[25, 92, 25, 192, '10 cm']], cut: [0, 192, 170, 192], on: 'lot', drop: ['wl'], away: [0, 20] },
      { cap: 'Bên phải: đo 6 cm, cắt.', dim: [[170, 138, 230, 138, '6 cm']], cut: [230, 92, 230, 210], on: 't1', move: [['t2', 'o2', 'wr'], G, 0] },
      { cap: 'Đo thêm 6 cm, cắt bỏ mẩu thừa.', dim: [[230, 138, 290, 138, '6 cm']], cut: [290, 92, 290, 210], on: 't2', drop: ['wr'] },
      { cap: 'Cắt miếng thứ nhất cao 9,2 cm → thẻ kem 1.', dim: [[180, 92, 180, 184, '9,2 cm']], cut: [170, 184, 230, 184], on: 't1', drop: ['o1'], away: [0, 20] },
      { cap: 'Cắt miếng thứ hai cao 9,2 cm → thẻ kem 2.', dim: [[240, 92, 240, 184, '9,2 cm']], cut: [230, 184, 290, 184], on: 't2', drop: ['o2'], away: [0, 20] },
      { cap: 'Thanh trượt: đo từ mép TRÁI 15,7 cm, kẻ vạch gấp đầu tiên.', dim: [[0, 22, 157, 22, '15,7 cm']], fold: [['truot', 157, 0, 157, 92]] },
      { cap: 'Kẻ tiếp 8 vạch, mỗi vạch cách nhau đúng 1 cm: 16,7 → 23,7 cm. Đầu phải còn 6 cm.', dim: [[157, 70, 237, 70, '8 ô × 1 cm'], [237, 35, 297, 35, '6 cm']], fold: [167, 177, 187, 197, 207, 217, 227, 237].map(x => ['truot', x, 0, x, 92]) },
      { cap: 'Bo tròn 2 góc bên phải của 2 thẻ.', round: ['t1', 't2'] },
      { cap: 'Xong tờ 4: Thanh trượt, Lót đáy, 2 thẻ kem.', done: true },
    ],
  },
  { // Kem 2
    regions: [
      { id: 'nap', pts: [[0, 45], [85, 0], [170, 45], [170, 60], [0, 60]], name: 'LÓT NẮP', size: '17 × 6' },
      tri('a', [0, 0], [85, 0], [0, 45]), tri('b', [85, 0], [170, 0], [170, 45]), box('r', 170, 0, 210, 60),
      box('dai', 0, 60, 200, 85, 'ĐAI', '20 × 2,5'), box('sw', 200, 60, 210, 85),
      the('t1', 0, 85), the('t2', 60, 85), box('kw', 120, 85, 210, 177), box('duoi', 0, 177, 210, 297),
    ],
    ops: [
      { cap: 'Đặt tờ A4 kem thứ 2 theo chiều DỌC: 21 × 29,7 cm.', dim: [[0, 0, 210, 0, '21 cm'], [0, 0, 0, 297, '29,7 cm']] },
      { cap: 'Đo từ mép trên 6 cm, cắt ngang (dải cho Lót nắp).', dim: [[25, 0, 25, 60, '6 cm']], cut: [0, 60, 210, 60], on: 'nap', move: [['dai', 'sw', 't1', 't2', 'kw', 'duoi'], 0, G] },
      { cap: 'Đo thêm 2,5 cm, cắt ngang (dải cho Đai).', dim: [[25, 60, 25, 85, '2,5 cm']], cut: [0, 85, 210, 85], on: 'dai', move: [['t1', 't2', 'kw', 'duoi'], 0, G] },
      { cap: 'Đo thêm 9,2 cm, cắt ngang (dải cho 2 thẻ). Mảnh dưới để dành.', dim: [[150, 85, 150, 177, '9,2 cm']], cut: [0, 177, 210, 177], on: 't1', move: [['duoi'], 0, G], spare: ['duoi'] },
      { cap: 'Dải trên: đo từ mép trái 17 cm, cắt bỏ phần thừa.', dim: [[0, 30, 170, 30, '17 cm']], cut: [170, 0, 170, 60], on: 'nap', drop: ['r'] },
      { cap: 'Chấm đỉnh ở giữa (8,5 cm) và 2 vai cách mép trên 4,5 cm.', dim: [[0, 0, 85, 0, '8,5 cm'], [0, 0, 0, 45, '4,5 cm'], [170, 0, 170, 45, '4,5 cm']], dots: [['nap', 85, 0], ['nap', 0, 45], ['nap', 170, 45]] },
      { cap: 'Nối vai trái với đỉnh, cắt bỏ góc trái.', cut: [0, 45, 85, 0], on: 'nap', drop: ['a'], away: [-25, -15] },
      { cap: 'Nối đỉnh với vai phải, cắt bỏ góc phải → LÓT NẮP.', cut: [85, 0, 170, 45], on: 'nap', drop: ['b'], away: [25, -15] },
      { cap: 'Dải 2,5 cm: đo từ mép trái 20 cm, cắt → ĐAI 20 × 2,5.', dim: [[0, 72, 200, 72, '20 cm']], cut: [200, 60, 200, 85], on: 'dai', drop: ['sw'] },
      { cap: 'Đai: đo từ mép trái, đánh dấu gấp ở 3,8 cm và 13,5 cm. Gấp LỎNG, ướm thử rồi mới miết (số ước lượng).', dim: [[0, 66, 38, 66, '3,8'], [0, 80, 135, 80, '13,5']], fold: [['dai', 38, 60, 38, 85], ['dai', 135, 60, 135, 85]] },
      { cap: 'Dải 9,2 cm: đo từ mép trái 6 cm, cắt → thẻ kem 3.', dim: [[0, 130, 60, 130, '6 cm']], cut: [60, 85, 60, 177], on: 't1', move: [['t2', 'kw'], G, 0] },
      { cap: 'Đo thêm 6 cm, cắt → thẻ kem 4. Phần còn lại để dành.', dim: [[60, 130, 120, 130, '6 cm']], cut: [120, 85, 120, 177], on: 't2', move: [['kw'], G, 0], spare: ['kw'] },
      { cap: 'Bo tròn 2 góc bên phải của 2 thẻ.', round: ['t1', 't2'] },
      { cap: 'Xong tờ 5. Đủ bộ: 4 thẻ xanh + 4 thẻ kem. Sang mục "Làm từng bước"!', done: true },
    ],
  },
];

const clamp01 = v => Math.max(0, Math.min(1, v));
const seg = (p, a, b) => clamp01((p - a) / (b - a));
const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
const opSeconds = op => op.done ? 2.2 : op.cut ? 4.6 : op.fold ? 4 : op.round ? 3.2 : 3.4;

// trạng thái tích luỹ trước bước i
function stateAt(a, i) {
  const st = { off: {}, gone: new Set(), spare: new Set(), folds: [], dots: [], rounded: new Set() };
  a.regions.forEach(r => st.off[r.id] = [0, 0]);
  a.ops.slice(0, i).forEach(op => {
    if (op.move) op.move[0].forEach(id => { st.off[id][0] += op.move[1]; st.off[id][1] += op.move[2]; });
    (op.drop || []).forEach(id => st.gone.add(id));
    (op.spare || []).forEach(id => st.spare.add(id));
    if (op.fold) st.folds.push(...op.fold);
    if (op.dots) st.dots.push(...op.dots);
    (op.round || []).forEach(id => st.rounded.add(id));
  });
  return st;
}

// mảnh rời hẳn: không còn vùng nào cùng độ dời mà kề cạnh với nó
function isReady(a, i, r) {
  const st = stateAt(a, i);
  if (st.gone.has(r.id)) return false;
  const bb = q => { const x = q.pts.map(p => p[0]), y = q.pts.map(p => p[1]); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; };
  const A = bb(r);
  return !a.regions.some(o => {
    if (o === r || st.gone.has(o.id) || st.off[o.id].join() !== st.off[r.id].join()) return false;
    const B = bb(o), w = Math.min(A[2], B[2]) - Math.max(A[0], B[0]), h = Math.min(A[3], B[3]) - Math.max(A[1], B[1]);
    return w >= 0 && h >= 0 && (w > 0 || h > 0);
  });
}

function regionPath(r, rounded) {
  if (!rounded) return 'M' + r.pts.map(p => p.join(',')).join('L') + 'Z';
  const [x, y] = r.pts[0];
  return `M${x},${y}H${x + 55}a5,5 0 0 1 5,5V${y + 87}a5,5 0 0 1 -5,5H${x}Z`;
}

// thước kẻ có vạch mm, đặt dọc theo đoạn cần đo
function ruler([x1, y1, x2, y2, label], p, side) {
  if (p <= 0) return '';
  const len = Math.hypot(x2 - x1, y2 - y1), ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  const grow = ease(seg(p, .15, .75)), show = seg(p, 0, .15);
  let ticks = '';
  for (let mm = 0; mm <= len + .01; mm++) {
    const h = mm % 10 === 0 ? 5 : mm % 5 === 0 ? 3.6 : 2;
    ticks += `M${mm},2v${h}`;
  }
  let nums = '';
  const lat = Math.abs(ang) > 90 ? 180 : 0; // đo từ phải sang trái thì lật số cho khỏi ngược đầu
  for (let cm = 0; cm * 10 <= len + .01; cm++) if (len < 200 || cm % 2 === 0) nums += `<text x="${cm * 10}" y="11.6" font-size="3.8" transform="rotate(${lat} ${cm * 10} 10.2)">${cm}</text>`;
  const bx = (x1 + x2) / 2, by = (y1 + y2) / 2, w = label.length * 5.2 + 8;
  return `<g opacity="${show}">
    <g transform="translate(${x1},${y1}) rotate(${ang})">
      <rect x="-4" y="1.5" width="${len + 8}" height="12.5" rx="1.5" fill="#fff6c9" fill-opacity=".9" stroke="#b79a2d" stroke-width=".4"/>
      <path d="${ticks}" stroke="#5a4a10" stroke-width=".25"/>${nums}
      <line x1="0" y1="0" x2="${len * grow}" y2="0" stroke="#d0392b" stroke-width="1.3"/>
      <path d="M0,-5V6" stroke="#d0392b" stroke-width="1.2"/>
      <path d="M${len * grow},-5V6" stroke="#d0392b" stroke-width="1.2"/>
    </g>
    <g opacity="${seg(p, .6, .8)}" transform="translate(${bx},${by - 10 - (side || 0)})">
      <rect x="${-w / 2}" y="-8" width="${w}" height="13" rx="6.5" fill="#d0392b"/>
      <text y="1.8" font-size="9" font-weight="700" fill="#fff">${label}</text>
    </g></g>`;
}
const scissors = (x, y, ang, t) => {
  const o = 4 + 15 * Math.abs(Math.sin(t * 28));
  const half = s => `<g transform="rotate(${s * o})"><path d="M-2,0L19,${-s * .3}L-2,${s * 3.4}Z" fill="#d9dde2" stroke="#4a5058" stroke-width=".6"/>
    <path d="M-2,0L-11,${-s * 5}" stroke="#2f6bb3" stroke-width="2.6" fill="none"/><circle cx="-15" cy="${-s * 7.5}" r="4.6" fill="none" stroke="#2f6bb3" stroke-width="3"/></g>`;
  return `<g transform="translate(${x},${y}) rotate(${ang})">${half(1)}${half(-1)}<circle r="1.3" fill="#333"/></g>`;
};
const pencil = (x, y) => `<g transform="translate(${x},${y}) rotate(38)"><path d="M0,0L-3.2,-8H3.2Z" fill="#e8c9a0"/><path d="M0,0L-1.1,-2.8H1.1Z" fill="#333"/>
  <rect x="-3.2" y="-34" width="6.4" height="26" fill="#f2b632" stroke="#8a6212" stroke-width=".4"/><rect x="-3.2" y="-39" width="6.4" height="5" fill="#e98a8a"/></g>`;

function frame(si, i, p) {
  const a = ANIM[si], s = SHEETS[si], op = a.ops[i], st = stateAt(a, i), fill = PAPER[s.color];
  const hasDim = !!op.dim;
  const dimP = op.cut ? seg(p, 0, .4) : op.fold ? seg(p, 0, .45) : seg(p, 0, .7);
  const drawA = hasDim ? .4 : .02;
  const draw = op.cut ? ease(seg(p, drawA, .6)) : 0;
  const snip = op.cut ? seg(p, .6, .88) : 0;
  const sep = op.cut ? ease(seg(p, .88, 1)) : 0;
  const offNow = id => {
    let [x, y] = st.off[id];
    if (op.move && op.move[0].includes(id)) { x += op.move[1] * sep; y += op.move[2] * sep; }
    if (op.drop && op.drop.includes(id)) { const w = op.away || [18, 6]; x += w[0] * sep; y += w[1] * sep; }
    return [x, y];
  };
  const body = a.regions.filter(r => !st.gone.has(r.id)).map(r => {
    const [ox, oy] = offNow(r.id);
    const dropping = op.drop && op.drop.includes(r.id);
    const spare = st.spare.has(r.id) ? 1 : op.spare && op.spare.includes(r.id) ? sep : 0;
    const opacity = (dropping ? 1 - sep : 1) * (1 - .6 * spare);
    const rounding = op.round && op.round.includes(r.id);
    const isRound = st.rounded.has(r.id) || (rounding && p > .75);
    const xs = r.pts.map(q => q[0]), ys = r.pts.map(q => q[1]);
    const cx = r.id === 'truot' ? 78 : (Math.min(...xs) + Math.max(...xs)) / 2;
    const cy = (Math.min(...ys) + Math.max(...ys)) / 2 + (r.id === 'nap' ? 12 : 0);
    // viền cùng màu để các vùng chưa cắt trông liền một tờ
    let g = `<path d="${regionPath(r, isRound)}" fill="${fill}" stroke="${fill}" stroke-width=".7"/>`;
    // chỉ ghi tên khi mảnh đã rời hẳn thành phẩm
    if (r.name && isReady(a, p >= 1 ? i + 1 : i, r)) {
      g += `<path d="${regionPath(r, isRound)}" fill="none" stroke="#4d5a30" stroke-width=".5"/>`;
      g += r.id === 'dai' ? `<text x="${cx - 14}" y="${cy + 3}" font-size="7" font-weight="700">ĐAI 20 × 2,5</text>`
        : `<text x="${cx}" y="${cy}" font-size="${r.card ? 8 : 9}" font-weight="700">${r.name}</text><text x="${cx}" y="${cy + 10}" font-size="7">${r.size}</text>`;
    }
    st.folds.filter(f => f[0] === r.id).forEach(f => g += `<line x1="${f[1]}" y1="${f[2]}" x2="${f[3]}" y2="${f[4]}" stroke="#2f6b3a" stroke-width=".8" stroke-dasharray="3 2"/>`);
    st.dots.filter(d => d[0] === r.id && !op.done).forEach(d => g += `<circle cx="${d[1]}" cy="${d[2]}" r="2" fill="#d0392b"/>`);
    if (rounding && p <= .75) {
      const [x, y] = r.pts[0], t = seg(p, .15, .75);
      g += `<path d="M${x + 55},${y}a5,5 0 0 1 5,5M${x + 60},${y + 87}a5,5 0 0 1 -5,5" fill="none" stroke="#d0392b" stroke-width="1.4"/>`;
      g += t < .5 ? scissors(x + 58, y + 2, 45, t) : scissors(x + 58, y + 90, 135, t);
    }
    return `<g transform="translate(${ox},${oy})" opacity="${opacity}">${g}</g>`;
  }).join('');

  let over = '';
  const ref = op.on ? offNow(op.on) : [0, 0];
  if (op.dim && !(op.cut && p > .6)) {
    // thước bám theo mảnh đang đo
    over += op.dim.map((d, k) => {
      const owner = a.regions.find(r => !st.gone.has(r.id) && r.name && within(r, (d[0] + d[2]) / 2, (d[1] + d[3]) / 2));
      const o = op.on ? st.off[op.on] : owner ? st.off[owner.id] : [0, 0];
      return `<g transform="translate(${o[0]},${o[1]})">${ruler(d, dimP, k % 2 ? 4 : 0)}</g>`;
    }).join('');
  }
  if (op.cut && p > drawA && sep === 0) {
    const [x1, y1, x2, y2] = op.cut, X = t => x1 + (x2 - x1) * t, Y = t => y1 + (y2 - y1) * t;
    let g = `<line x1="${x1}" y1="${y1}" x2="${X(draw)}" y2="${Y(draw)}" stroke="#444" stroke-width=".8" stroke-dasharray="4 2"/>`;
    if (snip > 0) g += `<line x1="${x1}" y1="${y1}" x2="${X(snip)}" y2="${Y(snip)}" stroke="#d0392b" stroke-width="1.6"/>` + scissors(X(snip), Y(snip), Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, snip);
    else g += pencil(X(draw), Y(draw));
    over += `<g transform="translate(${ref[0]},${ref[1]})">${g}</g>`;
  }
  if (op.fold && p > .45) {
    const n = op.fold.length, t = seg(p, .45, .96) * n;
    op.fold.forEach((f, k) => {
      const u = clamp01(t - k);
      if (!u) return;
      const [id, x1, y1, x2, y2] = f, o = st.off[id], x = x1 + (x2 - x1) * u, y = y1 + (y2 - y1) * u;
      over += `<g transform="translate(${o[0]},${o[1]})"><line x1="${x1}" y1="${y1}" x2="${x}" y2="${y}" stroke="#2f6b3a" stroke-width=".9" stroke-dasharray="3 2"/>${u < 1 ? pencil(x, y) : ''}</g>`;
    });
  }
  if (op.dots) op.dots.forEach((d, k) => {
    if (p > .65 + k * .08) { const o = st.off[d[0]]; over += `<circle cx="${d[1] + o[0]}" cy="${d[2] + o[1]}" r="${2 + 5 * (1 - seg(p, .65 + k * .08, .95))}" fill="#d0392b"/>`; }
  });
  return `<svg viewBox="-38 -38 ${s.w + 94} ${s.h + 94}" font-family="system-ui,sans-serif" text-anchor="middle" fill="#222">${body}${over}</svg>`;
}
function within(r, x, y) {
  const xs = r.pts.map(q => q[0]), ys = r.pts.map(q => q[1]);
  return x >= Math.min(...xs) && x <= Math.max(...xs) && y >= Math.min(...ys) && y <= Math.max(...ys);
}

/* ===== điều khiển ===== */
function mountCutter(root) {
  const q = s => root.querySelector(s);
  let si = 0, i = 0, p = 1, playing = false, last = 0, speed = 1, raf = 0;
  q('.cut-tabs').innerHTML = SHEETS.map((s, k) => `<button data-sheet="${k}"><span class="sw" style="background:${PAPER[s.color]}"></span>Tờ ${k + 1}</button>`).join('');
  function chrome() {
    const ops = ANIM[si].ops;
    q('.cut-title').textContent = `Tờ ${si + 1}/5 · ${SHEETS[si].title}`;
    q('.cut-list').innerHTML = ops.map((o, k) => `<li><button data-op="${k}" class="${k === i ? 'on' : ''}">${o.cap}</button></li>`).join('');
    root.querySelectorAll('[data-sheet]').forEach(b => b.classList.toggle('on', +b.dataset.sheet === si));
    q('.cut-cap').innerHTML = `<b>Bước ${i + 1}/${ops.length}.</b> ${ops[i].cap}`;
  }
  function paint() {
    q('.cut-stage').innerHTML = frame(si, i, p);
    q('.cut-bar i').style.width = ((i + p) / ANIM[si].ops.length * 100) + '%';
  }
  function go(s, k, prog) { si = s; i = k; p = prog; chrome(); paint(); }
  function setPlay(v) {
    playing = v; q('[data-act=play]').textContent = v ? '⏸ Dừng' : '▶ Xem cắt';
    q('[data-act=play]').classList.toggle('main', true);
    cancelAnimationFrame(raf);
    if (v) { last = performance.now(); raf = requestAnimationFrame(loop); }
  }
  let hold = 0;
  function loop(now) {
    if (!playing) return;
    const dt = Math.min(.1, Math.max(0, (now - last) / 1000)) * speed; last = now;
    if (p < 1) { p = Math.min(1, p + dt / opSeconds(ANIM[si].ops[i])); hold = 0; paint(); }
    else if ((hold += dt) > .7) {
      hold = 0;
      if (i < ANIM[si].ops.length - 1) go(si, i + 1, 0);
      else if (si < ANIM.length - 1) go(si + 1, 0, 0);
      else return setPlay(false);
    }
    raf = requestAnimationFrame(loop);
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const ops = ANIM[si].ops;
    if (b.dataset.sheet) { go(+b.dataset.sheet, 0, 0); setPlay(true); }
    else if (b.dataset.op) { go(si, +b.dataset.op, 0); setPlay(true); }
    else if (b.dataset.act === 'play') {
      if (playing) return setPlay(false);
      if (p >= 1) { if (i === ops.length - 1) go(si === ANIM.length - 1 ? 0 : si, 0, 0); else if (i === 0) go(si, 0, 0); }
      setPlay(true);
    }
    else if (b.dataset.act === 'prev') { setPlay(false); if (i > 0) go(si, i - 1, .58); else if (si > 0) go(si - 1, ANIM[si - 1].ops.length - 1, 1); }
    else if (b.dataset.act === 'next') { setPlay(false); if (i < ops.length - 1) go(si, i + 1, .58); else if (si < ANIM.length - 1) go(si + 1, 0, .8); }
    else if (b.dataset.speed) { speed = +b.dataset.speed; root.querySelectorAll('[data-speed]').forEach(x => x.classList.toggle('on', x === b)); }
  });
  q('.cut-bar').addEventListener('click', e => {
    const r = e.currentTarget.getBoundingClientRect(), v = clamp01((e.clientX - r.left) / r.width) * ANIM[si].ops.length;
    const k = Math.min(ANIM[si].ops.length - 1, Math.floor(v));
    setPlay(false); go(si, k, clamp01(v - k));
  });
  go(0, 0, 1);
  return { go, stop: () => setPlay(false) };
}

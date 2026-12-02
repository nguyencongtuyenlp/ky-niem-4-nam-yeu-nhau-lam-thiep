// Cắt và xếp ảnh lên A4. Đơn vị mm. Cùng số với bảng "Cỡ ảnh cần in" trong index.html.
// n = thứ tự người xem thấy; thẻ nhận ảnh n được dán thứ 9-n, n lẻ là thẻ kem.
const dayThe = (group, pre, tag, w, round) => [1, 2, 3, 4, 5, 6, 7, 8].map(n => ({ id: pre + n, group, n, w, h: 88, round, tag: `${tag} ${n} · thẻ ${n % 2 ? 'kem' : 'xanh'} · dán thứ ${9 - n}` }));
const SLOTS = [
  ...dayThe('truoc', 't', 'TRƯỚC', 56, 'phai'),
  ...dayThe('sau', 's', 'SAU', 46, 'trai'), // mặt sau là ảnh gương: 2 góc bo nằm bên trái
  { id: 'lot', group: 'lot', w: 166, h: 96, tag: 'LÓT ĐÁY' },
  { id: 'trai', group: 'trai', w: 140, h: 100, tag: 'CÁNH TRÁI' },
  { id: 'phai', group: 'phai', w: 165, h: 100, tag: 'CÁNH PHẢI' },
];

// Lề dưới 14 mm: nhiều máy in phun ở nhà không in được sát đáy. Thanh đo 5 cm nằm trên đầu trang.
const PAGE = { w: 210, h: 297, mx: 7, top: 11, bottom: 14, gap: 3 };

// Xếp theo hàng, giữ nguyên thứ tự ảnh để số chạy liền qua các trang.
function layout(sel) {
  const pages = [];
  for (const s of sel) {
    let row;
    for (const p of pages) if ((row = p.rows.find(r => r.h >= s.h && r.x + s.w <= PAGE.w - PAGE.mx))) break;
    if (!row) {
      let p = pages.find(p => p.y + s.h <= PAGE.h - PAGE.bottom);
      if (!p) pages.push(p = { y: PAGE.top, rows: [], items: [] });
      p.rows.push(row = { x: PAGE.mx, y: p.y, h: s.h, page: p });
      p.y += s.h + PAGE.gap;
    }
    row.page.items.push({ id: s.id, x: row.x, y: row.y, w: s.w, h: s.h });
    row.x += s.w + PAGE.gap;
  }
  return pages.map(p => p.items);
}

// Vùng cắt trên ảnh gốc (px): phủ kín ô, phóng theo zoom, tâm (cx, cy) tính theo phần của ảnh.
function cropRect(W, H, w, h, v) {
  const a = w / h;
  let sw = W, sh = W / a;
  if (sh > H) { sh = H; sw = H * a; }
  sw /= v.zoom; sh /= v.zoom;
  const kep = (t, max) => Math.max(0, Math.min(max, t));
  return { sx: kep(v.cx * W - sw / 2, W - sw), sy: kep(v.cy * H - sh / 2, H - sh), sw, sh, dpi: sw / (w / 25.4) };
}

// đường viền ảnh (px), bo 3 mm phía mép ngoài của thẻ
function vien(ctx, x, y, w, h, round, k) {
  const r = 3 * k;
  ctx.beginPath();
  if (round) ctx.roundRect(x, y, w, h, round === 'phai' ? [0, r, r, 0] : [r, 0, 0, r]);
  else ctx.rect(x, y, w, h);
}

function veAnh(ctx, img, view, s, x, y, k) {
  const c = cropRect(img.width, img.height, s.w, s.h, view);
  ctx.save();
  vien(ctx, x * k, y * k, s.w * k, s.h * k, s.round, k);
  ctx.clip();
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, c.sx, c.sy, c.sw, c.sh, x * k, y * k, s.w * k, s.h * k);
  ctx.restore();
}

// Vẽ một trang A4. k = px trên 1 mm; lay(id) trả về { img, view }.
function veTrang(ctx, k, items, lay, so, tong) {
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  for (const it of items) {
    const s = SLOTS.find(s => s.id === it.id), { img, view } = lay(it.id);
    veAnh(ctx, img, view, s, it.x, it.y, k);
    vien(ctx, it.x * k, it.y * k, it.w * k, it.h * k, s.round, k);
    ctx.strokeStyle = '#8a8a8a'; ctx.lineWidth = .2 * k; ctx.stroke();
    ctx.fillStyle = '#777'; ctx.font = `${2 * k}px system-ui,sans-serif`; ctx.textBaseline = 'alphabetic';
    ctx.fillText(s.tag, it.x * k, (it.y - .7) * k);
  }
  const y = 5.5;
  ctx.fillStyle = '#000';
  ctx.fillRect(7 * k, (y - .1) * k, 50 * k, .2 * k);
  ctx.fillRect((7 - .1) * k, (y - 1.2) * k, .2 * k, 2.4 * k);
  ctx.fillRect((57 - .1) * k, (y - 1.2) * k, .2 * k, 2.4 * k);
  ctx.font = `${2.4 * k}px system-ui,sans-serif`; ctx.textBaseline = 'middle';
  ctx.fillText(`Thanh bên trái phải dài đúng 5 cm (in 100% / Actual size) · trang ${so}/${tong}`, 60 * k, 4 * k);
  ctx.fillText('Cắt theo viền xám. Cắt tấm nào GHI NGAY SỐ vào lưng tấm đó.', 60 * k, 7 * k);
}

// PDF tối giản: mỗi trang là một ảnh JPEG phủ kín khổ A4. pages = [{ bytes, w, h }]
function buildPDF(pages) {
  const parts = [], offs = [];
  let len = 0;
  const push = b => { if (typeof b === 'string') b = Uint8Array.from(b, c => c.charCodeAt(0)); parts.push(b); len += b.length; };
  const obj = (n, head, stream) => {
    offs[n] = len;
    push(`${n} 0 obj\n${head}\n`);
    if (stream) { push('stream\n'); push(stream); push('\nendstream\n'); }
    push('endobj\n');
  };
  push('%PDF-1.4\n%\xff\xff\xff\xff\n');
  obj(1, '<< /Type /Catalog /Pages 2 0 R /ViewerPreferences << /PrintScaling /None >> >>');
  obj(2, `<< /Type /Pages /Kids [${pages.map((_, i) => `${3 + i * 3} 0 R`).join(' ')}] /Count ${pages.length} >>`);
  pages.forEach((p, i) => {
    const n = 3 + i * 3, ve = 'q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';
    obj(n, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 ${n + 2} 0 R >> >> /Contents ${n + 1} 0 R >>`);
    obj(n + 1, `<< /Length ${ve.length} >>`, ve);
    obj(n + 2, `<< /Type /XObject /Subtype /Image /Width ${p.w} /Height ${p.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.bytes.length} >>`, p.bytes);
  });
  const xref = len;
  push(`xref\n0 ${offs.length}\n0000000000 65535 f \n` + offs.slice(1).map(o => `${String(o).padStart(10, '0')} 00000 n \n`).join(''));
  push(`trailer\n<< /Size ${offs.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  const out = new Uint8Array(len);
  let at = 0;
  parts.forEach(b => { out.set(b, at); at += b.length; });
  return out;
}

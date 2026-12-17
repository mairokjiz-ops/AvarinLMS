// === LINE Flex ดีไซน์ 2027 ===
// ชุดสี โลโก้ และชิ้นส่วนที่ใช้ร่วมกัน + ตัวแปลงธีมให้ Flex แบบเก่าทุกอัน
// ไฟล์นี้ไม่พึ่งอะไรในระบบ จึงเรียกจาก node เพื่อดูตัวอย่างได้

export const P27 = Object.freeze({
  acc: '#1268d3', accSoft: '#e3efff', accInk: '#0b52ad',
  ink: '#0f1d35', mute: '#5a6a84', faint: '#8a99b3',
  sunk: '#edf3fc', line: '#e2eaf6', white: '#ffffff',
  green: '#dcf5e5', greenInk: '#087838', greenBtn: '#0a8a3e',
  amber: '#ffecdc', amberInk: '#c2500f',
  pink: '#ffe4df', pinkInk: '#c8281a', redBtn: '#e8401c',
  sky: '#e0f2fe', skyInk: '#0369a1'
});

export const LOGO27 = 'https://mairokjiz-ops.github.io/AvarinLMS/assets/avarin_logo_2027.png';

const TONES: any = {
  blue: [P27.accSoft, P27.accInk],
  green: [P27.green, P27.greenInk],
  amber: [P27.amber, P27.amberInk],
  pink: [P27.pink, P27.pinkInk],
  sky: [P27.sky, P27.skyInk],
  gray: [P27.sunk, P27.mute]
};
export function tone27(name: string) { return TONES[name] || TONES.gray; }

// หัวการ์ด: โลโก้ + ป้ายเล็กด้านขวา + หัวข้อ + คำอธิบาย
export function header27(kicker: string, title: string, sub?: string, titleSize?: string) {
  const top: any = {
    type: 'box', layout: 'horizontal', alignItems: 'center',
    contents: [
      { type: 'image', url: LOGO27, size: '96px', aspectRatio: '406:102', aspectMode: 'fit', align: 'start', flex: 0 },
      { type: 'filler' }
    ]
  };
  if (kicker) top.contents.push(pill27(kicker, 'blue'));
  const c: any[] = [top, { type: 'text', text: title, size: titleSize || 'xl', weight: 'bold', color: P27.ink, margin: 'lg', wrap: true }];
  if (sub) c.push({ type: 'text', text: sub, size: 'sm', color: P27.mute, margin: 'xs', wrap: true });
  return { type: 'box', layout: 'vertical', backgroundColor: P27.white, paddingAll: '20px', paddingBottom: '8px', contents: c };
}

export function pill27(text: string, toneName: string) {
  const t = tone27(toneName);
  return {
    type: 'box', layout: 'vertical', flex: 0, backgroundColor: t[0], cornerRadius: '999px',
    paddingTop: '4px', paddingBottom: '4px', paddingStart: '12px', paddingEnd: '12px',
    contents: [{ type: 'text', text: text, size: 'xs', weight: 'bold', color: t[1], align: 'center' }]
  };
}

export function section27(label: string) {
  return { type: 'text', text: label, size: 'xs', weight: 'bold', color: P27.faint, margin: 'xl' };
}

// ปุ่มแบบการ์ดสี่เหลี่ยม (ใช้ในเมนู) action: {type:'postback'|'uri'|'message', ...}
export function tile27(icon: string, label: string, toneName: string, action: any, note?: string) {
  const t = tone27(toneName);
  const c: any[] = [
    { type: 'text', text: icon, size: 'xl' },
    { type: 'text', text: label, size: 'sm', weight: 'bold', color: t[1], wrap: true, margin: 'sm' }
  ];
  if (note) c.push({ type: 'text', text: note, size: 'xxs', color: P27.mute, margin: 'xs' });
  return { type: 'box', layout: 'vertical', flex: 1, backgroundColor: t[0], cornerRadius: '16px', paddingAll: '12px', action: action, contents: c };
}

export function grid27(tiles: any[]) {
  const rows: any[] = [];
  for (let i = 0; i < tiles.length; i += 2) {
    const pair = [tiles[i], tiles[i + 1] || { type: 'box', layout: 'vertical', flex: 1, contents: [] }];
    rows.push({ type: 'box', layout: 'horizontal', spacing: 'sm', margin: 'sm', contents: pair });
  }
  return { type: 'box', layout: 'vertical', contents: rows };
}

export function row27(label: string, val: string) {
  return {
    type: 'box', layout: 'horizontal', margin: 'md',
    contents: [
      { type: 'text', text: label, size: 'sm', color: P27.mute, flex: 3 },
      { type: 'text', text: String(val == null || val === '' ? '-' : val), size: 'sm', color: P27.ink, flex: 5, wrap: true, weight: 'bold' }
    ]
  };
}

export function btn27(label: string, action: any, kind?: string) {
  const b: any = { type: 'button', height: 'sm', action: Object.assign({ label: label }, action) };
  if (kind === 'secondary') { b.style = 'secondary'; b.color = P27.sunk; }
  else if (kind === 'link') { b.style = 'link'; b.color = P27.acc; }
  else { b.style = 'primary'; b.color = kind === 'green' ? P27.greenBtn : kind === 'red' ? P27.redBtn : P27.acc; }
  return b;
}

export function backBtn27() { return btn27('กลับเมนูหลัก', { type: 'postback', data: 'action=portal' }, 'secondary'); }

export function bubble27(header: any, bodyContents: any[], footerContents?: any[]) {
  const b: any = {
    type: 'bubble', size: 'mega', _t27: true,
    header: header,
    body: { type: 'box', layout: 'vertical', paddingAll: '20px', paddingTop: '8px', contents: bodyContents }
  };
  if (footerContents && footerContents.length) {
    b.footer = { type: 'box', layout: 'vertical', spacing: 'sm', paddingAll: '16px', paddingTop: '0px', contents: footerContents };
  }
  return b;
}

// ── เมนูหลัก ────────────────────────────────────────────────
// opts: { firstName, subtitle, webUrl, isManager, canSchedule, can: (cap)=>bool }
export function portal27(opts: any) {
  const web = String(opts.webUrl || '').replace(/#.*$/, '');
  const uri = (hash: string) => ({ type: 'uri', uri: web + hash });
  const pb = (data: string) => ({ type: 'postback', data: data });
  const can = opts.can || (() => true);
  const body: any[] = [];

  body.push(section27('การลา'));
  body.push(grid27([
    tile27('📝', 'ยื่นใบลา', 'blue', pb('action=submit_leave_start')),
    tile27('📊', 'สิทธิ์วันลาคงเหลือ', 'green', pb('action=check_quota')),
    tile27('🔍', 'สถานะใบลาล่าสุด', 'sky', pb('action=check_status')),
    can('calendar.view_own|calendar.view_department|calendar.view_all') ? tile27('🗓️', 'ปฏิทินลา', 'amber', uri('#/calendar'), 'เปิดในเว็บ') : null
  ].filter(Boolean)));

  body.push(section27('เบิกจ่าย'));
  body.push(grid27([
    can('expense.create_own') ? tile27('💰', 'เบิกค่าใช้จ่าย', 'blue', pb('action=expense_start')) : null,
    tile27('📋', 'รายการเบิกของฉัน', 'gray', pb('action=expense_my_list')),
    tile27('⏱️', 'เบิกค่าล่วงเวลา', 'amber', uri('#/expenses/overtime'), 'เปิดในเว็บ'),
    can('mission.create_own|mission.view_own') ? tile27('🚗', 'งานออกนอกพื้นที่', 'sky', uri('#/missions'), 'เปิดในเว็บ') : null
  ].filter(Boolean)));

  body.push(section27('ร้านและสาขา'));
  body.push(grid27([
    opts.canSchedule ? tile27('📅', 'ตารางงานของฉัน', 'blue', pb('action=check_schedule')) : null,
    tile27('🏆', 'ค่าคอมเดือนนี้', 'green', { type: 'message', text: 'ค่าคอม' }),
    tile27('🏠', 'การเช่าและสัญญา', 'gray', uri('#/rentals'), 'เปิดในเว็บ')
  ].filter(Boolean)));

  if (opts.isManager) {
    body.push(section27('รออนุมัติ'));
    body.push(grid27([
      tile27('📥', 'ใบลารออนุมัติ', 'pink', pb('action=pending_leaves')),
      tile27('🧾', 'ใบเบิกรออนุมัติ', 'amber', pb('action=expense_pending')),
      can('setting.manage|leave.adjust_quota') ? tile27('👥', 'สรุปวันลาทุกคน', 'blue', uri('#/leave-summary'), 'เปิดในเว็บ') : null,
      opts.canCommAll ? tile27('🏆', 'ค่าคอมรวมทุกคน', 'green', { type: 'message', text: 'คอมรวม' }) : null
    ].filter(Boolean)));
  }

  return {
    type: 'flex',
    altText: 'เมนูหลัก Avarin',
    contents: bubble27(
      header27('เมนูหลัก', 'สวัสดี, ' + (opts.firstName || ''), opts.subtitle || ''),
      body,
      [btn27('เปิดระบบบนเว็บ', { type: 'uri', uri: web || 'https://mairokjiz-ops.github.io/AvarinLMS/' })]
    )
  };
}

// ── สิทธิ์วันลาคงเหลือ ─────────────────────────────────────
// items: [{ key, label, used, limit, remaining, percent }]
const LEAVE_LOOK: any = {
  sick: ['🤒', 'pink'], personal: ['💼', 'amber'], annual: ['🏖️', 'green'],
  compensatory: ['⏳', 'blue'], work_offday: ['💪', 'sky']
};
export function quota27(fyBE: any, items: any[]) {
  const cards = items.map((s: any) => {
    const look = LEAVE_LOOK[s.key] || ['📝', 'gray'];
    const t = tone27(look[1]);
    const overBy = Math.round((Number(s.used) - Number(s.limit)) * 100) / 100;
    const over = Number(s.limit) > 0 && overBy > 0;
    const pct = Math.max(0, Math.min(100, Number(s.percent) || 0));
    const bar: any = { type: 'box', layout: 'vertical', backgroundColor: P27.white, height: '6px', cornerRadius: '3px', margin: 'md', contents: [] };
    if (pct > 0) bar.contents.push({ type: 'box', layout: 'vertical', backgroundColor: t[1], width: pct + '%', height: '6px', cornerRadius: '3px', contents: [] });
    else bar.contents.push({ type: 'filler' });
    return {
      type: 'box', layout: 'vertical', backgroundColor: t[0], cornerRadius: '16px', paddingAll: '16px', margin: 'sm',
      contents: [
        {
          type: 'box', layout: 'horizontal', alignItems: 'center',
          contents: [
            { type: 'text', text: look[0] + '  ' + s.label, size: 'sm', weight: 'bold', color: t[1], flex: 1 },
            { type: 'text', text: 'ใช้ไป', size: 'xs', color: P27.mute, flex: 0, margin: 'sm' },
          ]
        },
        {
          type: 'box', layout: 'horizontal', alignItems: 'flex-end', margin: 'sm',
          contents: [
            { type: 'text', text: over ? 'เกินสิทธิ์ ' + overBy + ' วัน' : 'เหลือ ' + s.remaining + ' / ' + s.limit + ' วัน', size: 'xs', color: over ? P27.pinkInk : P27.mute, flex: 1, gravity: 'bottom' },
            { type: 'text', text: String(s.used), size: '3xl', weight: 'bold', color: t[1], flex: 0 },
            { type: 'text', text: ' วัน', size: 'sm', color: t[1], flex: 0, gravity: 'bottom', margin: 'xs' }
          ]
        },
        bar
      ]
    };
  });
  return {
    type: 'flex',
    altText: 'สิทธิ์วันลาคงเหลือ ปี ' + fyBE,
    contents: bubble27(header27('ปี ' + fyBE, 'สิทธิ์วันลาของคุณ', 'ตัวเลขใหญ่คือจำนวนวันที่ลาไปแล้วในปีนี้'), cards, [backBtn27()])
  };
}

// ── สถานะใบลาล่าสุด ───────────────────────────────────────
// d: { leaveNo, typeLabel, dateRange, duration, reason, statusLabel, tone(amber|sky|indigo|emerald|rose|slate), comments:[{who,text}] }
const STATUS_TONE27: any = { amber: 'amber', sky: 'sky', indigo: 'blue', emerald: 'green', rose: 'pink', slate: 'gray' };
export function status27(d: any) {
  const toneName = STATUS_TONE27[d.tone] || 'gray';
  const t = tone27(toneName);
  const body: any[] = [
    {
      type: 'box', layout: 'vertical', backgroundColor: t[0], cornerRadius: '16px', paddingAll: '16px', margin: 'md',
      contents: [
        { type: 'text', text: 'สถานะตอนนี้', size: 'xs', color: P27.mute },
        { type: 'text', text: d.statusLabel, size: 'xxl', weight: 'bold', color: t[1], margin: 'xs', wrap: true }
      ]
    },
    row27('เลขที่ใบลา', d.leaveNo),
    row27('ประเภท', d.typeLabel),
    row27('วันที่ลา', d.dateRange),
    row27('จำนวน', d.duration),
    row27('เหตุผล', d.reason)
  ];
  if (d.comments && d.comments.length) {
    body.push({ type: 'separator', margin: 'lg', color: P27.line });
    body.push(section27('ความเห็น'));
    d.comments.forEach((c: any) => {
      body.push({
        type: 'box', layout: 'vertical', backgroundColor: P27.sunk, cornerRadius: '12px', paddingAll: '12px', margin: 'sm',
        contents: [
          { type: 'text', text: c.who, size: 'xs', weight: 'bold', color: P27.mute },
          { type: 'text', text: c.text, size: 'sm', color: P27.ink, wrap: true, margin: 'xs' }
        ]
      });
    });
  }
  return {
    type: 'flex',
    altText: 'สถานะใบลาล่าสุด: ' + d.statusLabel,
    contents: bubble27(header27('ใบลาล่าสุด', d.typeLabel, d.dateRange), body, [backBtn27()])
  };
}

// ── ตัวแปลงธีม: ใช้กับ Flex แบบเก่าทุกอันก่อนส่ง ─────────────
const DARK_HEADER = /^#(0f172a|1e1b4b|1e293b|4f46e5|065f46|0f766e|991b1b|b45309|047857|5b21b6|0d9488|334155)$/i;
const TEXT_MAP: any = {
  '#0f172a': P27.ink, '#1e293b': P27.ink, '#334155': P27.ink, '#111827': P27.ink,
  '#475569': P27.mute, '#64748b': P27.mute, '#94a3b8': P27.faint,
  '#10b981': P27.greenInk, '#059669': P27.greenInk, '#047857': P27.greenInk, '#065f46': P27.greenInk, '#0f766e': P27.greenInk, '#0d9488': P27.greenInk, '#14b8a6': P27.greenInk, '#34d399': P27.greenInk,
  '#f59e0b': P27.amberInk, '#d97706': P27.amberInk, '#b45309': P27.amberInk, '#ea580c': P27.amberInk, '#fbbf24': P27.amberInk,
  '#ef4444': P27.pinkInk, '#dc2626': P27.pinkInk, '#991b1b': P27.pinkInk,
  '#4f46e5': P27.acc, '#6366f1': P27.acc, '#818cf8': P27.acc, '#3b82f6': P27.acc, '#5b21b6': P27.acc, '#7c3aed': P27.acc,
  '#0284c7': P27.skyInk, '#0891b2': P27.skyInk, '#38bdf8': P27.skyInk
};
const BG_MAP: any = {
  '#f8fafc': P27.sunk, '#f1f5f9': P27.sunk, '#f3f4f6': P27.sunk, '#e2e8f0': P27.line,
  '#f0fdf4': P27.green, '#ecfdf5': P27.green, '#d1fae5': P27.green,
  '#f5f3ff': P27.accSoft, '#eef2ff': P27.accSoft, '#e0e7ff': P27.accSoft, '#c7d2fe': P27.accSoft,
  '#fee2e2': P27.pink, '#fef2f2': P27.pink, '#fde68a': P27.amber, '#fffbeb': P27.amber, '#fef3c7': P27.amber,
  '#f0f9ff': P27.sky, '#e0f2fe': P27.sky, '#99f6e4': P27.green
};
const RED_BTN = /^#(ef4444|dc2626|991b1b|b91c1c|f43f5e)$/i;

function mapColor(map: any, c: any) {
  if (typeof c !== 'string') return c;
  const k = c.toLowerCase();
  if (map[k]) return map[k];
  // สีแบบมีความโปร่งใส เช่น #4f46e51a
  if (/^#[0-9a-f]{8}$/.test(k) && map[k.slice(0, 7)]) return map[k.slice(0, 7)] + k.slice(7);
  return c;
}

function themeNode(n: any, inDarkHeader: boolean) {
  if (!n || typeof n !== 'object') return;
  if (Array.isArray(n)) { n.forEach((x) => themeNode(x, inDarkHeader)); return; }
  if (n.type === 'text' || n.type === 'span') {
    if (!inDarkHeader) n.color = mapColor(TEXT_MAP, n.color);
    else if (n.color && String(n.color).toLowerCase() !== '#ffffff') n.color = '#cfe2ff';
  } else if (n.type === 'button') {
    const c = String(n.color || '').toLowerCase();
    // สีปุ่มตามความหมายของปุ่ม: ยืนยัน/อนุมัติ = เขียว, ไม่อนุมัติ/ลบ = แดง, ที่เหลือ = น้ำเงินแบรนด์
    const lb = String((n.action && n.action.label) || '');
    if (n.style === 'primary') n.color = /ไม่อนุมัติ|ปฏิเสธ|ลบ/.test(lb) ? P27.redBtn : /อนุมัติ|ยืนยัน|บันทึก/.test(lb) ? P27.greenBtn : P27.acc;
    else if (n.style === 'secondary') n.color = P27.sunk;
    else if (n.style === 'link') n.color = RED_BTN.test(c) ? P27.pinkInk : P27.acc;
  } else if (n.type === 'separator') {
    n.color = P27.line;
  } else if (n.type === 'box') {
    if (n.backgroundColor && !inDarkHeader) n.backgroundColor = mapColor(BG_MAP, n.backgroundColor);
    if (n.borderColor) n.borderColor = mapColor(BG_MAP, mapColor(TEXT_MAP, n.borderColor));
  }
  if (n.contents) themeNode(n.contents, inDarkHeader);
}

// หัวการ์ดแบบเก่าที่เป็นข้อความล้วน (ป้ายเล็ก + หัวข้อ [+ บรรทัดย่อย]) → หัวการ์ด 2027
// รองรับทั้งข้อความวางตรงๆ และแถวแนวนอน (หัวข้อซ้าย + ป้ายสถานะขวา)
function rebuildHeader(h: any) {
  const texts: any[] = [];
  let ok = true;
  (function walk(list: any[]) {
    (list || []).forEach((n: any) => {
      if (!ok || !n) return;
      if (n.type === 'text' && n.text) texts.push(n);
      else if (n.type === 'box') walk(n.contents);
      else if (n.type !== 'filler' && n.type !== 'separator') ok = false;
    });
  })(h.contents);
  if (!ok || !texts.length || texts.length > 4) return null;
  let kicker = '', rest = texts.slice();
  const small = (t: any) => /^(xxs|xs)$/.test(t.size || '');
  if (rest.length > 1 && small(rest[0])) kicker = rest.shift().text;
  const title = rest.shift();
  if (!title) return null;
  const sub = rest.map((t: any) => t.text).join(' · ');
  // ป้ายภาษาอังกฤษตัวใหญ่แบบเก่า (LEAVE QUOTA SUMMARY) ไม่ช่วยคนอ่าน ใช้คำว่า Avarin แทน
  if (/^[A-Z0-9 &|·\-_/]+$/.test(kicker) || /^avarin$/i.test(kicker)) kicker = '';
  return header27(kicker.length > 22 ? kicker.slice(0, 21) + '…' : kicker, title.text, sub || undefined, 'lg');
}

function themeBubble(b: any) {
  if (!b || b.type !== 'bubble') return;
  if (b._t27) { delete b._t27; return; }
  ['header', 'hero', 'body', 'footer'].forEach((k) => {
    const part = b[k];
    if (!part || part.type !== 'box') return;
    const bg = String(part.backgroundColor || '').toLowerCase();
    const rebuilt = k === 'header' ? rebuildHeader(part) : null;
    if (rebuilt) {
      b.header = rebuilt;
    } else if (k === 'header' && DARK_HEADER.test(bg)) {
      part.backgroundColor = P27.acc;
      themeNode(part.contents, true);
    } else {
      themeNode(part, false);
    }
  });
  if (b.styles) {
    Object.keys(b.styles).forEach((k) => {
      const s = b.styles[k];
      if (s && s.backgroundColor) s.backgroundColor = DARK_HEADER.test(s.backgroundColor) ? P27.acc : mapColor(BG_MAP, s.backgroundColor);
      if (s && s.separatorColor) s.separatorColor = P27.line;
    });
  }
}

// รับ array ของ message แล้วแปลง Flex ทุกอันเป็นธีม 2027 (แก้ในที่)
export function theme27(messages: any[]) {
  (messages || []).forEach((m: any) => {
    if (!m || m.type !== 'flex' || !m.contents) return;
    const c = m.contents;
    if (c.type === 'carousel') (c.contents || []).forEach(themeBubble);
    else themeBubble(c);
  });
  return messages;
}

// ════════════════════════════════════════════════════════════
// ขั้นตอนยื่นลา / เบิกค่าใช้จ่าย (2027)
// fmt: { date(iso)->'17 ธ.ค. 2569', leaveType(key)->label, expenseType(key)->label,
//        money(n)->'1,250.00', quota: { sick: {remaining, limit}, ... } }
// ════════════════════════════════════════════════════════════

function progress27(step: number, total: number) {
  const segs: any[] = [];
  for (let i = 1; i <= total; i++) {
    segs.push({ type: 'box', layout: 'vertical', flex: 1, height: '4px', cornerRadius: '2px', backgroundColor: i <= step ? P27.acc : P27.line, contents: [] });
  }
  return {
    type: 'box', layout: 'vertical', margin: 'md',
    contents: [
      { type: 'box', layout: 'horizontal', spacing: 'xs', contents: segs },
      { type: 'text', text: 'ขั้นตอน ' + step + ' จาก ' + total, size: 'xxs', color: P27.faint, margin: 'sm' }
    ]
  };
}

// กล่องสรุป "เลือกไว้แล้ว"
function picked27(rows: any[]) {
  const list = rows.filter((r) => r && r[1]);
  if (!list.length) return null;
  return {
    type: 'box', layout: 'vertical', backgroundColor: P27.sunk, cornerRadius: '12px', paddingAll: '12px', margin: 'md',
    contents: list.map((r, i) => ({
      type: 'box', layout: 'horizontal', margin: i ? 'sm' : 'none',
      contents: [
        { type: 'text', text: r[0], size: 'xs', color: P27.mute, flex: 2 },
        { type: 'text', text: String(r[1]), size: 'xs', color: P27.ink, weight: 'bold', flex: 4, wrap: true }
      ]
    }))
  };
}

// ช่องบอกให้พิมพ์ในแชต
function typeHere27(hint: string) {
  return {
    type: 'box', layout: 'horizontal', backgroundColor: P27.accSoft, cornerRadius: '12px', paddingAll: '12px', margin: 'lg', alignItems: 'center',
    contents: [
      { type: 'text', text: '⌨️', size: 'lg', flex: 0 },
      { type: 'text', text: hint, size: 'sm', color: P27.accInk, weight: 'bold', wrap: true, margin: 'md', flex: 1 }
    ]
  };
}

function chips27(texts: string[]) {
  return {
    type: 'box', layout: 'vertical', margin: 'md', spacing: 'sm',
    contents: texts.map((t) => ({
      type: 'box', layout: 'vertical', backgroundColor: P27.white, borderWidth: '1px', borderColor: P27.line, cornerRadius: '999px',
      paddingTop: '8px', paddingBottom: '8px', paddingStart: '16px', paddingEnd: '16px',
      action: { type: 'message', label: t.slice(0, 20), text: t },
      contents: [{ type: 'text', text: t, size: 'sm', color: P27.ink, wrap: true }]
    }))
  };
}

function stepCard27(o: any) {
  const body: any[] = [progress27(o.step, o.total)];
  const pk = picked27(o.picked || []);
  if (pk) { body.push(section27('เลือกไว้แล้ว')); body.push(pk); }
  (o.content || []).forEach((c: any) => c && body.push(c));
  const msg: any = {
    type: 'flex',
    altText: o.flow + ' · ' + o.title,
    contents: bubble27(header27(o.flow, o.title, o.hint, 'lg'), body, [btn27('ยกเลิก', { type: 'postback', data: o.cancelData }, 'secondary')])
  };
  if (o.quickReply) msg.quickReply = o.quickReply;
  return msg;
}

const LEAVE_REASON_EXAMPLES: any = {
  sick: ['ไม่สบาย มีไข้', 'ไปพบแพทย์ตามนัด', 'ปวดท้อง อาหารเป็นพิษ'],
  personal: ['ติดต่อราชการ', 'ธุระครอบครัว', 'พาคนในบ้านไปหาหมอ'],
  annual: ['พักผ่อนประจำปี', 'เดินทางต่างจังหวัด', 'ท่องเที่ยวกับครอบครัว']
};

export function leaveStep27(state: any, fmt: any) {
  const isHour = state.leave_unit === 'hour';
  const total = isHour ? 6 : 5;
  const cancel = 'action=submit_cancel';
  const picked = [
    ['ประเภท', state.leave_type ? fmt.leaveType(state.leave_type) : ''],
    ['รูปแบบ', state.leave_unit ? (isHour ? 'รายชั่วโมง' : 'เต็มวัน') : ''],
    [isHour ? 'วันที่' : 'วันเริ่ม', state.start_date ? fmt.date(state.start_date) : ''],
    ['วันสิ้นสุด', !isHour && state.step === 'enter_reason' && state.end_date ? fmt.date(state.end_date) : ''],
    ['เวลา', state.start_time ? state.start_time + (state.end_time ? ' – ' + state.end_time : '') : '']
  ];
  const base = { flow: 'ยื่นใบลา', total: total, cancelData: cancel, picked: picked };
  const pickBtn = (label: string, data: string, mode: string, extra?: any) =>
    ({ type: 'box', layout: 'vertical', margin: 'lg', contents: [btn27(label, Object.assign({ type: 'datetimepicker', data: data, mode: mode }, extra || {}))] });

  switch (state.step) {
    case 'select_type': {
      const q = fmt.quota || {};
      const note = (k: string) => q[k] ? 'เหลือ ' + q[k].remaining + ' / ' + q[k].limit + ' วัน' : undefined;
      return stepCard27(Object.assign({}, base, {
        step: 1, total: 5, picked: [], title: 'ลาประเภทไหน', hint: 'เลือกประเภทการลาที่ต้องการ',
        content: [grid27([
          tile27('🤒', 'ลาป่วย', 'pink', { type: 'postback', data: 'action=submit_select_type&type=sick' }, note('sick')),
          tile27('💼', 'ลากิจส่วนตัว', 'amber', { type: 'postback', data: 'action=submit_select_type&type=personal' }, note('personal')),
          tile27('🏖️', 'ลาพักร้อน', 'green', { type: 'postback', data: 'action=submit_select_type&type=annual' }, note('annual'))
        ])]
      }));
    }
    case 'select_unit':
      return stepCard27(Object.assign({}, base, {
        step: 2, total: 5, title: 'ลาแบบไหน', hint: 'ลาทั้งวัน หรือลาเป็นชั่วโมง',
        content: [grid27([
          tile27('📅', 'เต็มวัน / หลายวัน', 'blue', { type: 'postback', data: 'action=submit_select_unit&unit=day' }),
          tile27('⏱️', 'รายชั่วโมง', 'sky', { type: 'postback', data: 'action=submit_select_unit&unit=hour' })
        ])]
      }));
    case 'select_start_date':
      return stepCard27(Object.assign({}, base, {
        step: 3, title: isHour ? 'ลาวันไหน' : 'เริ่มลาวันไหน', hint: 'กดปุ่มด้านล่างเพื่อเปิดปฏิทิน',
        content: [pickBtn('เลือกวันที่', 'action=submit_select_start_date', 'date', fmt.today ? { initial: fmt.today } : null)]
      }));
    case 'select_end_date':
      return stepCard27(Object.assign({}, base, {
        step: 4, title: 'ลาถึงวันไหน', hint: 'ถ้าลาวันเดียว เลือกวันเดียวกับวันเริ่ม',
        content: [pickBtn('เลือกวันสิ้นสุด', 'action=submit_select_end_date', 'date', { initial: state.start_date, min: state.start_date })]
      }));
    case 'select_start_time':
      return stepCard27(Object.assign({}, base, {
        step: 4, title: 'เริ่มลากี่โมง', hint: 'เวลาทำงาน 08:30 – 20:00',
        content: [pickBtn('เลือกเวลาเริ่ม', 'action=submit_select_start_time', 'time', { initial: '08:30', min: '08:30', max: '20:00' })]
      }));
    case 'select_end_time':
      return stepCard27(Object.assign({}, base, {
        step: 5, title: 'ลาถึงกี่โมง', hint: 'ต้องหลังเวลาเริ่ม ' + (state.start_time || ''),
        content: [pickBtn('เลือกเวลาสิ้นสุด', 'action=submit_select_end_time', 'time', { initial: state.start_time || '08:30', min: state.start_time || '08:30', max: '20:00' })]
      }));
    case 'enter_reason':
      return stepCard27(Object.assign({}, base, {
        step: total, title: 'เหตุผลการลา', hint: 'ขั้นตอนสุดท้ายก่อนตรวจสอบ',
        content: [typeHere27('พิมพ์เหตุผลส่งมาในแชตนี้ได้เลย หรือแตะตัวอย่างด้านล่าง'), chips27(LEAVE_REASON_EXAMPLES[state.leave_type] || LEAVE_REASON_EXAMPLES.personal)]
      }));
  }
  return null;
}

export function expenseStep27(state: any, fmt: any) {
  const cancel = 'action=expense_cancel';
  const picked = [
    ['ประเภท', state.expense_type ? fmt.expenseType(state.expense_type) : ''],
    ['บริษัท', state.company ? String(state.company).replace(/^บริษัท\s*/, '').replace(/\s*จำกัด$/, '') : ''],
    ['วันที่จ่าย', state.expense_date ? fmt.date(state.expense_date) : ''],
    ['ยอดเงิน', state.amount ? fmt.money(state.amount) + ' บาท' : ''],
    ['รายละเอียด', state.step === 'expense_enter_receipt' ? state.description : '']
  ];
  const base = { flow: 'เบิกค่าใช้จ่าย', total: 6, cancelData: cancel, picked: picked };
  const pb = (data: string) => ({ type: 'postback', data: data });
  switch (state.step) {
    case 'expense_select_type':
      return stepCard27(Object.assign({}, base, {
        step: 1, picked: [], title: 'เบิกค่าอะไร', hint: 'เลือกประเภทค่าใช้จ่าย',
        content: [grid27([
          tile27('🚕', 'ค่าเดินทาง', 'sky', pb('action=expense_select_type&type=travel')),
          tile27('🍱', 'ค่าอาหาร', 'amber', pb('action=expense_select_type&type=meal')),
          tile27('🏨', 'ค่าที่พัก', 'green', pb('action=expense_select_type&type=lodging')),
          tile27('🧾', 'ค่าวัสดุ / อุปกรณ์', 'blue', pb('action=expense_select_type&type=office')),
          tile27('📝', 'อื่นๆ', 'gray', pb('action=expense_select_type&type=other'))
        ])]
      }));
    case 'expense_select_company':
      return stepCard27(Object.assign({}, base, {
        step: 2, title: 'เบิกในนามบริษัทไหน', hint: 'ดูชื่อบริษัทบนใบเสร็จ',
        content: [{
          type: 'box', layout: 'vertical', margin: 'lg', spacing: 'sm',
          contents: [
            tile27('🏢', 'บจก. เอวริณทร์ อินเตอร์กรุ๊ป', 'blue', pb('action=expense_select_company&company=บริษัท เอวริณทร์ อินเตอร์กรุ๊ป จำกัด')),
            tile27('🏢', 'บจก. สปอร์ต ไตรตัน', 'green', pb('action=expense_select_company&company=บริษัท สปอร์ต ไตรตัน จำกัด'))
          ]
        }]
      }));
    case 'expense_select_date':
      return stepCard27(Object.assign({}, base, {
        step: 3, title: 'จ่ายเงินวันไหน', hint: 'วันที่บนใบเสร็จ',
        content: [{ type: 'box', layout: 'vertical', margin: 'lg', contents: [btn27('เลือกวันที่จ่าย', Object.assign({ type: 'datetimepicker', data: 'action=expense_select_date', mode: 'date' }, fmt.today ? { initial: fmt.today, max: fmt.today } : {}))] }]
      }));
    case 'expense_enter_amount':
      return stepCard27(Object.assign({}, base, {
        step: 4, title: 'จ่ายไปเท่าไหร่', hint: 'ใส่เฉพาะตัวเลข',
        content: [typeHere27('พิมพ์จำนวนเงินในแชต เช่น 350 หรือ 1250.50')]
      }));
    case 'expense_enter_description':
      return stepCard27(Object.assign({}, base, {
        step: 5, title: 'ค่าอะไร', hint: 'สั้นๆ ให้ผู้อนุมัติเข้าใจ',
        content: [typeHere27('พิมพ์รายละเอียด เช่น ค่ารถไปประชุม หรือค่าอาหารระหว่างออกงาน')]
      }));
    case 'expense_enter_receipt':
      return stepCard27(Object.assign({}, base, {
        step: 6, title: 'แนบใบเสร็จ', hint: 'ส่งรูปได้สูงสุด 4 รูป',
        content: [
          typeHere27('ส่งรูปใบเสร็จมาในแชต หรือแตะปุ่มกล้องด้านล่าง'),
          { type: 'box', layout: 'vertical', margin: 'md', contents: [btn27('ไม่แนบใบเสร็จ', { type: 'message', text: 'ข้าม' }, 'link')] }
        ],
        quickReply: { items: [
          { type: 'action', action: { type: 'camera', label: 'ถ่ายรูป' } },
          { type: 'action', action: { type: 'cameraRoll', label: 'เลือกจากอัลบั้ม' } },
          { type: 'action', action: { type: 'message', label: 'ไม่แนบ', text: 'ข้าม' } }
        ] }
      }));
  }
  return null;
}

// ── ตรวจสอบก่อนส่ง ─────────────────────────────────────────
// o: { flow, title, big:{label, value, unit, tone}, rows:[[label,val]], confirmLabel, confirmData, cancelData, note }
export function confirm27(o: any) {
  const t = tone27(o.big && o.big.tone || 'blue');
  const body: any[] = [];
  if (o.big) {
    body.push({
      type: 'box', layout: 'vertical', backgroundColor: t[0], cornerRadius: '16px', paddingAll: '16px', margin: 'md',
      contents: [
        { type: 'text', text: o.big.label, size: 'xs', color: P27.mute },
        {
          type: 'box', layout: 'baseline', margin: 'xs',
          contents: [
            { type: 'text', text: String(o.big.value), size: '3xl', weight: 'bold', color: t[1], flex: 0 },
            { type: 'text', text: ' ' + (o.big.unit || ''), size: 'sm', color: t[1], flex: 0, margin: 'sm' }
          ]
        }
      ]
    });
  }
  (o.rows || []).forEach((r: any) => body.push(row27(r[0], r[1])));
  if (o.note) body.push({ type: 'text', text: o.note, size: 'xs', color: P27.mute, wrap: true, margin: 'lg' });
  return {
    type: 'flex', altText: o.flow + ' · ' + o.title,
    contents: bubble27(header27(o.flow, o.title, 'ตรวจข้อมูลอีกครั้งก่อนส่ง', 'lg'), body, [
      btn27(o.confirmLabel, { type: 'postback', data: o.confirmData }, 'green'),
      btn27('ยกเลิก', { type: 'postback', data: o.cancelData }, 'secondary')
    ])
  };
}

// ── ส่งสำเร็จ ───────────────────────────────────────────────
// o: { flow, title, docNo, statusLabel, rows, nextLabel, nextData, note }
export function done27(o: any) {
  const body: any[] = [{
    type: 'box', layout: 'horizontal', backgroundColor: P27.green, cornerRadius: '16px', paddingAll: '16px', margin: 'md', alignItems: 'center',
    contents: [
      { type: 'box', layout: 'vertical', flex: 0, width: '40px', height: '40px', cornerRadius: '20px', backgroundColor: P27.greenBtn, justifyContent: 'center',
        contents: [{ type: 'text', text: '✓', color: P27.white, size: 'lg', weight: 'bold', align: 'center' }] },
      { type: 'box', layout: 'vertical', margin: 'md', flex: 1, contents: [
        { type: 'text', text: o.docNo || '-', size: 'md', weight: 'bold', color: P27.greenInk },
        { type: 'text', text: o.statusLabel || 'ส่งแล้ว', size: 'xs', color: P27.greenInk, margin: 'xs' }
      ] }
    ]
  }];
  (o.rows || []).forEach((r: any) => body.push(row27(r[0], r[1])));
  if (o.note) body.push({ type: 'text', text: o.note, size: 'xs', color: P27.mute, wrap: true, margin: 'lg' });
  const foot: any[] = [];
  if (o.nextLabel) foot.push(btn27(o.nextLabel, { type: 'postback', data: o.nextData }));
  foot.push(backBtn27());
  return { type: 'flex', altText: o.flow + ' · ' + o.title, contents: bubble27(header27(o.flow, o.title, undefined, 'lg'), body, foot) };
}

// ── ยกเลิกแล้ว ──────────────────────────────────────────────
export function cancelled27(flow: string, restartData: string) {
  return {
    type: 'flex', altText: 'ยกเลิก' + flow + 'แล้ว',
    contents: bubble27(header27(flow, 'ยกเลิกแล้ว', 'ไม่มีข้อมูลถูกส่งเข้าระบบ', 'lg'), [{ type: 'filler' }], [
      btn27('เริ่ม' + flow + 'ใหม่', { type: 'postback', data: restartData }),
      backBtn27()
    ])
  };
}

// ── ใบลารออนุมัติ (การ์ดละใบ) ──────────────────────────────
// items: [{ id, name, sub, typeKey, typeLabel, duration, dateText, reason }]
export function leaveApprovals27(items: any[], webUrl: string) {
  const bubbles = items.map((it: any) => {
    const look = LEAVE_LOOK[it.typeKey] || ['📝', 'gray'];
    const t = tone27(look[1]);
    return bubble27(header27('รออนุมัติ', it.name, it.sub, 'lg'), [
      {
        type: 'box', layout: 'horizontal', backgroundColor: t[0], cornerRadius: '16px', paddingAll: '16px', margin: 'md', alignItems: 'center',
        contents: [
          { type: 'text', text: look[0] + '  ' + it.typeLabel, size: 'sm', weight: 'bold', color: t[1], flex: 1, wrap: true },
          { type: 'text', text: it.duration, size: 'xl', weight: 'bold', color: t[1], flex: 0 }
        ]
      },
      row27('วันที่ลา', it.dateText),
      row27('เหตุผล', it.reason)
    ], [
      { type: 'box', layout: 'horizontal', spacing: 'sm', contents: [
        btn27('ไม่อนุมัติ', { type: 'postback', data: 'action=leave_decision&id=' + it.id + '&decision=rejected' }, 'red'),
        btn27('อนุมัติ', { type: 'postback', data: 'action=leave_decision&id=' + it.id + '&decision=approved' }, 'green')
      ] },
      btn27('ดูรายละเอียดบนเว็บ', { type: 'uri', uri: String(webUrl || '').replace(/#.*$/, '') + '#/leaves/inbox' }, 'link')
    ]);
  });
  return { type: 'flex', altText: 'ใบลารออนุมัติ ' + items.length + ' ใบ', contents: { type: 'carousel', contents: bubbles } };
}

// ── ใบเบิกรออนุมัติ ────────────────────────────────────────
// items: [{ id, docNo, name, typeLabel, amount, desc }]
export function expenseApprovals27(items: any[], fmt: any, webUrl: string) {
  if (!items.length) {
    return { type: 'flex', altText: 'ไม่มีใบเบิกรออนุมัติ', contents: bubble27(header27('รออนุมัติ', 'ไม่มีใบเบิกค้าง', 'ทุกใบได้รับการพิจารณาแล้ว', 'lg'), [{ type: 'filler' }], [backBtn27()]) };
  }
  const bubbles = items.map((it: any) => bubble27(header27('ใบเบิกรออนุมัติ', it.name, it.docNo, 'lg'), [
    {
      type: 'box', layout: 'vertical', backgroundColor: P27.amber, cornerRadius: '16px', paddingAll: '16px', margin: 'md',
      contents: [
        { type: 'text', text: it.typeLabel, size: 'xs', color: P27.amberInk, weight: 'bold' },
        { type: 'box', layout: 'baseline', margin: 'xs', contents: [
          { type: 'text', text: fmt.money(it.amount), size: '3xl', weight: 'bold', color: P27.amberInk, flex: 0 },
          { type: 'text', text: ' บาท', size: 'sm', color: P27.amberInk, flex: 0, margin: 'sm' }
        ] }
      ]
    },
    row27('รายละเอียด', it.desc)
  ], [
    { type: 'box', layout: 'horizontal', spacing: 'sm', contents: [
      btn27('ไม่อนุมัติ', { type: 'postback', data: 'action=expense_decision&id=' + encodeURIComponent(it.id) + '&decision=rejected' }, 'red'),
      btn27('อนุมัติ', { type: 'postback', data: 'action=expense_decision&id=' + encodeURIComponent(it.id) + '&decision=approved' }, 'green')
    ] },
    btn27('ดูใบเสร็จบนเว็บ', { type: 'uri', uri: String(webUrl || '').replace(/#.*$/, '') + '#/expenses/pending' }, 'link')
  ]));
  return { type: 'flex', altText: 'ใบเบิกรออนุมัติ ' + items.length + ' ใบ', contents: { type: 'carousel', contents: bubbles } };
}

// ════════════════════════════════════════════════════════════
// ค่าคอมหน้าร้าน (สูตรเดียวกับหน้าเว็บ 2027 และ storefront_sales.html)
// ════════════════════════════════════════════════════════════
export const COM27_API = 'https://avrstockapi-production.up.railway.app';
const COM27_SPECIAL = ['fitletic', 'feetures', 'skin', 'spenco'];
const TH_MONTHS = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];

function com27Rates(step: string) {
  if (step === 'level2') return { name: 'Level 2', g: 1.10, ng: 1.70, isNew: false };
  if (step === 'level3') return { name: 'Level 3', g: 1.20, ng: 2.10, isNew: false };
  if (step === 'level_new' || step === 'new') return { name: 'Level พิเศษ', g: 0.50, ng: 1.00, isNew: true };
  return { name: 'Level 1', g: 1.05, ng: 1.60, isNew: false };
}
function com27IsSpecial(x: any) {
  const b = String(x.brandKey || '').toLowerCase();
  return COM27_SPECIAL.indexOf(b) >= 0 || x.categoryId === 5 || String(x.categoryName || '').toLowerCase().indexOf('shoe') >= 0;
}
export function com27Calc(off: any, steps: any) {
  const r = com27Rates(steps[off.officerId] || steps[String(off.officerId)] || 'level1');
  const gadget = off.netGadgetSales !== undefined ? off.netGadgetSales : (off.gadgetSales || 0);
  const nonGadget = off.netNonGadgetSales !== undefined ? off.netNonGadgetSales : (off.nonGadgetSales || 0);
  const pickup = off.netPickupShopSales !== undefined ? off.netPickupShopSales : (off.pickupShopSales || 0);
  let gComm = 0, ngComm = 0, fixed = 0;
  const pComm = pickup * 0.002;
  if (r.isNew) {
    gComm = gadget * 0.50 / 100;
    let sp = 0, ot = 0;
    if (off.items && off.items.length) {
      off.items.forEach((it: any) => {
        if (it.isPickupShop || it.commType === 'gadget') return;
        const amt = (it.netSales !== undefined ? it.netSales : it.totalSales) || 0;
        if (com27IsSpecial(it)) sp += amt; else ot += amt;
      });
      (off.creditNotes || []).forEach((cn: any) => {
        if (cn.isPickupShop || cn.commType === 'gadget') return;
        if (com27IsSpecial(cn)) sp -= (cn.returnAmount || 0); else ot -= (cn.returnAmount || 0);
      });
    } else {
      sp = off.fixedBrandSales || 0;
      ot = Math.max(0, nonGadget - sp);
    }
    ngComm = (Math.max(0, sp) * 1.5 + Math.max(0, ot) * 1.0) / 100;
  } else {
    gComm = gadget * r.g / 100;
    ngComm = nonGadget * r.ng / 100;
    fixed = off.fixedBrandCommTotal || 0;
  }
  const netSales = off.netSales !== undefined ? off.netSales : ((off.grossSales || off.totalSales || 0) - (off.returnSales || 0));
  return { total: gComm + ngComm + pComm + fixed, netSales: netSales, level: r.name };
}

// ข้อมูลจาก API → รายชื่อเรียงตามค่าคอม (เฉพาะคนที่ได้ค่าคอม)
export function com27Rank(data: any) {
  const steps = (data && data.officerSteps) || {};
  return ((data && data.officers) || [])
    .map((o: any) => ({ o: o, c: com27Calc(o, steps) }))
    .filter((x: any) => Math.round(x.c.total * 100) > 0)
    .sort((a: any, b: any) => b.c.total - a.c.total);
}

function baht27(n: number) { return '฿' + Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function monthLabel27(y: number, m: number) { return TH_MONTHS[m - 1] + ' ' + (y + 543); }
function prevMonth27(y: number, m: number) { return m === 1 ? (y - 1) + '-12' : y + '-' + String(m - 1).padStart(2, '0'); }
function nextMonth27(y: number, m: number) { return m === 12 ? (y + 1) + '-01' : y + '-' + String(m + 1).padStart(2, '0'); }

function monthNav27(y: number, m: number, isCurrent: boolean, scope: string, webUrl: string) {
  const row: any[] = [btn27('‹ เดือนก่อน', { type: 'postback', data: 'action=comm_month&scope=' + scope + '&m=' + prevMonth27(y, m) }, 'secondary')];
  if (!isCurrent) row.push(btn27('เดือนถัดไป ›', { type: 'postback', data: 'action=comm_month&scope=' + scope + '&m=' + nextMonth27(y, m) }, 'secondary'));
  return [
    { type: 'box', layout: 'horizontal', spacing: 'sm', contents: row },
    btn27('ดูทุกคนในเว็บ', { type: 'uri', uri: String(webUrl || '').replace(/#.*$/, '') + '#/commission-special' }, 'link')
  ];
}

// o: { y, m, isCurrent, ranked, me (ชื่อผู้ใช้), matchFn(officer)->bool, webUrl, error }
export function commissionMine27(o: any) {
  const label = monthLabel27(o.y, o.m);
  const idx = o.error ? -1 : o.ranked.findIndex((x: any) => o.matchFn(x.o));
  const body: any[] = [];
  if (o.error) {
    body.push(typeHere27Note('ดึงข้อมูลจากระบบสต็อกไม่สำเร็จ ลองใหม่อีกครั้งในอีกสักครู่', 'pink'));
  } else if (idx < 0) {
    body.push(typeHere27Note('ยังไม่มีค่าคอมของคุณในเดือนนี้', 'gray'));
  } else {
    const x = o.ranked[idx];
    body.push({
      type: 'box', layout: 'vertical', backgroundColor: P27.green, cornerRadius: '16px', paddingAll: '16px', margin: 'md',
      contents: [
        { type: 'text', text: 'ค่าคอมสุทธิ', size: 'xs', color: P27.greenInk },
        { type: 'text', text: baht27(x.c.total), size: '3xl', weight: 'bold', color: P27.greenInk, margin: 'xs' }
      ]
    });
    body.push(row27('ยอดขายสุทธิ', baht27(x.c.netSales)));
    body.push(row27('ระดับ', x.c.level));
    body.push(row27('อันดับ', (idx + 1) + ' จาก ' + o.ranked.length + ' คน'));
    body.push(row27('สาขา', x.o.allBranchNames || x.o.branchDisplayName || x.o.branchName || '-'));
  }
  if (o.isCurrent && !o.error) body.push({ type: 'text', text: 'เดือนนี้ยังไม่จบ ตัวเลขยังเปลี่ยนได้', size: 'xs', color: P27.amberInk, margin: 'lg' });
  return {
    type: 'flex', altText: 'ค่าคอมหน้าร้าน ' + label,
    contents: bubble27(header27('ค่าคอมหน้าร้าน', label, o.me, 'lg'), body, monthNav27(o.y, o.m, o.isCurrent, 'me', o.webUrl))
  };
}

export function commissionAll27(o: any) {
  const label = monthLabel27(o.y, o.m);
  const body: any[] = [];
  if (o.error) {
    body.push(typeHere27Note('ดึงข้อมูลจากระบบสต็อกไม่สำเร็จ ลองใหม่อีกครั้งในอีกสักครู่', 'pink'));
  } else if (!o.ranked.length) {
    body.push(typeHere27Note('ยังไม่มีใครได้ค่าคอมในเดือนนี้', 'gray'));
  } else {
    const total = o.ranked.reduce((s: number, x: any) => s + x.c.total, 0);
    body.push({
      type: 'box', layout: 'vertical', backgroundColor: P27.accSoft, cornerRadius: '16px', paddingAll: '16px', margin: 'md',
      contents: [
        { type: 'text', text: 'ค่าคอมรวม · ' + o.ranked.length + ' คน', size: 'xs', color: P27.accInk },
        { type: 'text', text: baht27(total), size: '3xl', weight: 'bold', color: P27.accInk, margin: 'xs' }
      ]
    });
    o.ranked.slice(0, 20).forEach((x: any, i: number) => {
      const top = i < 3;
      body.push({
        type: 'box', layout: 'horizontal', alignItems: 'center', margin: 'md',
        contents: [
          { type: 'box', layout: 'vertical', flex: 0, width: '24px', height: '24px', cornerRadius: '12px', justifyContent: 'center', backgroundColor: top ? P27.amber : P27.sunk,
            contents: [{ type: 'text', text: String(i + 1), size: 'xs', weight: 'bold', align: 'center', color: top ? P27.amberInk : P27.mute }] },
          { type: 'box', layout: 'vertical', flex: 1, margin: 'md', contents: [
            { type: 'text', text: (x.o.officerName || '-') + (x.o.nickName ? ' (' + x.o.nickName + ')' : ''), size: 'sm', weight: 'bold', color: P27.ink },
            { type: 'text', text: x.o.allBranchNames || x.o.branchDisplayName || x.o.branchName || '-', size: 'xxs', color: P27.mute }
          ] },
          { type: 'text', text: baht27(x.c.total), size: 'sm', weight: 'bold', color: P27.greenInk, flex: 0 }
        ]
      });
    });
    if (o.ranked.length > 20) body.push({ type: 'text', text: 'และอีก ' + (o.ranked.length - 20) + ' คน ดูทั้งหมดในเว็บ', size: 'xs', color: P27.mute, margin: 'lg' });
  }
  if (o.isCurrent && !o.error) body.push({ type: 'text', text: 'เดือนนี้ยังไม่จบ ตัวเลขยังเปลี่ยนได้', size: 'xs', color: P27.amberInk, margin: 'lg' });
  return {
    type: 'flex', altText: 'ค่าคอมหน้าร้านรวม ' + label,
    contents: bubble27(header27('ค่าคอมรวม', label, 'พนักงานหน้าร้าน สาขา 2 · 7 · 9 หักคืนสินค้าแล้ว', 'lg'), body, monthNav27(o.y, o.m, o.isCurrent, 'all', o.webUrl))
  };
}

function typeHere27Note(text: string, toneName: string) {
  const t = tone27(toneName);
  return { type: 'box', layout: 'vertical', backgroundColor: t[0], cornerRadius: '16px', paddingAll: '16px', margin: 'md',
    contents: [{ type: 'text', text: text, size: 'sm', weight: 'bold', color: t[1], wrap: true }] };
}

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
      can('setting.manage|leave.adjust_quota') ? tile27('👥', 'สรุปวันลาทุกคน', 'blue', uri('#/leave-summary'), 'เปิดในเว็บ') : null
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

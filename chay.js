// Phần chạy: các mục, khung bấm thử, sơ đồ, kịch bản.
{
const $ = (s, g = document) => g.querySelector(s), $$ = (s, g = document) => [...g.querySelectorAll(s)];
const trang = $('#trang');
let cur = { id: 't01', tt: '', lop: null, ltt: '' }, dt = innerWidth < 760, hienSo = true, to = false, kb = null, lich = [], muc = 'tong-quan';
let locWeb = 't', kieuKho = 've', locNhom = '';
const NHOM_KB = { 'Mua hàng': 'Khách tìm và hỏi mua', 'Chuyển giữa các web': 'Khách đi giữa web tổng và web con', 'Có trục trặc': 'Khi có trục trặc', 'Nhân viên làm việc': 'Nhân viên làm việc trong quản trị' };
const CA = ['t', ...CON, 'q']; // bốn web và quản trị
const nhanGoi = g => GOI[g] ? `<span class="goi ${g === 'nen' ? '' : 'them'}">${GOI[g][0]}</span>` : '';

// Quét mọi bản vẽ một lần: ai dẫn tới ai, mỗi màn hình có bao nhiêu nút
let DO = null;
function quet() {
  if (DO) return DO;
  const vao = {}, soNut = {}, cu = {};
  CON.forEach(w => { cu[w] = gio[w]; if (!gio[w].length) gio[w] = [['Món mẫu', '', 1]]; }); // giỏ trống vẫn phải đếm đủ nút
  THU_TU.forEach(id => { vao[id] = new Map(); });
  for (const id of THU_TU) {
    const rieng = new Set();
    for (const d of [0, 1]) for (const [tt] of MH[id].tt.length ? MH[id].tt : [['']]) for (const n of veMan(id, tt, d).nuts.filter(n => !n.an)) {
      if (!n.chung) rieng.add(n.ten + n.di);
      if (MH[n.di]) { const c = vao[n.di].get(id); vao[n.di].set(id, c === false ? false : n.chung); }
    }
    soNut[id] = rieng.size;
  }
  CON.forEach(w => { gio[w] = cu[w]; });
  return DO = { vao, soNut };
}
const dem = (w, lop) => THU_TU.filter(i => MH[i].w === w && !!MH[i].lop === lop).length;
const demNut = w => THU_TU.filter(i => MH[i].w === w).reduce((s, i) => s + quet().soNut[i], 0);
const maNut = (id, tt = '') => `<button type="button" class="ma w${MH[id].w}" data-mo="${id}${tt ? '@' + tt : ''}" title="${thoat(MH[id].ten)}">${MH[id].ma}</button>`;
let hen; const nhac = t => { $('#nhac').textContent = t; clearTimeout(hen); hen = setTimeout(() => $('#nhac').textContent = '', 3600); };

// ---------- Tổng quan ----------
const chuSo = n => ['', 'Một', 'Hai', 'Ba', 'Bốn', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười'][n] || n;
const bangDem = () => {
  const ws = CA, h = (t, f) => `<tr><td>${t}</td>${ws.map(w => `<td class="so">${f(w)}</td>`).join('')}<td class="so"><b>${ws.reduce((s, w) => s + f(w), 0)}</b></td></tr>`;
  return `<div class="scroll"><table><thead><tr><th>Số lượng</th><th class="so">Tổng</th><th class="so">A</th><th class="so">B</th><th class="so">C</th><th class="so">Quản trị</th><th class="so">Cộng</th></tr></thead><tbody>${h('Màn hình', w => dem(w, false))}${h('Lớp nổi', w => dem(w, true))}${h('Nút khác nhau', demNut)}</tbody></table></div>`;
};
const V = {
  'tong-quan': () => `<section class="bia"><div class="rong"><div class="dau-b"><div><h2>Tìm hiểu ở web tổng, chọn hàng ở web con</h2>
    <p class="dan">Bốn web, một mạch đi. Khách không thanh toán trên web mà gửi yêu cầu báo giá; yêu cầu từ bốn web về cùng một chỗ, ghi rõ khách đến từ đâu.</p>
    <div class="so-lieu"><div><b>${THU_TU.filter(i => !MH[i].lop).length}</b> màn hình</div><div><b>${THU_TU.filter(i => MH[i].lop).length}</b> lớp nổi, popup</div><div><b>${KB.length}</b> kịch bản</div><div><b>${CN.length}</b> chức năng</div></div></div>
    <ol class="mach">${[['Xem công trình, dịch vụ', 'Web tổng'], ['Đọc giới thiệu thương hiệu', 'Web tổng'], ['Chọn món, màu, kích thước', 'Web con'], ['Gửi giỏ báo giá', 'Web con'], ['Nhân viên gọi lại, báo giá', 'Quản trị chung']].map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol></div>
    <div class="goc-t"><div><h3>Web tổng</h3><p>${dem('t', false)} màn hình. Giới thiệu, dịch vụ, công trình.</p></div><div class="oc">${['t01', 't04', 't06', 't16', 'tp1', 't11'].map(i => `<button type="button" data-mo="${i}">${MH[i].ten}</button>`).join('')}</div></div></div>
    <div class="ba-cot">${CON.map(w => `<section class="w${w}"><div><h3>${WEB[w].ten}</h3><p>Ví dụ: ${WEB[w].loai[0].toLowerCase() + WEB[w].loai.slice(1)}. ${dem(w, false)} màn hình.</p></div><ul>${WEB[w].dm.map(([t, d]) => `<li><b>${t}</b><span>${d.join(', ')}</span></li>`).join('')}</ul><button type="button" class="nh" data-mo="${w}-c01">Vào thử ${WEB[w].ten}</button></section>`).join('')}</div></section>
    <section class="qt"><div class="rong"><div><h3>Một trang quản trị chung</h3><p>${dem('q', false)} màn hình, cho cả bốn web</p></div><div class="oc">${[['Việc hôm nay', 'q03'], ['Đơn hàng', 'q09'], ['Chat', 'q15'], ['Khách hàng', 'q19'], ['Bài viết', 'q21'], ['Hóa đơn', 'q12']].map(([t, i]) => `<button type="button" data-mo="${i}">${t}</button>`).join('')}</div></div></section>
    <div class="rong"><section class="phan"><h2>Đọc file này thế nào</h2><p class="ngan">Vào <a href="#thu">Bấm thử</a> và bấm nút trong bản vẽ như đang dùng web thật. Muốn đi theo một câu chuyện có sẵn, mở <a href="#kich-ban">Kịch bản</a> rồi bấm Xem thử. Ba web con đang lấy ví dụ theo web tham khảo, sẽ thay bằng loại hàng thật của bên A. Chữ, giá và số đo trong bản vẽ là mẫu. Phần có nhãn “Chọn thêm” nằm ngoài bản cơ bản, danh sách ở cuối mục <a href="#quan-tri">Quản trị</a>.</p>${bangDem()}<p class="mo" style="margin-top:12px">Trang của từng sản phẩm tự sinh từ dữ liệu, dùng chung một màn hình C06 nên không đếm riêng. Phần nhân viên làm việc nằm ở mục <a href="#quan-tri">Quản trị</a>.</p></section>
    <section class="phan"><h2>Ba web con khác nhau ở đâu</h2><p class="ngan mo">Cùng một khung màn hình. Khác ở cách xếp hàng, những gì khách được chọn, và bộ lọc.</p><table class="stack"><thead><tr><th></th>${CON.map(w => `<th>${WEB[w].ten}</th>`).join('')}</tr></thead><tbody>${KHAC.map(r => `<tr><td><b>${r[0]}</b></td>${r.slice(1).map((x, i) => `<td data-l="${WEB[CON[i]].ten}">${x}</td>`).join('')}</tr>`).join('')}</tbody></table></section>
    <section class="phan"><h2>Bảy quy tắc khi khách chuyển web</h2><ul class="quy">${QUY_TAC.map(([t, m, i]) => `<li><h3>${t}</h3><p class="mo">${m}</p>${maNut(i)}</li>`).join('')}</ul></section>
    <section class="phan"><h2>Rút ra từ bốn web tham khảo</h2><p class="ngan mo">Chỉ học cách tổ chức, không lấy hình ảnh hay nội dung.</p><table class="stack"><thead><tr><th>Web tham khảo đang làm</th><th>Thiết kế này làm</th></tr></thead><tbody>${HOC.map(r => `<tr><td>${r[0]}</td><td data-l="Thiết kế này">${r[1]}</td></tr>`).join('')}</tbody></table></section></div>`,

  'quan-tri': () => `<div class="rong"><section class="phan"><h2>Nhân viên làm mọi việc ở một chỗ</h2><p class="ngan">Khách gửi từ bốn web, nhân viên chỉ mở một trang. ${dem('q', false)} màn hình, ${dem('q', true)} lớp nổi, bấm thử được như phía khách.</p>
    <div class="day" style="margin:16px 0 30px"><button type="button" class="nh dam" data-mo="q03">Vào thử quản trị</button><button type="button" class="nh" data-mo="q15">Mở hộp thư chat</button><button type="button" class="nh" data-mo="q09">Mở một đơn hàng</button></div>
    <h3>Menu quản trị</h3><div class="cay wq">${[['Vào, tổng quan', ['q01', 'q02', 'q03']], ['Bán hàng', ['q04', 'q05', 'q06', 'q07', 'q08', 'q09', 'q10']], ['Tiền, lịch, bảo hành', ['q11', 'q12', 'q13', 'q14']], ['Chat và khách', ['q15', 'q16', 'q17', 'q18', 'q19']], ['Nội dung', ['q20', 'q21', 'q22', 'q23', 'q24', 'q25', 'q26', 'q27', 'q28']], ['Hàng hóa', ['q29', 'q30', 'q31', 'q32', 'q33']], ['Báo cáo, cài đặt', ['q34', 'q35', 'q36', 'q37', 'q38', 'q39']]].map(([t, ds]) => `<div><b>${t}</b><ol>${ds.map(i => `<li><button type="button" data-mo="${i}"><small>${MH[i].ma}</small>${MH[i].ten}</button></li>`).join('')}</ol></div>`).join('')}</div>
    <p class="mo">Đường đi của yêu cầu, đơn, chat và bài viết: <a href="#luong-7">sơ đồ 7</a>, <a href="#luong-8">8</a>, <a href="#luong-9">9</a>, <a href="#luong-10">10</a>.</p></section>
    <section class="phan"><h2>${chuSo(DE_QUEN.length)} việc dễ bị quên</h2><p class="ngan mo">Rà lại phía khách rồi hỏi: ai nhận, ai xử lý, sai thì cứu thế nào. Cả ${DE_QUEN.length} việc này đã có trong bản vẽ.</p><ul class="quy">${DE_QUEN.map(([t, m, i]) => `<li><h3>${t}</h3><p class="mo">${m}</p>${maNut(i)}</li>`).join('')}</ul></section>
    <section class="phan"><h2>${chuSo(QUY_TAC_Q.length)} quy tắc trong quản trị</h2><ul class="quy">${QUY_TAC_Q.map(([t, m, i]) => `<li><h3>${t}</h3><p class="mo">${m}</p>${maNut(i)}</li>`).join('')}</ul></section>
    <section class="phan"><h2>Ai được làm gì</h2><p class="ngan mo">Năm vai gợi ý, bên A đổi được. Một người có thể phụ trách một hoặc nhiều web.</p><table class="stack"><thead><tr><th>Việc</th>${VAI.map(v => `<th>${v}</th>`).join('')}</tr></thead><tbody>${QUYEN.map(r => `<tr><td><b>${r[0]}</b></td>${r.slice(1).map((x, i) => `<td data-l="${VAI[i]}"${x === '–' ? ' class="mo"' : ''}>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></section>
    <section class="phan"><h2>Bản cơ bản và phần chọn thêm</h2><p class="ngan mo">Mọi thứ đều vẽ đủ để dễ hình dung. Màn hình phía khách không ghi nhãn là nằm trong bản cơ bản. Mã bắt đầu bằng A· là chung cho cả ba web con. Không chọn phần nào thì nút và khối dẫn tới phần đó cũng bỏ. Nhãn của từng chức năng xem ở mục <a href="#chuc-nang">Chức năng</a>.</p><table class="stack"><thead><tr><th>Nhãn</th><th>Gồm</th><th>Màn hình</th></tr></thead><tbody>${Object.entries(GOI).map(([k, [t, m]]) => `<tr><td>${nhanGoi(k)}</td><td data-l="Gồm">${m}</td><td data-l="Màn hình"><span class="day">${THU_TU.filter(i => MH[i].goi === k && !/^[bc]-/.test(i)).map(i => maNut(i)).join('')}${(p => p.length ? `<span class="mo">${THU_TU.some(i => MH[i].goi === k) ? 'và một phần của' : 'Một phần của'}</span>${p.map(i => maNut(i)).join('')}` : '')(THU_TU.filter(i => !/^[bc]-/.test(i) && phanThem(i).some(x => x[0] === k)))}</span></td></tr>`).join('')}</tbody></table></section></div>`,

  'can-chot': () => `<div class="rong phan"><h2>${chuSo(CHOT.length)} việc bên A cần chốt</h2><p class="ngan mo">Trả lời càng sớm thì bản vẽ càng ít phải sửa. Ba câu đầu quan trọng nhất.</p><ol class="chot">${CHOT.map(([h, p]) => `<li><div><h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ol></div>`,

  'man-hinh': () => {
    const ds = THU_TU.filter(i => MH[i].w === locWeb);
    const { vao, soNut } = quet();
    return `<div class="rong phan"><h2>${THU_TU.length} bản vẽ, xếp theo web</h2>${bangDem()}
    <div class="day loc-t"><span class="doi">${CA.map(w => `<button type="button" data-locweb="${w}" aria-pressed="${w === locWeb}">${WEB[w].ten}</button>`).join('')}</span><span class="doi"><button type="button" data-kho="ve" aria-pressed="${kieuKho === 've'}">Bản vẽ</button><button type="button" data-kho="bang" aria-pressed="${kieuKho === 'bang'}">Bảng</button></span></div>`
      + (kieuKho === 've' ? [false, true].map(l => `<h3 style="margin-top:28px">${l ? 'Lớp nổi, popup' : 'Màn hình'}</h3><div class="kho w${locWeb}">${ds.filter(i => !!MH[i].lop === l).map(i => `<button type="button" class="o-nho" data-mo="${i}"><span class="giay-n" data-d="dt" data-ve="${i}" aria-hidden="true"></span><span class="ten"><span class="ma">${MH[i].ma}</span>${MH[i].ten}</span><p>${MH[i].goi && MH[i].goi !== 'nen' ? nhanGoi(MH[i].goi) + ' ' : ''}${MH[i].muc}</p></button>`).join('')}</div>`).join('')
        : `<table class="stack"><thead><tr><th>Mã</th><th>Tên</th><th>Để làm gì</th><th>Trạng thái</th><th class="so">Lối vào</th><th class="so">Nút</th></tr></thead><tbody>${ds.map(i => `<tr><td>${maNut(i)}</td><td data-l="Tên"><b>${MH[i].ten}</b>${MH[i].goi && MH[i].goi !== 'nen' ? `<br>${nhanGoi(MH[i].goi)}` : ''}</td><td data-l="Để làm gì">${MH[i].muc}</td><td data-l="Trạng thái">${MH[i].tt.map(t => t[1]).join(', ')}</td><td class="so" data-l="Lối vào">${vao[i].size + (MH[i].ngoai ? 1 : 0)}</td><td class="so" data-l="Nút">${soNut[i]}</td></tr>`).join('')}</tbody></table>`) + `</div>`;
  },

  'luong': () => {
    const cay = (w, nhom) => `<div class="cay w${w}">${nhom.map(([t, ds]) => `<div><b>${t}</b><ol>${ds.map(i => `<li><button type="button" data-mo="${i}"><small>${MH[i].ma.replace(/^A·/, '')}</small>${MH[i].ten.replace('Trang thương hiệu: ', '')}</button></li>`).join('')}</ol></div>`).join('')}</div>`;
    const k = (...x) => x.map(i => 'a-c' + i);
    return `<div class="rong"><section class="phan" id="luong-1"><h2>1. Sơ đồ trang</h2><p class="ngan mo">Mỗi nhánh là một lối trong menu. Bấm tên trang để mở bản vẽ.</p>
    <h3>Web tổng</h3>${cay('t', [['Giới thiệu', ['t01', 't02', 't17']], ['Dịch vụ', ['t04', 't05']], ['Công trình', ['t06', 't07', 't08']], ['Thương hiệu', ['t16', 't03a', 't03b', 't03c']], ['Tin tức', ['t09', 't10']], ['Liên hệ', ['t11', 't12']], ['Khác', ['t13', 't14', 't15']]])}
    <h3>Mỗi web con, A, B và C cùng khung</h3>${cay('a', [['Sản phẩm', k('01', '03', '04', '05', '06')], ['Bộ sưu tập', k('07', '08')], ['Giỏ báo giá', k('14', '15', '16')], ['Công trình', k('10', '11')], ['Tư vấn', k('12', '13', '21')], ['Về web con', k('02', '20', '19', '17')], ['Khác', k('09', '18', '22', '23')]])}<p class="mo">Menu quản trị nằm ở mục <a href="#quan-tri">Quản trị</a>.</p></section>
    ${LUONG.map(L => `<section class="phan" id="luong-${L.so}"><h2>${L.so}. ${L.ten}</h2><p class="ngan mo">${L.mo}</p><div class="scroll">${soDo(L)}</div></section>`).join('')}
    <p class="chu-t" style="padding-bottom:40px"><span>Ô màu: màn hình, bấm để mở</span><span>Ô viền tròn: khách</span><span>Ô viền vuông: nhân viên làm bên ngoài</span><span>Ô nét đứt: câu hỏi rẽ nhánh</span><span>Ô cam: trục trặc</span></p></div>`;
  },

  'kich-ban': () => `<div class="rong phan"><h2>${KB.length} kịch bản có thể xảy ra</h2><p class="ngan mo">Bấm Xem thử để đi từng bước trong bản vẽ; nút cần bấm được khoanh cam.</p>${Object.entries(NHOM_KB).map(([n, t]) => `<h3 style="margin:34px 0 12px;font-size:24px">${t}</h3>${KB.map((k, i) => k.n !== n ? '' : `<article class="kb" id="kich-ban-${i + 1}"><div><h3><span>${i + 1}.</span> ${k.ten}</h3><p class="mo">${k.kq}</p><button type="button" class="nh dam" data-kb="${i}">Xem thử</button></div><ol>${buocKB(k).map(b => `<li>${maNut(b.id, b.tt)}<span>${b.t}${b.sang ? ` <small class="mo">(${MH[b.id].w === 'q' ? 'phía nhân viên' : 'phía khách'})</small>` : ''}</span></li>`).join('')}</ol></article>`).join('')}`).join('')}</div>`,

  'chuc-nang': () => {
    const nhom = [...new Set(CN.map(c => c[0]))], ds = CN.filter(c => !locNhom || c[0] === locNhom);
    return `<div class="rong phan"><h2>${CN.length} chức năng, ba giai đoạn</h2><ul class="quy">${[1, 2, 3].map(g => `<li><h3>Giai đoạn ${g}</h3><p class="mo">${GD[g]}</p></li>`).join('')}</ul>
    <p class="ngan mo">Chức năng có ở cả bốn web thì phần web tổng làm ở giai đoạn 1, phần web con làm cùng web con đó. Việc có nhãn “Chọn thêm” nằm ngoài bản cơ bản, bên A chọn phần nào thì làm phần đó.</p><div class="day loc-t"><label for="loc-nhom">Nhóm</label><select id="loc-nhom" style="min-height:44px;font-size:16px;padding:6px 10px;border:1px solid var(--ink);border-radius:4px;background:var(--bg)"><option value="">Tất cả (${CN.length})</option>${nhom.map(n => `<option${n === locNhom ? ' selected' : ''} value="${n}">${n} (${CN.filter(c => c[0] === n).length})</option>`).join('')}</select></div>
    <table class="stack cn"><thead><tr><th>Chức năng</th><th>Làm gì</th><th>Khác nhau A, B, C</th><th>Web</th><th>Màn hình</th><th class="so">Giai đoạn</th></tr></thead><tbody>${ds.map(([, t, m, man, w, kh, g, goi]) => `<tr><td>${t}${goi && goi !== 'nen' ? `<br>${nhanGoi(goi)}` : ''}</td><td data-l="Làm gì">${m}</td><td data-l="Khác nhau">${kh}</td><td data-l="Web"><span class="cham-w">${['t', ...CON].map(x => w.includes(x) ? `<span class="w${x}">${x === 't' ? 'T' : x.toUpperCase()}</span>` : '<span class="k">–</span>').join('')}</span></td><td data-l="Màn hình">${man ? `<span class="day">${man.split(' ').map(i => { const id = MH[i] ? i : 'a-' + i; return `<button type="button" class="ma w${MH[id].w}" data-mo="${id}" title="${thoat(MH[id].ten)}">${i.toUpperCase()}</button>`; }).join('')}</span>` : ''}</td><td class="so" data-l="Giai đoạn">${g}</td></tr>`).join('')}</tbody></table>
    <h3 style="margin-top:36px">Không làm ở bản này</h3><p class="mo">${KHONG_LAM.join(' · ')}</p></div>`;
  },

  'thu': () => `<section class="thu"><div class="rong"><div id="buoc"></div><div class="thanh" id="thanh"></div><div class="khung"><div><div class="giay" id="giay"></div><p class="vet" id="vet"></p></div><aside class="thuyet" id="thuyet"></aside></div></div></section>`
};

// ---------- Sơ đồ luồng ----------
function soDo(L) {
  const cw = L.cot > 9 ? 120 : L.cot > 6 ? 150 : 232, rh = 100, nw = L.cot > 9 ? 100 : L.cot > 6 ? 110 : 146, nh = 62, dy = L.lan ? 14 : L.cotTen ? 26 : 0;
  const N = Object.fromEntries(L.nut.map(([m, c, r]) => [m, { x: c * cw + cw / 2, y: r * rh + rh / 2 + dy }]));
  const nhan = [];
  const duong = L.noi.map(([a, b, t, kieu]) => {
    const A = N[a], B = N[b], s = Math.sign(B.x - A.x), v = Math.sign(B.y - A.y), X = A.x + s * nw / 2, X2 = B.x - s * nw / 2, Y = A.y + v * nh / 2, Y2 = B.y - v * nh / 2;
    let d, lx, ly, doc = 0;
    if (A.y === B.y) { d = `M${X} ${A.y}H${X2}`; lx = (X + X2) / 2; ly = A.y; }
    else if (A.x === B.x) { d = `M${A.x} ${Y}V${Y2}`; doc = 1; lx = A.x; ly = (Y + Y2) / 2; }
    else if (kieu === 'hv') { d = `M${X} ${A.y}H${B.x}V${Y2}`; lx = X + s * Math.min(cw * .32, Math.abs(B.x - X) / 2); ly = A.y; }
    else if (kieu === 'vh') { d = `M${A.x} ${Y}V${B.y}H${X2}`; doc = 1; lx = A.x; ly = (Y + B.y) / 2; }
    else { const m = X2 - s * (cw - nw) / 2; d = `M${X} ${A.y}H${m}V${B.y}H${X2}`; lx = m; ly = (A.y + B.y) / 2; }
    if (t) nhan.push(`<span class="nh-e${doc ? ' doc' : ''}" style="left:${lx}px;top:${ly}px">${t}</span>`);
    return `<path d="${d}" marker-end="url(#mt${L.so})"/>`;
  }).join('');
  const w = L.cot * cw, h = L.hang * rh + dy * (L.cotTen ? 1 : 2) - (L.lan ? dy : 0);
  return `<div class="sd" style="width:${w}px;height:${h}px">${(L.lan || []).map((t, i) => `<div class="lan" style="top:${i * rh}px;height:${rh}px">${t}</div>`).join('')}${(L.cotTen || []).map((t, i) => `<div class="cot-t" style="left:${i * cw}px;width:${cw}px">${t}</div>`).join('')}
  <svg width="${w}" height="${h}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><defs><marker id="mt${L.so}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor" stroke="none"/></marker></defs>${duong}</svg>${nhan.join('')}
  ${L.nut.map(([m, , , t, k, mo]) => { const p = N[m], st = `style="left:${p.x - nw / 2}px;top:${p.y - nh / 2}px;width:${nw}px;height:${nh}px"`; const id = mo && mo.split('@')[0]; return mo ? `<button type="button" class="nu ${k} w${MH[id].w}" ${st} data-mo="${mo}">${t}</button>` : `<div class="nu ${k}" ${st}>${t}</div>`; }).join('')}</div>`;
}

// ---------- Kịch bản ----------
const tach = s => { const [id, tt = ''] = s.split('@'); return { id, tt }; };
function buocKB(k) { // danh sách bước đầy đủ, '=tt' lấy màn hình liền trước
  let id = k.bd.split('@')[0];
  return [{ ...tach(k.bd), t: 'Bắt đầu ở đây: ' + MH[id].ten }, ...k.b.map(([d, t]) => { if (d[0] === '=') return { id, tt: d.slice(1), t, tai: true }; const x = tach(d.replace('>', '')); id = x.id; return { ...x, t, sang: d[0] === '>' }; })];
}
function batDauKB(i) {
  const k = KB[i], b = tach(k.bd);
  kb = { i, b: 0 }; lich = [];
  if (b.id.endsWith('c14') && !gio[b.id[0]].length) gio[b.id[0]].push([WEB[b.id[0]].sp[0], 'Màu và cỡ đang chọn', 1]);
  cur = { id: 't01', tt: '', lop: null, ltt: '' };
  moMan(b.id, b.tt, 1); denMuc('thu');
}

// ---------- Khung bấm thử ----------
const dangXem = () => cur.lop || cur.id;
const ttMac = (id, tt) => tt || (id.endsWith('c14') && !gio[MH[id].w].length ? 'trong' : (MH[id].tt[0] || [''])[0]);
function themGio(id, tu, ten) {
  const w = MH[id].w, W = WEB[w], bo = /cả bộ/.test(ten || '');
  const mon = [bo ? W.bst[0] + ', cả bộ' : W.sp[0], bo ? '4 món, màu mặc định' : tu.endsWith('p08') ? `Số đo riêng ${[go.n, go.s, go.c].filter(Boolean).join(' × ') || 'chờ nhân viên hỏi'}` : `${W.mau4[1]}, ${W.co[0]}`, 1];
  const j = gio[w].findIndex(m => m[0] === mon[0] && m[1] === mon[1]);
  if (j >= 0) { mon[2] = gio[w][j][2] + 1; gio[w].splice(j, 1); }
  gio[w].push(mon);
}
const boSoSai = () => { if (go.sdt !== undefined && go.sdt.replace(/\D/g, '').length !== 10) delete go.sdt; };
function moMan(id, tt = '', dau) {
  boSoSai();
  const m = MH[id], tu = dangXem(), webTu = MH[cur.id].w;
  if (!dau) lich.push({ ...cur });
  if (m.lop) {
    if (webTu !== m.w || dau || /^q0[12]$/.test(cur.id)) cur = { id: m.nen, tt: ttMac(m.nen), lop: null, ltt: '' };
    cur = { ...cur, lop: id, ltt: ttMac(id, tt) };
  } else {
    if (id.endsWith('-c16') && tu.endsWith('c15')) gio[m.w] = [];
    cur = { id, tt: ttMac(id, tt), lop: null, ltt: '' };
    if (!dau && webTu !== m.w) nhac(m.w === 'q' ? 'Đã sang phần quản trị, chỉ nhân viên thấy.' : webTu === 'q' ? `Đang xem ${WEB[m.w].ten} như khách, ở tab mới.` : `Đã sang ${WEB[m.w].ten}, cùng tab.${m.w === 't' ? '' : ' Giỏ ở đây là giỏ riêng.'}`);
  }
}
function doiTT(tt) {
  if (tt !== 'loi') boSoSai();
  if (cur.lop) cur.ltt = tt; else { cur.tt = tt; if (tt === 'co' && cur.id.endsWith('c14') && !gio[MH[cur.id].w].length) themGio(cur.id, '', ''); }
}
function lui() { if (lich.length) { cur = lich.pop(); if (kb && kb.b) kb.b--; veThu(); } }
function tienKB(id, tt) { // khách vừa tới id: có đúng bước kế không
  if (!kb) return;
  const b = buocKB(KB[kb.i])[kb.b + 1];
  if (b && b.id === id && !b.sang && (b.tai ? b.tt === tt : true)) { kb.b++; if (b.tt && !b.tai) { if (cur.lop) cur.ltt = b.tt; else cur.tt = b.tt; } }
}
function bam(n, nutDom) {
  const di = n.di;
  if (nutDom && nutDom.hasAttribute('data-kt')) {
    const o = $('[data-bb]', nutDom.closest('.wf')), so = (o?.value || '').replace(/\D/g, '');
    if (o && so.length !== 10) { go[o.dataset.k] = o.value; doiTT('loi'); tienKB(dangXem(), 'loi'); veThu(1); nhac('Chưa gửi: số điện thoại cần 10 chữ số.'); return; }
  }
  if (di === '#' || di === 'x') return nhac((di === 'x' ? 'Mở ứng dụng khác: ' : '') + n.kq + '.');
  if (di === 'dong') { cur.lop = null; return veThu(1); }
  if (di[0] === '=') { doiTT(di.slice(1)); tienKB(dangXem(), di.slice(1)); return veThu(1); }
  const tu = dangXem();
  if (di.endsWith('-p09') && !tu.endsWith('-p09')) themGio(di, tu, n.ten);
  moMan(di, n.tt); tienKB(di, n.tt); veThu();
}
function veThu(giuCuon) {
  if (muc !== 'thu') return;
  const id = dangXem(), m = MH[id], g = $('#giay'), cu = giuCuon ? $('.cuon')?.scrollTop || 0 : 0;
  const nen = veMan(cur.id, cur.tt, dt), lop = cur.lop && veMan(cur.lop, cur.ltt, dt, { id: cur.id, tt: cur.tt }), hien = lop || nen;
  $('.thu').classList.toggle('to', to); document.documentElement.classList.toggle('khoa', to);
  $('#thanh').innerHTML = `<button type="button" class="nh" id="lui"${lich.length ? '' : ' disabled'}>Quay lại</button><button type="button" class="nh dam" id="phong-to">${to ? 'Thu nhỏ' : 'Phóng to'}</button><span class="doi">${CA.map(w => `<button type="button" class="w${w}" data-web="${w}" aria-pressed="${w === m.w}">${{ t: 'Tổng', q: 'Quản trị' }[w] || w.toUpperCase()}</button>`).join('')}</span><select id="chon-man" aria-label="Chọn màn hình">${[['Màn hình', false], ['Lớp nổi, popup', true]].map(([t, l]) => `<optgroup label="${t}">${THU_TU.filter(i => MH[i].w === m.w && !!MH[i].lop === l).map(i => `<option value="${i}"${i === id ? ' selected' : ''}>${MH[i].ma}  ${MH[i].ten}</option>`).join('')}</optgroup>`).join('')}</select><span class="doi"><button type="button" data-may="pc" aria-pressed="${!dt}">Máy tính</button><button type="button" data-may="dt" aria-pressed="${dt}">Điện thoại</button></span><span class="doi"><button type="button" id="hien-so" aria-pressed="${hienSo}">Đánh số nút</button></span>${to && m.tt.length ? `<span class="doi">${m.tt.map(([k, t]) => `<button type="button" data-tt="${k}" aria-pressed="${k === (cur.lop ? cur.ltt : cur.tt)}">${t}</button>`).join('')}</span>` : ''}`;
  g.innerHTML = `<div class="man w${MH[cur.id].w}${hienSo ? ' hien-so' : ''}" data-d="${dt ? 'dt' : 'pc'}"><div class="cuon" tabindex="0" aria-label="Bản vẽ ${thoat(MH[cur.id].ten)}"><div class="wf" data-lop="0">${nen.html}</div></div><div class="noi-lop wf" data-lop="0">${nen.noi}</div>${lop ? `<div class="phu-lop"><div class="hop wf ${m.kieu}" data-lop="1" role="dialog" aria-label="${thoat(m.ten)}">${lop.html}</div></div>` : ''}</div>`;
  co(); $('.cuon').scrollTop = cu;
  g.nuts = [nen.nuts, lop ? lop.nuts : []];
  // Thuyết minh
  const rieng = hien.nuts.filter(n => !n.chung && !n.an).sort((a, b) => a.so - b.so), chungN = hien.nuts.filter(n => n.chung && !n.an), { vao } = quet();
  const dong = n => `<li>${n.so ? `<i>${n.so}</i>` : '<span></span>'}<span><b>${thoat(n.ten)}</b><small>${n.kq}</small></span>${MH[n.di] ? maNut(n.di) : `<span class="ngoai">${{ '#': 'tại chỗ', x: 'ra ngoài', dong: 'đóng' }[n.di] || 'đổi trạng thái'}</span>`}</li>`;
  const v = [...vao[id]].filter(([i]) => i !== id), tuR = v.filter(x => !x[1]), tuC = v.some(x => x[1]);
  const w = m.w; $('#thuyet').className = 'thuyet w' + w;
  $('#thuyet').innerHTML = `<span class="ma">${m.ma}</span> <span class="mo">${WEB[w].ten}${m.lop ? ', lớp nổi' : ''}</span> ${nhanGoi(m.goi)}<h3>${m.ten}</h3><p>${m.muc}</p>${phanThem(id).map(([g, t]) => `<p class="mot-phan">${nhanGoi(g)} ${t}</p>`).join('')}
    ${m.tt.length ? `<h4>Trạng thái</h4><div class="tt">${m.tt.map(([k, t]) => `<button type="button" data-tt="${k}" aria-pressed="${k === (cur.lop ? cur.ltt : cur.tt)}">${t}</button>`).join('')}</div>` : ''}
    <h4>Vào từ đâu</h4><div class="day">${m.ngoai ? `<span class="mo">${m.ngoai}</span>` : ''}${tuC ? `<span class="mo">${m.w === 'q' ? 'Menu, đầu trang quản trị' : 'Đầu trang, chân trang của mọi trang'}</span>` : ''}${tuR.slice(0, 12).map(([i]) => maNut(i)).join('')}${tuR.length > 12 ? `<span class="mo">và ${tuR.length - 12} màn hình khác</span>` : ''}</div>
    <h4>Nút trên màn hình này (${rieng.length})</h4><ul class="bn">${rieng.map(dong).join('')}</ul>
    ${chungN.length ? `<details><summary>Nút dùng chung mọi trang (${chungN.length})</summary><ul class="bn">${chungN.map(dong).join('')}</ul></details>` : ''}`;
  // Đường đã đi
  const di = [...lich.map(c => c.lop || c.id), id].slice(-9);
  $('#vet').innerHTML = di.length > 1 ? 'Đường đã đi ' + di.map(i => maNut(i)).join(' → ') : 'Bản thử, không gửi gì ra ngoài.';
  // Kịch bản
  const B = $('#buoc');
  if (kb) {
    const k = KB[kb.i], bs = buocKB(k), ke = bs[kb.b + 1];
    B.innerHTML = `<div class="buoc"><p><b>Kịch bản ${kb.i + 1}: ${k.ten}</b><br>${ke ? `Bước ${kb.b + 1}/${bs.length - 1}. ${ke.t}` : `Xong. ${k.kq}`}</p><span class="day">${ke ? '<button type="button" class="nh" id="kb-toi">' + (ke.sang ? (MH[ke.id].w === 'q' ? 'Sang phía nhân viên' : 'Sang phía khách') : 'Đi bước này giúp tôi') + '</button>' : (KB[kb.i + 1] ? `<button type="button" class="nh" data-kb="${kb.i + 1}">Kịch bản tiếp theo</button>` : '')}<button type="button" class="nh" id="kb-thoat">Thoát</button></span></div>`;
    co();
    if (ke && !ke.sang) {
      const b = nutToi(ke);
      if (b) { b.classList.add('goi-y'); const c = $('.cuon'), r = b.getBoundingClientRect(), rc = c.getBoundingClientRect(); if (!cur.lop && (r.top < rc.top + 60 || r.bottom > rc.bottom - 20)) c.scrollTop += r.top - rc.top - rc.height / 2.6; }
    }
  } else { B.innerHTML = ''; co(); }
  const h = '#' + id; if (location.hash !== h) history.replaceState(null, '', h);
  document.title = `${m.ma} ${m.ten} – Luồng và màn hình`;
  luuTam();
}
function nutToi(ke) { // nút dẫn tới bước kế: đúng cả trạng thái thì ưu tiên
  const g = cur.lop ? '.hop ' : '.man ', d = ke.tai ? '=' + ke.tt : ke.id;
  return ke.tt && !ke.tai && $(`${g}[data-di="${d}"][data-v="${ke.tt}"]`) || $(`${g}[data-di="${d}"]`);
}
function co() { // vừa khung với chỗ trống
  const g = $('#giay'), M = $('.man', g); if (!M) return;
  const c = $('.cuon', M);
  // Phóng to: cao hết phần màn hình còn lại dưới thanh nút
  if (to) M.style.setProperty('--cao', Math.max(360, innerHeight - g.getBoundingClientRect().top - $('.thu').scrollTop - 20) + 'px'); else M.style.removeProperty('--cao');
  // Rộng theo chỗ trống; quá 1,3 lần thì mở rộng bản vẽ thay vì chỉ phóng chữ
  const cuonDoc = c.offsetWidth - c.clientWidth, rong = g.clientWidth - 2 - cuonDoc;
  const z = dt ? Math.max(.7, Math.min(Math.max(1, c.clientHeight / 760), rong / 390)) : Math.max(.66, Math.min(Math.max(1.3, c.clientHeight / 700), rong / 980));
  const goc = dt ? 390 : Math.max(980, Math.floor(rong / z));
  M.style.setProperty('--z', z); M.style.setProperty('--goc', goc + 'px'); M.style.width = Math.ceil(goc * z) + 2 + cuonDoc + 'px';
}

// ---------- Ảnh nhỏ, chỉ vẽ khi cuộn tới ----------
const xemNho = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; xemNho.unobserve(e.target);
  const id = e.target.dataset.ve, v = veMan(id, ttMac(id), 1);
  // nút trong ảnh nhỏ chỉ để nhìn, nên đổi thành span
  const h = v.html.replace(/<button type="button"/g, '<span').replace(/<\/button>/g, '</span>').replace(/<(input|textarea)/g, '<$1 disabled tabindex="-1"');
  e.target.innerHTML = `<div class="wf${MH[id].lop ? ' hop' : ''}" style="--zn:${(e.target.clientWidth / 390).toFixed(3)}">${h}</div>`;
}), { rootMargin: '400px' });

// ---------- Đi giữa các mục ----------
function denMuc(m, giu) {
  muc = m; if (m !== 'thu') { to = false; document.documentElement.classList.remove('khoa'); } trang.innerHTML = V[m]();
  $$('.muc a').forEach(a => a.getAttribute('href') === '#' + m ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('.muc [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  if (m === 'thu') veThu(); else { document.title = 'Luồng và màn hình: web tổng và 3 web con'; $$('[data-ve]').forEach(e => xemNho.observe(e)); }
  if (!giu) scrollTo(0, 0);
}
function theoLink() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (MH[h]) { if (muc !== 'thu' || dangXem() !== h) { kb = null; lich = []; moMan(h, '', 1); denMuc('thu'); } return; }
  if (V[h]) return denMuc(h);
  const g = h.match(/^(luong|kich-ban)-\d+$/); if (g) { denMuc(g[1], 1); $('#' + h)?.scrollIntoView(); return; }
  denMuc('tong-quan');
}
const luuTam = () => window.claude?.hot?.snapshot?.(() => ({ cur, dt, hienSo, kb, lich, gio, go: { ...go, sdt: undefined } }));

document.addEventListener('click', e => {
  const n = e.target.closest('.man .n');
  if (n) { const g = $('#giay'); return bam(g.nuts[+n.closest('[data-lop]').dataset.lop][+n.dataset.i], n); }
  const t = e.target.closest('button'); if (!t) return;
  const d = t.dataset;
  if (d.mo) { const x = tach(d.mo); if (muc === 'thu') { moMan(x.id, x.tt); kb = null; veThu(); if (innerWidth < 1020) $('#giay').scrollIntoView({ block: 'center' }); } else { kb = null; lich = []; moMan(x.id, x.tt, 1); denMuc('thu'); } }
  else if (d.kb) batDauKB(+d.kb);
  else if (d.locweb) { locWeb = d.locweb; denMuc('man-hinh', 1); }
  else if (d.kho) { kieuKho = d.kho; denMuc('man-hinh', 1); }
  else if (d.web) { const ma = dangXem().replace(/^[abc]-/, ''), id = d.web === 't' ? 't01' : d.web === 'q' ? 'q03' : MH[d.web + '-' + ma] ? d.web + '-' + ma : d.web + '-c01'; kb = null; moMan(id); veThu(); }
  else if (d.may) { dt = d.may === 'dt'; veThu(); }
  else if (d.tt !== undefined) { doiTT(d.tt); veThu(1); }
  else if (t.id === 'lui') lui();
  else if (t.id === 'hien-so') { hienSo = !hienSo; veThu(1); }
  else if (t.id === 'phong-to') doiTo(!to);
  else if (t.id === 'kb-thoat') { kb = null; veThu(1); }
  else if (t.id === 'kb-toi') {
    const b = buocKB(KB[kb.i])[kb.b + 1];
    if (b.tai) { doiTT(b.tt); if (b.tt === 'loi') go.sdt = ''; kb.b++; veThu(1); }
    else { if (b.id.endsWith('p09')) themGio(b.id, dangXem(), $('.goi-y')?.textContent); moMan(b.id, b.tt); kb.b++; veThu(); }
  }
});
document.addEventListener('change', e => {
  if (e.target.id === 'chon-man') { kb = null; moMan(e.target.value); veThu(); }
  if (e.target.id === 'loc-nhom') { locNhom = e.target.value; denMuc('chuc-nang', 1); $('#loc-nhom').focus(); }
});
document.addEventListener('input', e => { if (e.target.dataset?.k) { go[e.target.dataset.k] = e.target.value; luuTam(); } });
const doiTo = v => { to = v; veThu(1); $('#phong-to').focus(); };
addEventListener('keydown', e => { if (e.key === 'Escape' && to) doiTo(false); });
addEventListener('resize', () => { if (muc === 'thu') co(); });
addEventListener('hashchange', theoLink);
const doCo = new ResizeObserver(() => { if (muc === 'thu') co(); }); doCo.observe(trang);

const mo = d => {
  if (d?.cur && MH[d.cur.id]) { ({ cur, dt, hienSo, kb, lich } = d); Object.assign(gio, d.gio); Object.assign(go, d.go); if (go.sdt === undefined) delete go.sdt; }
  theoLink();
};
window.claude?.hot?.ready ? window.claude.hot.ready(mo) : mo(window.claude?.hot?.data);
}

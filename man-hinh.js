// Bản vẽ từng màn hình. Mỗi nút tự ghi tên, kết quả và đích vào R.nuts, nên bảng nút luôn khớp bản vẽ.
let R = null;
const gio = { a: [['Sofa A1', 'Nâu trầm, Tiêu chuẩn', 1], ['Bàn trà A2', 'Nâu sáng, Tiêu chuẩn', 1]], b: [['Bàn thờ B1 đặt sàn', 'Nâu bách, cỡ Trung', 1]], c: [] };
const go = {}; // chữ người xem đã gõ trong form thử
const thoat = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function dich(di, w) { // đổi đích viết gọn thành mã đầy đủ
  return /^[cp]\d/.test(di) ? w + '-' + di : di;
}
// nut(tên nút, đích, kết quả, {h: phần vẽ, c: lớp, kt: kiểm số điện thoại})
// Đích: mã màn hình, có thể kèm @trạng thái | '#' ngay tại chỗ | 'x' mở ứng dụng khác | 'dong' đóng lớp nổi | '=tt' đổi trạng thái
function nut(ten, di, kq, o = {}) {
  const [d0, tt = ''] = di.split('@'); // 'q09@lam': mở q09 ở trạng thái lam
  di = dich(d0, R.w);
  let i = R.nuts.findIndex(n => n.ten === ten && n.di === di && n.tt === tt && n.chung === R.chung);
  if (i < 0) i = R.nuts.push({ ten, di, tt, kq, chung: R.chung }) - 1;
  const so = R.nuts[i].chung ? '' : '<i class="so"></i>'; // số điền sau, ở danhSo()
  return `<button type="button" class="n ${o.c || ''}" data-di="${di}"${tt ? ` data-v="${tt}"` : ''} data-i="${i}"${o.kt ? ' data-kt' : ''}>${so}${o.h || thoat(ten)}</button>`;
}
const chung = f => { const c = R.chung; R.chung = true; const h = f(); R.chung = c; return h; };

// Mảnh ghép
const anh = (nhan, tl = '4/3', them = '') => `<span class="anh" style="aspect-ratio:${tl}"><b>${nhan}</b>${them}</span>`;
const luoi = (n, m, h, c = '') => `<div class="luoi ${c}" style="--n:${n};--m:${m}">${h}</div>`;
const khoi = (h, c = '') => `<section class="kh ${c}">${h}</section>`;
const tde = (t, phai = '') => `<div class="tde"><p class="h2">${t}</p>${phai}</div>`;
const doan = (t, n = 0) => `<p class="doan">${t}</p>${vach(n)}`;
const vach = n => n ? `<span class="vach">${'<i></i>'.repeat(n)}</span>` : '';
const the = (ten, di, kq, hinh, dau, phu, tl) => nut(ten, di, kq, { c: 'the', h: anh(hinh, tl) + `<b>${dau}</b>${phu ? `<small>${phu}</small>` : ''}` });
const chip = (t, di, kq, bat) => nut(t, di, kq, { c: 'chip' + (bat ? ' bat' : '') });
const chinh = (t, di, kq, o = {}) => nut(t, di, kq, { ...o, c: 'chinh ' + (o.c || '') });
const phu = (t, di, kq, o = {}) => nut(t, di, kq, { ...o, c: 'phu-n ' + (o.c || '') });
const lk = (t, di, kq) => nut(t, di, kq, { c: 'lk' });
const GIA = 'Chỉ từ 00.000.000 đ';
const dd = (...m) => `<nav class="dd">${m.map(x => Array.isArray(x) ? lk(x[0], x[1], 'Lùi về ' + x[0]) : `<span>${x}</span>`).join('<span>/</span>')}</nav>`;
const sanPham = (n, tu = 0) => Array.from({ length: n }, (_, k) => WEB[R.w].sp[(k + tu) % 8]).map(t => the('Thẻ sản phẩm', 'c06', 'Mở trang chi tiết món đó', 'Ảnh món', t, R.tt === 'khonggia' ? 'Liên hệ báo giá' : GIA, '1')).join('');
const ctr = ['Biệt thự ven sông', 'Căn hộ 86 m²', 'Nhà phố ba thế hệ', 'Khách sạn nhỏ', 'Biệt thự sân vườn', 'Căn hộ tầng cao'];
const congTrinh = (n, di, tu = 0) => ctr.slice(tu, tu + n).map(t => the('Thẻ công trình', di, 'Mở trang chi tiết công trình', 'Ảnh công trình', t, 'Địa điểm, diện tích, năm', '3/2')).join('');
const cham = (so, x, y, di, ten) => nut(ten, di, 'Sang thẳng trang món này' + (R.w === 't' ? ', ở đúng web con' : ''), { c: 'cham', h: `<em style="left:${x}%;top:${y}%">+</em>` });
const o = (nhan, k, mau = '', bb) => {
  const sai = bb && R.tt === 'loi';
  return `<label class="o${sai ? ' sai' : ''}">${nhan}${bb ? ' (bắt buộc)' : ''}<input data-k="${k}"${bb ? ' data-bb inputmode="tel"' : ''} value="${thoat(go[k] ?? (sai ? '' : mau))}" autocomplete="off">${sai ? '<em>Số điện thoại cần 10 chữ số</em>' : ''}</label>`;
};
const oDai = (nhan, k) => `<label class="o">${nhan}<textarea data-k="${k}" rows="3">${thoat(go[k] ?? '')}</textarea></label>`;
const mangLoi = () => R.tt === 'mang' ? `<div class="bao loi">Chưa gửi được vì mất mạng. Thông tin và giỏ vẫn còn nguyên.</div>` : '';
const guiNut = (t, di, kq) => R.tt === 'gui' ? `<span class="n chinh khoa">Đang gửi…</span>` : chinh(R.tt === 'mang' ? 'Gửi lại' : t, di, kq, { kt: 1 });
const dongY = di => `<div class="dong-y">${nut('Ô đồng ý lưu thông tin', '#', 'Khách tự đánh dấu, không đánh sẵn; chưa đánh dấu thì nhắc ngay tại ô', { c: 'lk', h: '☐ Tôi đồng ý cho lưu số điện thoại để tư vấn' })} ${lk('Xem chính sách bảo mật', di, 'Mở chính sách: lưu gì, bao lâu, xóa thế nào')}</div>`;
const hoiDap = ds => `<div class="hoi">${ds.map(d => nut(d, '#', 'Mở, đóng câu trả lời ngay tại chỗ', { c: 'dong', h: `<span>${d}</span><span>+</span>` })).join('')}</div>`;
const coKhong = (h, k) => R.tt === 'khong' ? k : h;

// Đầu trang, chân trang dùng chung
const dau = () => chung(() => R.w === 't'
  ? `<header class="dau">${nut('Logo web tổng', 't01', 'Về trang chủ web tổng', { c: 'logo', h: 'Web tổng' })}
    <nav class="pc">${lk('Về thương hiệu', 't02', 'Mở câu chuyện thương hiệu')}${lk('Dịch vụ', 't04', 'Mở danh sách dịch vụ')}${lk('Công trình', 't06', 'Mở danh sách công trình')}${lk('Thương hiệu ▾', 'tp1', 'Sổ menu ba web con')}${lk('Tin tức', 't09', 'Mở danh sách tin')}${lk('Liên hệ', 't11', 'Mở trang liên hệ, đặt lịch')}</nav>
    <span class="phai">${lk('Tìm', 't13', 'Mở trang tìm kiếm')}<span class="dt">${nut('☰ Menu', 'tp2', 'Mở menu trên điện thoại', { c: 'lk' })}</span></span></header>`
  : `<div class="dai">${nut('Dải chuyển web', 'p03', 'Mở danh sách: về web tổng, sang web con khác', { c: 'dai-n', h: `<span>${WEB[R.w].ten} thuộc Web tổng</span><span>Đổi web ▾</span>` })}</div>
    <header class="dau">${nut('Logo web con', 'c01', 'Về trang chủ web con này', { c: 'logo', h: WEB[R.w].ten })}
    <nav class="pc">${lk('Sản phẩm ▾', 'p01', 'Sổ menu danh mục')}${lk('Bộ sưu tập', 'c07', 'Mở danh sách bộ sưu tập')}${lk('Công trình', 'c10', 'Mở công trình dùng hàng web này')}${lk('Dịch vụ', 'c20', 'Mở dịch vụ đặt riêng')}${lk('Tư vấn', 'c12', 'Mở bài tư vấn')}${lk('Giới thiệu', 'c02', 'Mở câu chuyện web con')}${lk('Liên hệ', 'c17', 'Mở liên hệ, showroom')}</nav>
    <span class="phai">${lk('Tìm', 'c09', 'Mở trang tìm kiếm')}${nut('Giỏ', 'p13', 'Mở nhanh giỏ báo giá', { c: 'lk', h: `Giỏ (${gio[R.w].length})` })}<span class="dt">${nut('☰ Menu', 'p02', 'Mở menu trên điện thoại', { c: 'lk' })}</span></span></header>`);
const chan = () => chung(() => R.w === 't'
  ? `<footer class="chan"><div><b>Web tổng</b><small>Địa chỉ, hotline, email</small></div><div>${lk('Tất cả thương hiệu', 't16', 'Mở trang ba thương hiệu')}${lk('Phong cách thiết kế', 't17', 'Mở trang phong cách')}${lk('Chính sách', 't14', 'Mở chính sách, bảo mật')}</div></footer>`
  : `<footer class="chan"><div><b>${WEB[R.w].ten}</b><small>Showroom, hotline, giờ mở cửa</small></div><div>${lk('Hướng dẫn mua, bảo hành', 'c18', 'Mở chính sách, hướng dẫn')}${lk('Đánh giá của khách', 'c19', 'Mở trang đánh giá')}${lk(WEB[R.w].chuDe, 'c21', 'Mở trang chủ đề')}${lk('Web tổng ↗', 't01', 'Về trang chủ web tổng, cùng tab')}</div></footer>`);
const noi = () => chung(() => nut('Liên hệ', R.w === 't' ? 'tp5' : 'p12', 'Mở cụm nút gọi, Zalo, Messenger' + (R.w === 't' ? '' : ', chat'), { c: 'noi' }));
const baWeb = (di2 = 'Bấm khối') => CON.map(w => `<div class="ba" style="--w:${WEB[w].mau}">${nut(`Khối ${WEB[w].ten}`, 't03' + w, `Mở trang giới thiệu ${WEB[w].ten}`, { c: 'the', h: anh('Ảnh không gian', '4/5') + `<b>${WEB[w].ten}</b><small>${WEB[w].loai}</small>` })}${phu(`Vào ${WEB[w].ten} ↗`, w + '-c01', 'Sang thẳng web con, cùng tab')}</div>`).join('');

// ---------- WEB TỔNG ----------
const T = [
  ['t01', 'Trang chủ tổng quan', 'Trong 10 giây khách hiểu đây là ai và chọn được đường đi: xem công trình, hỏi thiết kế, hay sang web con.', [], () =>
    khoi(anh('Ảnh công trình lớn nhất, tràn màn hình', R.dt ? '1' : '21/9') + `<p class="h1">Một câu nói rõ bên A làm gì, cho ai</p>` + `<div class="hang">${chinh('Đặt lịch tư vấn', 'tp4', 'Mở form tư vấn nhanh')}${phu('Xem công trình', 't06', 'Mở danh sách công trình')}</div>`, 'dau-trang')
    + khoi(tde('Bạn tìm gì cho không gian sống?', lk('So sánh ba thương hiệu', 't16', 'Mở trang tất cả thương hiệu')) + luoi(3, 1, baWeb()))
    + khoi(tde('Dịch vụ thiết kế và thi công', lk('Xem dịch vụ', 't04', 'Mở danh sách dịch vụ')) + luoi(2, 1, anh('Ảnh đội ngũ tại công trình', '3/2') + `<div>${doan('Làm trọn gói từ bản vẽ tới bàn giao', 3)}${phu('Đọc câu chuyện thương hiệu', 't02', 'Mở trang về thương hiệu')}</div>`), 'nen')
    + khoi(tde('Công trình tiêu biểu', lk('Tất cả công trình', 't06', 'Mở danh sách công trình')) + luoi(3, 1, congTrinh(R.dt ? 3 : 6, 't08')))
    + khoi(tde('Tin tức', lk('Tất cả tin', 't09', 'Mở danh sách tin')) + luoi(3, 1, ['Chọn phong cách cho nhà ba thế hệ', 'Một ngày ở xưởng gỗ', 'Công trình mới bàn giao'].map(t => the('Thẻ tin', 't10', 'Mở bài viết', 'Ảnh bài', t, 'Ngày đăng', '3/2')).join('')))
    + khoi(`<p class="h2">Bạn cần tư vấn?</p>${chinh('Liên hệ, đặt lịch', 't11', 'Mở trang liên hệ')}`, 'giua toi')],
  ['t02', 'Về thương hiệu', 'Tạo lòng tin: ai làm, làm bao lâu, từng làm gì.', [], () =>
    khoi(luoi(2, 1, anh('Chân dung người sáng lập', R.dt ? '1' : '4/5') + `<div><p class="h1">Câu chuyện người sáng lập</p>${doan('Vì sao bắt đầu, tin vào điều gì', 5)}${phu('Phong cách thiết kế', 't17', 'Mở trang phong cách')}</div>`))
    + khoi(tde('Các mốc chính') + luoi(4, 2, ['Năm 1', 'Năm 2', 'Năm 3', 'Hôm nay'].map(t => `<div class="moc"><b>${t}</b>${vach(2)}</div>`).join('')), 'nen')
    + khoi(tde('Giải thưởng, sở hữu trí tuệ', lk('Xem giấy tờ công bố', 't14', 'Mở mục sở hữu trí tuệ')) + luoi(4, 2, anh('Chứng nhận', '1').repeat(4)))
    + khoi(`<div class="hang">${chinh('Xem công trình', 't06', 'Mở danh sách công trình')}${phu('Ba thương hiệu', 't16', 'Mở trang tất cả thương hiệu')}</div>`, 'giua')],
  ...CON.map(w => ['t03' + w, 'Trang thương hiệu: ' + WEB[w].ten, `Giới thiệu ngắn về ${WEB[w].ten} rồi đưa khách vào đúng chỗ ở web con.`, [['chay', 'Web con đã mở'], ['sap', 'Sắp ra mắt']], () => trangThuongHieu(w)]),
  ['t04', 'Danh sách dịch vụ', 'Khách tự nhận ra mình cần gói nào.', [], () =>
    khoi(`<p class="h1">Dịch vụ</p>${doan('Chọn theo việc bạn đang cần')}` + luoi(2, 1, [['Thiết kế kiến trúc', 'Xây mới, cải tạo'], ['Thiết kế nội thất', 'Căn hộ, nhà phố, biệt thự'], ['Thi công trọn gói', 'Từ bản vẽ tới bàn giao'], ['Đặt đồ theo kích thước', 'Từng món theo phòng']].map(([t, p]) => the('Thẻ dịch vụ', 't05', 'Mở trang chi tiết dịch vụ', 'Ảnh dịch vụ', t, p, '3/2')).join('')))
    + khoi(`<p class="h2">Chưa biết chọn gói nào?</p>${chinh('Đặt lịch tư vấn', 't11', 'Mở trang đặt lịch')}`, 'giua toi')],
  ['t05', 'Chi tiết dịch vụ, quy trình', 'Trả lời ba câu: làm những gì, mất bao lâu, bắt đầu thế nào.', [], () =>
    khoi(dd(['Dịch vụ', 't04'], 'Thiết kế nội thất') + luoi(2, 1, anh('Ảnh dịch vụ', '3/2') + `<div><p class="h1">Thiết kế nội thất</p>${doan('Gồm những gì, hợp với ai', 3)}<div class="hang">${chinh('Đặt lịch tư vấn', 't11', 'Mở trang đặt lịch, chọn sẵn dịch vụ này')}${phu('Hỏi nhanh', 'tp4', 'Mở form tư vấn nhanh')}</div></div>`))
    + khoi(tde('Sáu bước làm việc') + luoi(3, 1, ['Gặp và lắng nghe', 'Khảo sát, ý tưởng', 'Bản vẽ chi tiết, 3D', 'Dự toán, hợp đồng', 'Thi công, giám sát', 'Bàn giao, bảo hành'].map((t, i) => `<div class="moc"><b>${i + 1}. ${t}</b>${vach(2)}</div>`).join('')), 'nen')
    + khoi(tde('Công trình đã làm') + luoi(3, 1, congTrinh(3, 't08')))
    + khoi(tde('Hỏi đáp') + hoiDap(['Mất bao lâu?', 'Chi phí tính thế nào?', 'Có làm ở tỉnh không?']))],
  ['t06', 'Danh sách công trình', 'Cho khách tìm công trình giống nhà mình.', [], () =>
    khoi(`<p class="h1">Công trình</p><div class="hang">${chip('Tất cả', '#', 'Hiện mọi công trình', 1)}${['Biệt thự', 'Căn hộ', 'Nhà phố', 'Khách sạn'].map(t => nut('Nhóm công trình', 't07', 'Mở trang riêng của nhóm', { c: 'chip', h: t })).join('')}</div>` + luoi(3, 1, congTrinh(6, 't08')) + `<div class="giua">${phu('Xem thêm', '#', 'Tải thêm công trình ngay bên dưới')}</div>`)],
  ['t07', 'Công trình theo nhóm', 'Trang riêng cho từng nhóm để Google tìm thấy, ví dụ “thiết kế biệt thự”.', [], () =>
    khoi(dd(['Công trình', 't06'], 'Biệt thự') + `<p class="h1">Biệt thự</p>${doan('Hai câu về cách bên A làm biệt thự', 2)}<div class="hang">${chip('Tất cả', 't06', 'Về danh sách đầy đủ')}${chip('Biệt thự', '#', 'Nhóm đang xem', 1)}${chip('Căn hộ', '#', 'Đổi sang nhóm khác')}</div>` + luoi(2, 1, congTrinh(4, 't08')))
    + khoi(`<p class="h2">Bạn sắp làm biệt thự?</p>${chinh('Đặt lịch tư vấn', 't11', 'Mở trang đặt lịch')}`, 'giua toi')],
  ['t08', 'Chi tiết công trình', 'Câu chuyện công trình, và lối đi thẳng tới từng món hàng trong ảnh.', [], () =>
    khoi(dd(['Công trình', 't06'], ['Biệt thự', 't07'], 'Biệt thự ven sông') + `<p class="h1">Biệt thự ven sông</p>` + nut('Ảnh lớn', 'tp3', 'Mở xem ảnh phóng to', { c: 'the', h: anh('Ảnh phòng khách', R.dt ? '4/3' : '21/9') }) + luoi(4, 2, ['Địa điểm', 'Diện tích', 'Hoàn thành', 'Phong cách'].map(t => `<div class="moc"><small>${t}</small><b>…</b></div>`).join('')) + doan('Gia chủ cần gì, bên A giải quyết thế nào', 4))
    + khoi(tde('Món hàng trong công trình này') + `<div class="phoi">${anh('Ảnh phối cảnh, có chấm trên từng món', '16/9')}${cham(1, 24, 62, 'a-c06', 'Chấm trên sofa')}${cham(2, 68, 30, 'b-c06', 'Chấm trên bàn thờ')}${cham(3, 82, 66, 'c-c06', 'Chấm trên ghế')}</div>` + luoi(3, 1, [['a', 'Sofa A1'], ['b', 'Bàn thờ B1 đặt sàn'], ['c', 'Armchair C1']].map(([w, t]) => `<div class="ba" style="--w:${WEB[w].mau}">${the(`Thẻ món ở ${WEB[w].ten}`, w + '-c06', `Sang trang món đó ở ${WEB[w].ten}, cùng tab`, 'Ảnh món', t, 'Bán ở ' + WEB[w].ten + ' ↗', '3/2')}</div>`).join('')), 'nen')
    + khoi(tde('Thư viện ảnh') + luoi(4, 2, Array.from({ length: 4 }, () => nut('Ảnh trong thư viện', 'tp3', 'Mở xem ảnh phóng to', { c: 'the', h: anh('Ảnh', '1') })).join('')))
    + khoi(`<p class="h2">Muốn không gian như thế này?</p>${chinh('Đặt lịch tư vấn', 't11', 'Mở trang đặt lịch, ghi sẵn tên công trình')}`, 'giua toi')
    + khoi(tde('Công trình khác') + luoi(3, 1, congTrinh(3, 't08', 1)))],
  ['t09', 'Danh sách tin', 'Bài viết của thương hiệu, tách với bài tư vấn mua hàng ở web con.', [], () =>
    khoi(`<p class="h1">Tin tức</p><div class="hang">${chip('Tất cả', '#', 'Hiện mọi bài', 1)}${chip('Công trình', '#', 'Lọc theo chuyên mục')}${chip('Phong cách', '#', 'Lọc theo chuyên mục')}${chip('Hoạt động', '#', 'Lọc theo chuyên mục')}</div>` + luoi(3, 1, ['Bài mới nhất', 'Chọn phong cách cho nhà ba thế hệ', 'Một ngày ở xưởng gỗ', 'Công trình mới bàn giao', 'Màu gỗ hợp nhà ít sáng', 'Giữ đồ gỗ mùa nồm'].map(t => the('Thẻ tin', 't10', 'Mở bài viết', 'Ảnh bài', t, 'Ngày đăng', '3/2')).join('')) + `<div class="giua">${phu('Trang sau', '#', 'Sang trang tiếp theo của danh sách')}</div>`)],
  ['t10', 'Chi tiết tin', 'Đọc thoải mái, cuối bài luôn có việc để làm tiếp.', [], () =>
    khoi(dd(['Tin tức', 't09'], 'Tên bài') + `<div class="hep"><p class="h1">Chọn phong cách cho nhà ba thế hệ</p>${anh('Ảnh bài', '16/9')}${doan('Mở bài', 4)}${lk('Mục lục', '#', 'Nhảy tới phần trong bài')}${vach(5)}${nut('Món nhắc trong bài', 'a-c06', 'Sang trang món đó ở Web con A', { c: 'ngang', h: anh('Ảnh', '1') + '<span><b>Sofa A1</b><small>Bán ở Web con A ↗</small></span>' })}${vach(4)}<div class="hang">${phu('Chia sẻ', 'x', 'Mở Facebook, Zalo hoặc chép link')}${chinh('Hỏi tư vấn', 'tp4', 'Mở form tư vấn nhanh')}</div></div>`)
    + khoi(tde('Bài liên quan') + luoi(3, 1, ['Một ngày ở xưởng gỗ', 'Màu gỗ hợp nhà ít sáng', 'Giữ đồ gỗ mùa nồm'].map(t => the('Thẻ tin', 't10', 'Mở bài viết', 'Ảnh bài', t, 'Ngày đăng', '3/2')).join('')), 'nen')],
  ['t11', 'Liên hệ, đặt lịch tư vấn', 'Lấy được số điện thoại và nhu cầu trong một phút.', [['thuong', 'Bình thường'], ['loi', 'Nhập sai'], ['gui', 'Đang gửi'], ['mang', 'Mất mạng']], () =>
    khoi(luoi(2, 1, `<div><p class="h1">Đặt lịch tư vấn</p>${mangLoi()}<div class="hang">${['Thiết kế', 'Thi công', 'Đặt đồ', 'Hợp tác'].map((t, i) => nut('Chọn nhu cầu', '#', 'Đánh dấu nhu cầu, chọn được nhiều', { c: 'chip' + (i ? '' : ' bat'), h: t })).join('')}</div>${o('Họ tên', 'ten', 'Khách xem thử')}${o('Số điện thoại', 'sdt', '0900 000 000', 1)}${o('Khu vực, diện tích', 'kv')}${o('Ngày muốn hẹn', 'ngay')}${oDai('Ghi chú', 'gc')}${dongY('t14')}${guiNut('Gửi yêu cầu', 't12', 'Kiểm số điện thoại, gửi, rồi mở trang thành công')}</div><div>${nut('Bản đồ showroom', 'x', 'Mở ứng dụng bản đồ để chỉ đường', { c: 'the', h: anh('Bản đồ showroom', '4/3') })}<p class="doan">Địa chỉ, giờ mở cửa</p><div class="hang">${phu('Gọi hotline', 'x', 'Mở cuộc gọi')}${phu('Nhắn Zalo', 'x', 'Mở Zalo, tab mới')}</div></div>`))],
  ['t12', 'Gửi thành công', 'Khách biết chắc đã gửi được và khi nào có người gọi.', [], () =>
    khoi(`<div class="hep giua"><p class="h1">Đã nhận yêu cầu</p>${doan('Mã yêu cầu T-0001. Nhân viên gọi lại trong … giờ làm việc.')}<div class="hang giua">${chinh('Xem công trình', 't06', 'Mở danh sách công trình')}${phu('Nhắn Zalo kèm mã', 'x', 'Mở Zalo, điền sẵn mã yêu cầu')}${phu('Về trang chủ', 't01', 'Về trang chủ web tổng')}</div></div>`)
    + khoi(tde('Trong lúc chờ, xem thử') + luoi(3, 1, baWeb()), 'nen')],
  ['t13', 'Tìm kiếm', 'Tìm trong web tổng, và chỉ đường nếu thứ khách tìm nằm ở web con.', [['co', 'Có kết quả'], ['khong', 'Không ra kết quả']], () =>
    khoi(`<div class="tim">${o('Tìm trong web tổng', 'tim', coKhong('sofa', 'xofa'))}${chinh('Tìm', '#', 'Tìm ngay, không tải lại trang')}</div>`
      + coKhong(`<p class="doan">3 kết quả ở web tổng</p>${nut('Kết quả công trình', 't08', 'Mở công trình', { c: 'ngang', h: anh('Ảnh', '1') + '<span><b>Biệt thự ven sông</b><small>Công trình</small></span>' })}${nut('Kết quả dịch vụ', 't05', 'Mở dịch vụ', { c: 'ngang', h: anh('Ảnh', '1') + '<span><b>Đặt đồ theo kích thước</b><small>Dịch vụ</small></span>' })}${nut('Kết quả tin', 't10', 'Mở bài viết', { c: 'ngang', h: anh('Ảnh', '1') + '<span><b>Chọn phong cách cho nhà ba thế hệ</b><small>Tin tức</small></span>' })}`, `<div class="bao">Không có kết quả cho “xofa”. Có phải bạn tìm “sofa”?</div>${phu('Tìm “sofa”', '=co', 'Tìm lại với từ gợi ý')}`)
      + tde('Tìm mua sản phẩm? Tìm tiếp ở') + `<div class="hang">${CON.map(w => phu(`Tìm ở ${WEB[w].ten} ↗`, w + '-c09', 'Sang web con, giữ nguyên từ khóa')).join('')}</div>`)],
  ['t14', 'Chính sách', 'Bảo mật, điều khoản, sở hữu trí tuệ.', [], () =>
    khoi(`<p class="h1">Chính sách</p>` + luoi(2, 1, hoiDap(['Bảo mật thông tin', 'Điều khoản sử dụng', 'Công bố sở hữu trí tuệ']) + `<div>${doan('Nội dung mục đang chọn', 8)}${lk('Hỏi thêm', 't11', 'Mở trang liên hệ')}</div>`, 'cot-hep'))],
  ['t15', 'Không tìm thấy trang', 'Link cũ hoặc gõ sai vẫn có đường đi tiếp.', [], () =>
    khoi(`<div class="hep giua"><p class="h1">Không tìm thấy trang này</p>${doan('Link có thể đã đổi hoặc gõ nhầm.')}<div class="hang giua">${chinh('Tìm trên web', 't13', 'Mở trang tìm kiếm')}${phu('Về trang chủ', 't01', 'Về trang chủ')}${phu('Xem công trình', 't06', 'Mở danh sách công trình')}</div></div>`) + khoi(luoi(3, 1, baWeb()), 'nen')],
  ['t16', 'Tất cả thương hiệu', 'So ba web con cạnh nhau để khách chọn đúng ngay lần đầu.', [], () =>
    khoi(`<p class="h1">Ba thương hiệu, ba cách sống</p>${doan('Một câu giúp khách tự chọn')}` + CON.map(w => `<div class="ba" style="--w:${WEB[w].mau}">${luoi(2, 1, anh('Ảnh không gian', '3/2') + `<div><p class="h2">${WEB[w].ten}</p>${doan(WEB[w].loai + '. Hợp với: …', 2)}<div class="hang">${chinh(`Tìm hiểu ${WEB[w].ten}`, 't03' + w, 'Mở trang giới thiệu thương hiệu')}${phu(`Vào ${WEB[w].ten} ↗`, w + '-c01', 'Sang thẳng web con, cùng tab')}</div></div>`)}</div>`).join(''))],
  ['t17', 'Phong cách thiết kế', 'Giải thích phong cách riêng của bên A bằng hình.', [], () =>
    khoi(`<p class="h1">Phong cách của bên A</p>${doan('Một câu định nghĩa', 3)}` + anh('Ảnh minh họa phong cách', '21/9'))
    + khoi(luoi(3, 1, ['Đường nét', 'Màu và chất liệu', 'Cách bày trí'].map(t => `<div>${anh(t, '1')}${doan(t, 2)}</div>`).join('')), 'nen')
    + khoi(tde('Phong cách này trong công trình thật') + luoi(3, 1, congTrinh(3, 't08')) + `<div class="hang">${chinh('Xem ba thương hiệu', 't16', 'Mở trang tất cả thương hiệu')}${phu('Đặt lịch tư vấn', 't11', 'Mở trang đặt lịch')}</div>`)]
];
function trangThuongHieu(w) {
  const W = WEB[w], khac = CON.filter(x => x !== w);
  return khoi(anh('Ảnh không gian của thương hiệu', R.dt ? '4/3' : '21/9') + `<p class="h1">${W.ten}</p>${doan(W.loai + '. Ba câu: là gì, khác gì, hợp với ai.', 2)}`
    + (R.tt === 'sap' ? `<div class="bao"><b>Sắp ra mắt.</b> Để lại số điện thoại, chúng tôi báo khi mở.</div><div class="tim">${o('Số điện thoại', 'sdt', '')}${chinh('Báo cho tôi', '#', 'Lưu số vào danh sách chờ, hiện lời cảm ơn tại chỗ')}</div><div class="hang">${phu('Đặt lịch tư vấn', 't11', 'Muốn hỏi ngay thì mở trang đặt lịch')}</div>`
      : `<div class="hang">${chinh(`Vào ${W.ten} ↗`, w + '-c01', 'Sang trang chủ web con, cùng tab')}</div>`), 'ba dau-trang').replace('<section', `<section style="--w:${W.mau}"`)
    + (R.tt === 'sap' ? '' : khoi(tde('Tìm theo nhóm') + luoi(4, 2, W.dm.map(([t]) => the('Ô danh mục', w + '-c04', 'Sang thẳng danh mục đó ở web con', 'Ảnh nhóm', t, '', '1')).join('')))
      + khoi(tde('Bộ sưu tập nổi bật') + luoi(3, 1, W.bst.slice(0, 3).map(t => the('Thẻ bộ sưu tập', w + '-c08', 'Sang bộ sưu tập đó ở web con', 'Ảnh bộ', t, '', '3/2')).join('')), 'nen'))
    + khoi(tde('Trong công trình thật') + luoi(3, 1, congTrinh(3, 't08')))
    + khoi(tde('Hai thương hiệu còn lại') + luoi(2, 2, khac.map(x => `<div class="ba" style="--w:${WEB[x].mau}">${the('Khối ' + WEB[x].ten, 't03' + x, 'Mở trang giới thiệu ' + WEB[x].ten, 'Ảnh', WEB[x].ten, WEB[x].loai, '3/2')}</div>`).join('')))}

// ---------- LỚP NỔI WEB TỔNG ----------
const TP = [
  ['tp1', 'Menu Thương hiệu', 'Chỗ có cả hai lối: tìm hiểu trước, hoặc vào thẳng web con.', [], 't01', 'tren', () =>
    luoi(3, 1, CON.map(w => `<div class="ba" style="--w:${WEB[w].mau}">${anh('Ảnh', '16/9')}<p class="h2">${WEB[w].ten}</p>${doan(WEB[w].loai)}<div class="hang">${phu(`Tìm hiểu ${WEB[w].ten}`, 't03' + w, 'Mở trang giới thiệu thương hiệu')}${chinh(`Vào ${WEB[w].ten} ↗`, w + '-c01', 'Lối tắt: sang thẳng web con, cùng tab')}</div></div>`).join('')) + lk('So sánh ba thương hiệu', 't16', 'Mở trang tất cả thương hiệu')],
  ['tp2', 'Menu điện thoại', 'Toàn bộ menu trên màn hình nhỏ, nút đủ lớn cho ngón tay.', [], 't01', 'phai', () =>
    `<div class="hoi">${[['Trang chủ', 't01'], ['Về thương hiệu', 't02'], ['Dịch vụ', 't04'], ['Công trình', 't06'], ['Tin tức', 't09'], ['Liên hệ', 't11']].map(([t, d]) => nut(t, d, 'Mở trang ' + t, { c: 'dong' })).join('')}</div><p class="doan">Thương hiệu</p>${CON.map(w => `<div class="ba hang" style="--w:${WEB[w].mau}">${phu(WEB[w].ten, 't03' + w, 'Mở trang giới thiệu')}${chinh(`Vào web ${w.toUpperCase()} ↗`, w + '-c01', 'Sang thẳng web con')}</div>`).join('')}<div class="hang">${phu('Gọi', 'x', 'Mở cuộc gọi')}${phu('Zalo', 'x', 'Mở Zalo')}</div>`],
  ['tp3', 'Xem ảnh phóng to', 'Xem ảnh lớn mà vẫn bấm được vào món hàng.', [], 't08', 'giua-m', () =>
    `<div class="phoi">${anh('Ảnh lớn, chụm hai ngón để phóng', '16/10')}${cham(1, 30, 60, 'a-c06', 'Chấm trên sofa')}${cham(2, 74, 40, 'c-c06', 'Chấm trên ghế')}</div><div class="hang giua">${phu('Ảnh trước', '#', 'Lùi một ảnh, vuốt cũng được')}<span>3 / 12</span>${phu('Ảnh sau', '#', 'Tới ảnh tiếp theo')}</div>`],
  ['tp4', 'Form tư vấn nhanh', 'Hỏi ít nhất có thể: tên, số điện thoại, nhu cầu.', [['thuong', 'Bình thường'], ['loi', 'Nhập sai']], 't01', 'giua-m', () =>
    `<p class="h2">Để lại số, chúng tôi gọi lại</p>${o('Họ tên', 'ten', 'Khách xem thử')}${o('Số điện thoại', 'sdt', '0900 000 000', 1)}<div class="hang">${['Thiết kế', 'Thi công', 'Mua đồ'].map((t, i) => nut('Chọn nhu cầu', '#', 'Đánh dấu nhu cầu', { c: 'chip' + (i ? '' : ' bat'), h: t })).join('')}</div>${dongY('t14')}${guiNut('Gửi', 't12', 'Kiểm số điện thoại, gửi, mở trang thành công')}${lk('Muốn chọn ngày hẹn', 't11', 'Mở form đầy đủ')}`],
  ['tp5', 'Cụm nút liên hệ', 'Một nút nổi ở mọi trang, mở ra đủ cách liên hệ.', [], 't01', 'goc', () =>
    `<div class="hoi">${nut('Gọi hotline', 'x', 'Mở cuộc gọi', { c: 'dong' })}${nut('Zalo', 'x', 'Mở Zalo kèm tên trang đang xem', { c: 'dong' })}${nut('Messenger', 'x', 'Mở Messenger kèm mã trang', { c: 'dong' })}${nut('Chat trên web', 'tp6', 'Mở khung chat', { c: 'dong' })}${nut('Đặt lịch tư vấn', 't11', 'Mở trang đặt lịch', { c: 'dong' })}${nut('Để lại số', 'tp4', 'Mở form tư vấn nhanh', { c: 'dong' })}</div>`],
  ['tp6', 'Khung chat web tổng', 'Hỏi về dịch vụ, công trình; hỏi món hàng thì chỉ sang đúng web con.', [['trong', 'Trong giờ'], ['ngoai', 'Ngoài giờ']], 't01', 'goc', () =>
    `<p class="h2">Chat với chúng tôi</p><p class="ghi">${R.tt === 'ngoai' ? 'Ngoài giờ làm việc' : 'Đang có người trực'}</p>${R.tt === 'ngoai' ? `<div class="tin">Chúng tôi trả lời từ … giờ sáng. Để lại số, nhân viên sẽ gọi bạn trước.</div>${chinh('Để lại số điện thoại', 'tp4', 'Mở form nhanh, sáng mai có trong danh sách yêu cầu')}` : `<div class="tin toi-n">Bên mình có làm trọn gói căn hộ không?</div><div class="tin">Dạ có. Bạn xem các bước làm việc ở đây ạ.</div>${lk('Xem dịch vụ', 't05', 'Mở trang dịch vụ, chat vẫn mở')}`}<div class="tim">${o('Tin nhắn', 'tn')}${phu('Gửi tin', '#', 'Gửi tin, giữ cuộc chat khi đổi trang')}</div>`]
];

// ---------- WEB CON (dùng cho A, B, C) ----------
const W = () => WEB[R.w];
const boLoc = () => W().loc.map(([t, ds], i) => `<div class="loc"><b>${t}</b><div class="hang">${ds.map((d, j) => nut('Lọc theo ' + t.toLowerCase(), '#', 'Chọn hoặc bỏ, danh sách đổi ngay', { c: 'chip' + (R.tt === 'khong' || (!i && !j) ? ' bat' : ''), h: d })).join('')}</div></div>`).join('');
const sapXep = () => `<div class="hang">${nut('Sắp xếp', '#', 'Mới nhất, bán chạy, giá tăng, giá giảm', { c: 'phu-n', h: 'Sắp xếp: Mới nhất ▾' })}<span class="dt">${phu('Bộ lọc', 'p04', 'Mở bảng lọc trên điện thoại')}</span></div>`;
const daDung = ds => `<div class="hang">${ds.map(t => nut('Bỏ điều kiện lọc', '#', 'Bỏ một điều kiện, danh sách rộng ra', { c: 'chip bat', h: t + ' ×' })).join('')}</div>`;
const xuong = n => luoi(4, 2, Array.from({ length: n }, () => `<span class="the">${anh('', '1')}${vach(2)}</span>`).join(''), 'tai');
const hangGio = () => gio[R.w].map(([t, tc, sl]) => `<div class="mon">${nut('Tên món trong giỏ', 'c06', 'Mở lại trang món', { c: 'ngang', h: anh('Ảnh', '1') + `<span><b>${t}</b><small>${tc}</small></span>` })}<div class="hang">${nut('Giảm số lượng', '#', 'Bớt 1, về 0 thì hỏi lại trước khi xóa', { c: 'chip', h: '−' })}<span>${sl}</span>${nut('Tăng số lượng', '#', 'Thêm 1', { c: 'chip', h: '+' })}${nut('Xóa món', '#', 'Bỏ khỏi giỏ, có nút hoàn tác', { c: 'lk', h: 'Xóa' })}</div></div>`).join('');
const gioTrong = () => `<div class="bao">Giỏ của ${W().ten} đang trống.</div><div class="hang">${chinh('Xem sản phẩm', 'c03', 'Mở tất cả sản phẩm')}${phu('Xem bộ sưu tập', 'c07', 'Mở danh sách bộ sưu tập')}</div>`;
const duongDan = (...m) => dd([W().ten, 'c01'], ...m);

const C = [
  ['c01', 'Trang chủ web con', 'Cho khách chọn cách tìm: theo nhóm hàng, theo bộ sưu tập, hoặc xem công trình thật.', [], () =>
    khoi(anh('Ảnh bìa mùa này', R.dt ? '1' : '21/9') + `<p class="h1">${W().loai}</p><div class="hang">${chinh('Xem bộ sưu tập mới', 'c08', 'Mở bộ sưu tập đang giới thiệu')}${phu('Xem tất cả sản phẩm', 'c03', 'Mở danh sách đầy đủ')}</div>`, 'dau-trang')
    + khoi(tde('Tìm theo nhóm') + luoi(4, 2, W().dm.map(([t, c]) => the('Ô danh mục cấp 1', 'c04', 'Mở danh mục cấp 1', 'Ảnh nhóm', t, c.length + ' loại', '1')).join('')))
    + khoi(tde('Sản phẩm nổi bật', lk('Tất cả sản phẩm', 'c03', 'Mở danh sách đầy đủ')) + `<div class="hang">${W().dm.map(([t], i) => nut('Tab nhóm hàng', '#', 'Đổi nhóm sản phẩm ngay tại chỗ', { c: 'chip' + (i ? '' : ' bat'), h: t })).join('')}</div>` + luoi(4, 2, sanPham(4)), 'nen')
    + khoi(tde('Bộ sưu tập', lk('Tất cả bộ sưu tập', 'c07', 'Mở danh sách bộ sưu tập')) + luoi(3, 1, W().bst.slice(0, 3).map(t => the('Thẻ bộ sưu tập', 'c08', 'Mở bộ sưu tập', 'Ảnh bộ', t, 'Một câu giới thiệu', '3/2')).join('')))
    + khoi(luoi(2, 1, anh('Ảnh thợ đo tại nhà', '3/2') + `<div><p class="h2">Làm theo kích thước nhà bạn</p>${doan('Đổi cỡ, màu, chất liệu', 2)}${phu('Xem dịch vụ đặt riêng', 'c20', 'Mở trang dịch vụ')}</div>`), 'nen')
    + khoi(tde('Trong nhà khách', lk('Xem công trình', 'c10', 'Mở danh sách công trình')) + luoi(3, 1, congTrinh(3, 'c11')))
    + khoi(tde('Khách nói gì', lk('Xem đánh giá', 'c19', 'Mở trang đánh giá')) + luoi(3, 1, `<div class="moc"><b>★★★★★</b>${vach(3)}</div>`.repeat(3)))
    + khoi(tde('Tư vấn', lk('Tất cả bài', 'c12', 'Mở danh sách bài tư vấn')) + luoi(3, 1, [W().baiTuVan, W().chuDe, 'Bảo quản đồ gỗ mùa nồm'].map(t => the('Thẻ bài tư vấn', 'c13', 'Mở bài tư vấn', 'Ảnh bài', t, '', '3/2')).join('')))
    + khoi(`<p class="h2">Chưa biết chọn mẫu nào?</p>${chinh('Nhận tư vấn', 'p10', 'Mở form để lại số')}`, 'giua toi')],
  ['c02', 'Về web con', 'Câu chuyện riêng của loại hàng: xưởng, vật liệu, người làm.', [], () =>
    khoi(luoi(2, 1, anh('Ảnh xưởng', '4/3') + `<div><p class="h1">Câu chuyện ${W().ten}</p>${doan('Làm gì, làm cho ai', 5)}</div>`))
    + khoi(luoi(3, 1, ['Vật liệu', 'Tay nghề', 'Bảo hành'].map(t => `<div>${anh(t, '3/2')}${doan(t, 2)}</div>`).join('')), 'nen')
    + khoi(`<div class="hang">${chinh('Đến showroom', 'c17', 'Mở địa chỉ, giờ mở cửa')}${phu('Tìm hiểu vật liệu', 'c21', 'Mở trang chủ đề')}${phu('Người sáng lập ↗', 't02', 'Sang trang về thương hiệu ở web tổng')}</div>`, 'giua')],
  ['c03', 'Tất cả sản phẩm', 'Danh sách đầy đủ, có nhóm hàng để rẽ vào nhanh.', [['co', 'Bình thường'], ['tai', 'Đang tải']], () =>
    khoi(duongDan('Sản phẩm') + `<p class="h1">Tất cả sản phẩm</p><div class="hang">${W().dm.map(([t]) => nut('Chip danh mục cấp 1', 'c04', 'Mở danh mục cấp 1', { c: 'chip', h: t })).join('')}</div>` + sapXep() + (R.tt === 'tai' ? xuong(8) : luoi(4, 2, sanPham(8)) + `<div class="giua">${phu('Xem thêm', '#', 'Tải thêm ngay bên dưới, giữ vị trí đang xem')}</div>`))],
  ['c04', 'Danh mục cấp 1', 'Rẽ xuống đúng loại hàng, hoặc xem gợi ý phối cả phòng.', [], () =>
    khoi(duongDan(['Sản phẩm', 'c03'], W().dm[0][0]) + `<p class="h1">${W().dm[0][0]}</p>${doan('Hai câu giúp khách chọn', 1)}` + luoi(R.dt ? 3 : 6, 3, W().dm[0][1].map(t => the('Ô danh mục cấp 2', 'c05', 'Mở danh sách loại hàng đó', 'Ảnh', t, '', '1')).join('')))
    + khoi(tde('Được xem nhiều') + luoi(4, 2, sanPham(4)), 'nen')
    + khoi(tde('Phối cả phòng theo bộ') + luoi(3, 1, W().bst.slice(0, 3).map(t => the('Thẻ bộ sưu tập', 'c08', 'Mở bộ sưu tập', 'Ảnh bộ', t, '', '3/2')).join('')))
    + khoi(nut('Bài tư vấn chọn hàng', 'c13', 'Mở bài tư vấn', { c: 'ngang', h: anh('Ảnh', '1') + `<span><b>${W().baiTuVan}</b><small>Bài tư vấn</small></span>` }))],
  ['c05', 'Danh mục cấp 2 và bộ lọc', 'Thu hẹp từ vài chục món xuống vài món đáng xem.', [['co', 'Có kết quả'], ['khong', 'Không ra kết quả'], ['tai', 'Đang tải']], () => {
    const ten = W().dm[0][1][0];
    return khoi(duongDan(['Sản phẩm', 'c03'], [W().dm[0][0], 'c04'], ten) + `<p class="h1">${ten}</p>` + sapXep()
      + `<div class="co-loc"><aside class="pc">${boLoc()}</aside><div>`
      + (R.tt === 'khong' ? daDung(W().loc.map(l => l[1][0])) + `<div class="bao">Không có món nào khớp cả ${W().loc.length} điều kiện.</div><div class="hang">${chinh('Bỏ điều kiện cuối', '=co', 'Bỏ điều kiện vừa chọn, hiện lại kết quả')}${phu('Xóa hết bộ lọc', '=co', 'Hiện mọi món trong loại này')}${phu('Nhờ tư vấn', 'p10', 'Mở form, ghi sẵn điều kiện đã chọn')}</div>${tde('Gần giống nhất')}` + luoi(3, 2, sanPham(3))
        : R.tt === 'tai' ? xuong(6) : daDung([W().loc[0][1][0]]) + `<p class="doan">12 món</p>` + luoi(3, 2, sanPham(6)) + `<div class="giua">${phu('Xem thêm', '#', 'Tải thêm ngay bên dưới')}</div>`) + `</div></div>`)
  }],
  ['c06', 'Chi tiết sản phẩm', 'Đủ thông tin để khách quyết định mà không phải hỏi, và nhiều cách để hỏi nếu cần.', [['gia', 'Có giá'], ['khonggia', 'Không hiện giá'], ['ngung', 'Ngừng bán']], () => {
    const ten = W().sp[0], ngung = R.tt === 'ngung';
    return khoi(duongDan(['Sản phẩm', 'c03'], [W().dm[0][0], 'c04'], [W().dm[0][1][0], 'c05'], ten)
      + luoi(2, 1, `<div>${nut('Ảnh lớn', 'p05', 'Mở xem ảnh phóng to', { c: 'the', h: anh('Ảnh món, đổi theo màu đang chọn', '1') })}${luoi(5, 5, Array.from({ length: 5 }, () => nut('Ảnh nhỏ', '#', 'Đổi ảnh lớn', { c: 'the', h: anh('', '1') })).join(''))}</div>
        <div><p class="h1">${ten}</p>${nut('Tên bộ sưu tập', 'c08', 'Mở bộ sưu tập của món này', { c: 'lk', h: 'Thuộc ' + W().bst[0] })} ${nut('Điểm đánh giá', 'c19', 'Mở trang đánh giá, lọc sẵn món này', { c: 'lk', h: '★ 4,9, xem đánh giá' })}
        <p class="gia">${ngung ? 'Ngừng bán' : R.tt === 'khonggia' ? 'Liên hệ báo giá' : GIA}</p>${doan('Hai dòng: chất liệu, kích thước chính')}`
        + (ngung ? `<div class="bao">Món này không còn làm nữa. Dưới đây là món tương tự.</div>${luoi(2, 2, [1, 2].map(i => nut('Món tương tự', 'c06', 'Mở trang món tương tự', { c: 'the', h: anh('Ảnh món', '1') + `<b>${W().sp[i]}</b><small>${GIA}</small>` })).join(''))}${chinh('Hỏi làm riêng mẫu cũ', 'p10', 'Mở form, ghi sẵn tên món')}`
          : `<p class="nhan">Màu</p><div class="hang">${W().mau4.map((m, i) => nut('Ô màu', '#', 'Đổi màu đang chọn, ảnh và giá đổi theo', { c: 'chip' + (i === 1 ? ' bat' : ''), h: m })).join('')}</div>${lk('Xem bảng màu, chất liệu', 'p06', 'Mở bảng màu và chất liệu')}
          ${W().boc ? `<p class="nhan">Chất liệu bọc</p><div class="hang">${W().boc.map((m, i) => nut('Ô chất liệu bọc', '#', 'Đổi chất liệu, giá đổi theo', { c: 'chip' + (i ? '' : ' bat'), h: m })).join('')}</div>` : ''}
          <p class="nhan">Kích thước</p><div class="hang">${W().co.map((m, i) => nut('Ô kích thước', '#', 'Đổi cỡ, giá đổi theo', { c: 'chip' + (i ? '' : ' bat'), h: m })).join('')}</div><div class="hang">${lk('Bảng kích thước', 'p07', 'Mở bảng số đo' + (R.w === 'b' ? ' và Lỗ Ban' : ''))}${lk('Cần kích thước riêng', 'p08', 'Mở ô ghi số đo riêng')}</div>
          <div class="hang"><span class="nhan">Số lượng</span>${nut('Giảm', '#', 'Bớt 1, thấp nhất là 1', { c: 'chip', h: '−' })}<span>1</span>${nut('Tăng', '#', 'Thêm 1', { c: 'chip', h: '+' })}</div>
          <div class="hang">${chinh('Thêm vào giỏ báo giá', 'p09', 'Thêm món kèm màu, cỡ; hiện thông báo đã thêm')}${phu('Nhận báo giá ngay', 'p10', 'Form nhanh cho riêng món này')}</div>
          <div class="hang">${nut('Zalo', 'x', 'Mở Zalo, điền sẵn tên món và tên web', { c: 'phu-n' })}${nut('Messenger', 'x', 'Mở Messenger kèm mã món', { c: 'phu-n' })}${nut('Gọi', 'x', 'Mở cuộc gọi', { c: 'phu-n' })}${phu('Chat', 'p11', 'Mở chat trên web, biết khách đang xem món nào')}</div>`) + `</div>`))
      + khoi(hoiDap(['Mô tả', 'Thông số', 'Bảo hành, vận chuyển', 'Hỏi đáp về món này']) + lk('Đọc chính sách đầy đủ', 'c18', 'Mở trang chính sách'), 'nen')
      + khoi(tde('Có trong công trình') + luoi(3, 1, congTrinh(3, 'c11')))
      + khoi(tde('Cùng bộ') + luoi(4, 2, sanPham(4, 1)))
  }],
  ['c07', 'Danh sách bộ sưu tập', 'Cho khách mua theo gu, không theo từng món.', [], () =>
    khoi(duongDan('Bộ sưu tập') + `<p class="h1">Bộ sưu tập</p>${doan('Một câu: mỗi bộ chung một dáng, một bảng màu')}` + (R.w === 'c' ? `<div class="hang">${['Phòng khách', 'Phòng ăn', 'Phòng ngủ'].map((t, i) => nut('Tab phòng', '#', 'Chỉ hiện bộ của phòng đó', { c: 'chip' + (i ? '' : ' bat'), h: t })).join('')}</div>` : '') + luoi(2, 1, W().bst.map(t => the('Thẻ bộ sưu tập', 'c08', 'Mở bộ sưu tập', 'Ảnh phối cả phòng', t, 'Một câu giới thiệu, số món', '16/9')).join('')))
    + khoi(`<p class="h2">Chưa biết bộ nào hợp nhà mình?</p>${chinh('Gửi ảnh phòng, nhận gợi ý', 'p10', 'Mở form có ô gửi ảnh')}`, 'giua toi')],
  ['c08', 'Chi tiết bộ sưu tập', 'Thấy cả bộ trong một phòng, rồi lấy cả bộ hoặc từng món.', [], () =>
    khoi(duongDan(['Bộ sưu tập', 'c07'], W().bst[0]) + `<p class="h1">${W().bst[0]}</p>${doan('Câu chuyện của bộ', 2)}<div class="phoi">${anh('Ảnh phối cả bộ, có chấm trên từng món', '16/9')}${cham(1, 28, 60, 'c06', 'Chấm trên món 1')}${cham(2, 70, 48, 'c06', 'Chấm trên món 2')}</div>`)
    + khoi(tde('Các món trong bộ', chinh('Thêm cả bộ vào giỏ', 'p09', 'Thêm mọi món, rồi bỏ bớt trong giỏ')) + luoi(4, 2, W().sp.slice(0, 4).map(t => `<div>${the('Thẻ sản phẩm', 'c06', 'Mở trang chi tiết món đó', 'Ảnh món', t, GIA, '1')}${phu('Thêm món này', 'p09', 'Thêm riêng món đó vào giỏ')}</div>`).join('')), 'nen')
    + khoi(tde('Bộ này trong nhà khách') + luoi(3, 1, congTrinh(3, 'c11')))
    + khoi(tde('Bộ khác') + luoi(3, 1, W().bst.slice(1, 4).map(t => the('Thẻ bộ sưu tập', 'c08', 'Mở bộ sưu tập', 'Ảnh bộ', t, '', '3/2')).join('')))],
  ['c09', 'Tìm kiếm', 'Gõ không dấu, gõ sai nhẹ vẫn ra.', [['co', 'Có kết quả'], ['khong', 'Không ra kết quả']], () =>
    khoi(`<div class="tim">${o('Tìm trong ' + W().ten, 'timc', coKhong(W().dm[0][1][0].toLowerCase(), 'tủ rượu'))}${chinh('Tìm', '#', 'Tìm ngay, gợi ý hiện khi đang gõ')}</div><div class="hang">${W().dm[0][1].slice(0, 4).map(t => nut('Từ khóa gợi ý', '#', 'Điền từ khóa và tìm luôn', { c: 'chip', h: t })).join('')}</div>`
      + coKhong(`<p class="doan">8 món, 1 bộ sưu tập, 2 bài</p>` + luoi(4, 2, sanPham(4)) + nut('Kết quả bộ sưu tập', 'c08', 'Mở bộ sưu tập', { c: 'ngang', h: anh('Ảnh', '1') + `<span><b>${W().bst[0]}</b><small>Bộ sưu tập</small></span>` }) + nut('Kết quả bài tư vấn', 'c13', 'Mở bài', { c: 'ngang', h: anh('Ảnh', '1') + `<span><b>${W().baiTuVan}</b><small>Bài tư vấn</small></span>` }),
        `<div class="bao">${W().ten} chưa có “tủ rượu”.</div><div class="hang">${chinh('Nhờ tư vấn, đặt làm riêng', 'p10', 'Mở form, ghi sẵn từ khóa')}${phu('Xem tất cả sản phẩm', 'c03', 'Mở danh sách đầy đủ')}</div>${tde('Khách khác hay xem')}` + luoi(4, 2, sanPham(4, 2))))],
  ['c10', 'Danh sách công trình', 'Chỉ những công trình có dùng hàng của web này.', [], () =>
    khoi(duongDan('Công trình') + `<p class="h1">Công trình dùng hàng ${W().ten}</p><div class="hang">${chip('Tất cả', '#', 'Hiện mọi công trình', 1)}${['Căn hộ', 'Nhà phố', 'Biệt thự'].map(t => nut('Lọc loại nhà', '#', 'Lọc theo loại nhà', { c: 'chip', h: t })).join('')}</div>` + luoi(3, 1, congTrinh(6, 'c11')))],
  ['c11', 'Chi tiết công trình', 'Bản tóm tắt: ảnh, món đã dùng, và đường về bản đầy đủ ở web tổng.', [], () =>
    khoi(duongDan(['Công trình', 'c10'], ctr[1]) + `<p class="h1">${ctr[1]}</p>` + nut('Ảnh công trình', 'p05', 'Mở xem ảnh phóng to', { c: 'the', h: anh('Ảnh công trình', '16/9') }) + doan('Ba câu tóm tắt', 2) + lk('Đọc bản đầy đủ ở web tổng ↗', 't08', 'Sang trang công trình ở web tổng, cùng tab'))
    + khoi(tde('Món đã dùng') + luoi(4, 2, sanPham(4)) + chinh('Tôi muốn bộ như thế này', 'p10', 'Mở form, ghi sẵn tên công trình'), 'nen')
    + khoi(tde('Công trình khác') + luoi(3, 1, congTrinh(3, 'c11', 2)))],
  ['c12', 'Danh sách bài tư vấn', 'Trả lời câu hỏi trước khi mua, kéo khách từ Google.', [], () =>
    khoi(duongDan('Tư vấn') + `<p class="h1">Tư vấn</p><div class="hang">${['Chọn mẫu', 'Kích thước', 'Vật liệu', 'Bảo quản'].map((t, i) => nut('Chủ đề bài', '#', 'Lọc theo chủ đề', { c: 'chip' + (i ? '' : ' bat'), h: t })).join('')}</div>` + luoi(3, 1, [W().baiTuVan, W().chuDe, 'Bảo quản đồ gỗ mùa nồm', 'Đo phòng trước khi đặt', 'Phân biệt các loại gỗ', 'Chọn màu theo ánh sáng'].map(t => the('Thẻ bài tư vấn', 'c13', 'Mở bài tư vấn', 'Ảnh bài', t, 'Ngày đăng', '3/2')).join('')))
    + khoi(nut('Trang chủ đề lớn', 'c21', 'Mở trang chủ đề', { c: 'ngang', h: anh('Ảnh', '1') + `<span><b>${W().chuDe}</b><small>Tổng hợp mọi thứ cần biết</small></span>` }), 'nen')],
  ['c13', 'Chi tiết bài tư vấn', 'Trả lời xong câu hỏi thì có ngay món phù hợp để xem.', [], () =>
    khoi(duongDan(['Tư vấn', 'c12'], 'Tên bài') + `<div class="hep"><p class="h1">${W().baiTuVan}</p>${lk('Mục lục', '#', 'Nhảy tới phần trong bài')}${doan('Trả lời ngắn ngay đầu bài', 3)}${anh('Ảnh minh họa', '16/9')}${vach(4)}<p class="nhan">Món phù hợp với bài này</p>${luoi(3, 2, sanPham(3))}${vach(4)}<div class="hang">${chinh('Hỏi cho nhà mình', 'p10', 'Mở form để lại số')}${phu('Xem cả nhóm hàng', 'c05', 'Mở danh sách loại hàng nhắc trong bài')}${phu('Chia sẻ', 'x', 'Mở Facebook, Zalo hoặc chép link')}</div></div>`)
    + khoi(tde('Đọc tiếp') + luoi(3, 1, ['Đo phòng trước khi đặt', 'Phân biệt các loại gỗ', 'Chọn màu theo ánh sáng'].map(t => the('Thẻ bài tư vấn', 'c13', 'Mở bài tư vấn', 'Ảnh bài', t, '', '3/2')).join('')), 'nen')],
  ['c14', 'Giỏ báo giá', 'Xem lại, sửa, rồi gửi. Không có bước thanh toán.', [['co', 'Có hàng'], ['trong', 'Giỏ trống']], () =>
    khoi(duongDan('Giỏ báo giá') + `<p class="h1">Giỏ báo giá</p>` + (R.tt === 'trong' || !gio[R.w].length ? gioTrong() : luoi(2, 1, `<div>${hangGio()}${oDai('Ghi chú chung', 'gcg')}</div><div class="tom"><b>Tóm tắt</b><p class="doan">${gio[R.w].length} món. Giá trên web là giá tham khảo, báo giá chính xác theo màu và kích thước.</p>${chinh('Gửi yêu cầu báo giá', 'c15', 'Mở form gửi, giữ nguyên giỏ')}${phu('Xem tiếp sản phẩm', 'c03', 'Quay lại danh sách, giỏ vẫn giữ')}${phu('Gửi giỏ qua Zalo', 'x', 'Mở Zalo, chép sẵn danh sách món')}</div>`, 'cot-rong')) + `<p class="ghi">Giỏ này chỉ của ${W().ten}. Mỗi web con một giỏ riêng, sang web khác giỏ ở đây vẫn còn.</p>`)
    + khoi(tde('Thường mua kèm') + luoi(4, 2, sanPham(4, 3)), 'nen')],
  ['c15', 'Gửi yêu cầu báo giá', 'Chỉ bắt buộc số điện thoại, còn lại để khách tự chọn điền.', [['thuong', 'Bình thường'], ['loi', 'Nhập sai'], ['gui', 'Đang gửi'], ['mang', 'Mất mạng']], () =>
    khoi(duongDan(['Giỏ báo giá', 'c14'], 'Gửi yêu cầu') + luoi(2, 1, `<div><p class="h1">Gửi yêu cầu báo giá</p>${mangLoi()}${o('Họ tên', 'ten', 'Khách xem thử')}${o('Số điện thoại', 'sdt', '0900 000 000', 1)}${o('Tỉnh, thành phố', 'tinh')}<p class="nhan">Muốn được liên hệ qua</p><div class="hang">${['Gọi điện', 'Zalo'].map((t, i) => nut('Chọn cách liên hệ', '#', 'Nhân viên dùng đúng cách khách chọn', { c: 'chip' + (i ? '' : ' bat'), h: t })).join('')}</div>${oDai('Ghi chú', 'gc')}<div class="hang">${phu('Gửi kèm ảnh phòng', '#', 'Chọn ảnh từ máy, tối đa 5 ảnh')}</div>${dongY('c18')}${guiNut('Gửi yêu cầu', 'c16', 'Kiểm số điện thoại, khóa nút, gửi một lần duy nhất')}</div><div class="tom"><b>Món trong giỏ</b>${gio[R.w].map(m => `<p class="doan">${m[2]} × ${m[0]}<br><small>${m[1]}</small></p>`).join('') || '<p class="doan">Chưa có món nào</p>'}${lk('Sửa giỏ', 'c14', 'Quay lại giỏ, form vẫn giữ')}</div>`, 'cot-rong'))],
  ['c16', 'Gửi thành công', 'Khách yên tâm đã gửi, biết khi nào có người gọi.', [], () =>
    khoi(`<div class="hep giua"><p class="h1">Đã nhận yêu cầu</p>${doan(`Mã yêu cầu ${R.w.toUpperCase()}-0001. Nhân viên gọi lại trong … giờ làm việc.`)}<div class="bao">Nhân viên nhìn thấy: web nguồn ${W().ten}, đường khách đã đi, các món kèm màu và kích thước.</div><div class="hang giua">${chinh('Nhắn Zalo kèm mã', 'x', 'Mở Zalo, điền sẵn mã yêu cầu')}${phu('Xem tiếp sản phẩm', 'c03', 'Quay lại danh sách')}${phu('Xem web tổng ↗', 't01', 'Sang trang chủ web tổng, cùng tab')}</div></div>`)
    + khoi(tde('Trong lúc chờ') + luoi(3, 1, congTrinh(3, 'c11')), 'nen')],
  ['c17', 'Liên hệ, showroom', 'Cho khách tới tận nơi hoặc để lại số.', [['thuong', 'Bình thường'], ['loi', 'Nhập sai']], () =>
    khoi(duongDan('Liên hệ') + luoi(2, 1, `<div><p class="h1">Đến xem tận tay</p>${nut('Bản đồ', 'x', 'Mở ứng dụng bản đồ để chỉ đường', { c: 'the', h: anh('Bản đồ showroom', '3/2') })}<p class="doan">Địa chỉ, giờ mở cửa, chỗ đậu xe</p><div class="hang">${phu('Gọi hotline', 'x', 'Mở cuộc gọi')}${phu('Nhắn Zalo', 'x', 'Mở Zalo')}${phu('Chat', 'p11', 'Mở chat trên web')}</div></div><div class="tom"><b>Để lại số, chúng tôi gọi lại</b>${o('Họ tên', 'ten', 'Khách xem thử')}${o('Số điện thoại', 'sdt', '0900 000 000', 1)}${dongY('c18')}${guiNut('Gửi', 'c16', 'Kiểm số điện thoại rồi gửi')}</div>`))
    + khoi(tde('Đang trưng bày') + luoi(4, 2, sanPham(4)), 'nen')],
  ['c18', 'Chính sách, hướng dẫn mua', 'Trả lời trước những lo lắng khi đặt món lớn tiền.', [], () =>
    khoi(duongDan('Chính sách') + `<p class="h1">Mua hàng và bảo hành</p>` + luoi(2, 1, hoiDap(['Các bước mua hàng', 'Bảo hành', 'Vận chuyển, lắp đặt', 'Kiểm hàng khi nhận', 'Đặt cọc, thanh toán', 'Bảo mật thông tin']) + `<div>${doan('Nội dung mục đang chọn', 8)}${lk('Còn thắc mắc, hỏi ngay', 'c17', 'Mở trang liên hệ')}<br>${lk('Yêu cầu xem hoặc xóa thông tin của tôi', 'c17', 'Mở liên hệ, ghi sẵn nội dung yêu cầu')}</div>`, 'cot-hep'))],
  ['c19', 'Đánh giá của khách', 'Ảnh nhà thật, lời khách thật, đã được khách cho phép.', [], () =>
    khoi(duongDan('Đánh giá') + tde('Khách nói về ' + W().ten, chinh('Gửi đánh giá', 'p14', 'Mở form đánh giá')) + `<div class="hang">${['Tất cả', '5 sao', 'Có ảnh', W().dm[0][0]].map((t, i) => nut('Lọc đánh giá', '#', 'Lọc theo sao, có ảnh, loại hàng', { c: 'chip' + (i ? '' : ' bat'), h: t })).join('')}</div>` + luoi(4, 2, Array.from({ length: 4 }, () => nut('Ảnh nhà khách', 'p05', 'Mở xem ảnh phóng to', { c: 'the', h: anh('Ảnh khách gửi', '1') })).join(''))
      + luoi(2, 1, [0, 1, 2, 3].map(i => `<div class="moc"><b>★★★★★</b>${vach(3)}${nut('Món được đánh giá', 'c06', 'Mở trang món đó', { c: 'lk', h: 'Đã mua: ' + W().sp[i] })}</div>`).join('')))],
  ['c20', 'Dịch vụ của web con', 'Đặt riêng món lẻ ở đây; làm cả nhà thì về web tổng.', [], () =>
    khoi(duongDan('Dịch vụ') + `<p class="h1">Làm theo kích thước nhà bạn</p>` + luoi(4, 1, ['Gửi số đo, ảnh phòng', 'Chốt màu, chất liệu', 'Sản xuất tại xưởng', 'Giao và lắp đặt'].map((t, i) => `<div class="moc"><b>${i + 1}. ${t}</b>${vach(2)}</div>`).join('')) + chinh('Gửi yêu cầu đặt riêng', 'p08', 'Mở ô ghi số đo'))
    + khoi(luoi(2, 1, anh('Ảnh công trình trọn gói', '3/2') + `<div><p class="h2">Làm cả căn nhà?</p>${doan('Thiết kế và thi công trọn gói do web tổng phụ trách', 1)}${phu('Xem dịch vụ trọn gói ↗', 't05', 'Sang trang dịch vụ ở web tổng')}</div>`), 'nen')],
  ['c21', 'Trang chủ đề', 'Một trang gom mọi thứ về một từ khóa lớn, để Google đưa khách vào.', [], () =>
    khoi(duongDan(['Tư vấn', 'c12'], 'Chủ đề') + `<p class="h1">${W().chuDe}</p>${doan('Câu trả lời ngắn', 3)}` + luoi(3, 1, ['Phần 1', 'Phần 2', 'Phần 3'].map(t => `<div>${anh(t, '3/2')}${vach(3)}</div>`).join('')))
    + khoi(tde('Mẫu phù hợp', lk('Xem cả nhóm hàng', 'c05', 'Mở danh sách loại hàng')) + luoi(4, 2, sanPham(4)), 'nen')
    + khoi(tde('Hỏi đáp') + hoiDap(['Câu hỏi hay gặp 1', 'Câu hỏi hay gặp 2', 'Câu hỏi hay gặp 3']) + chinh('Hỏi cho nhà mình', 'p10', 'Mở form để lại số'))],
  ['c22', 'Không tìm thấy trang', 'Link cũ hoặc gõ sai vẫn dẫn tới món gần giống.', [], () =>
    khoi(`<div class="hep giua"><p class="h1">Không tìm thấy trang này</p>${doan('Món có thể đã đổi tên. Thử một trong các cách sau.')}<div class="hang giua">${chinh('Tìm sản phẩm', 'c09', 'Mở trang tìm kiếm')}${phu('Về trang chủ', 'c01', 'Về trang chủ web con')}</div></div>`)
    + khoi(tde('Tìm theo nhóm') + luoi(4, 2, W().dm.map(([t]) => the('Ô danh mục cấp 1', 'c04', 'Mở danh mục cấp 1', 'Ảnh nhóm', t, '', '1')).join('')) + tde('Có thể bạn đang tìm') + luoi(4, 2, sanPham(4)), 'nen')],
  ['c23', 'Báo giá và đơn của khách', 'Khách xem, đồng ý và theo dõi đơn từ một link riêng, không cần tài khoản.', [['cho', 'Chờ khách đồng ý'], ['doi', 'Bản sửa, đồng ý lại'], ['xong', 'Đã đồng ý, chờ cọc'], ['lam', 'Đang làm'], ['het', 'Hết hạn']], () => {
    const w = R.w.toUpperCase(), don = R.tt === 'xong' || R.tt === 'lam';
    const mon = W().sp.slice(0, 3).map((t, i) => `<div class="mon"><div class="ngang">${anh('Ảnh', '1')}<span><b>${t}</b><small>${R.tt === 'doi' && !i ? `<s>${W().mau4[1]}</s> → ${W().mau4[2] || W().mau4[0]}` : W().mau4[1]}, ${W().co[0]}. 1 món</small><small>00.000.000 đ</small></span></div></div>`).join('');
    return khoi(`<p class="h1">${don ? `Đơn DH-${w}-0012` : `Báo giá BG-${w}-0031`}</p><p class="doan">Gửi cho Khách 01. ${{ cho: 'Có hiệu lực tới 05/01.', doi: 'Bản 2, sửa theo yêu cầu của bạn.', xong: 'Bạn đã đồng ý lúc 14:20, 27/12.', lam: 'Đang làm tại xưởng, dự kiến giao 20/01.', het: '' }[R.tt]}</p>`
      + (R.tt === 'doi' ? '<div class="bao">Đổi 1 chỗ: màu của món đầu tiên. Giá thay đổi: + 0.000.000 đ</div>' : '') + (R.tt === 'het' ? '<div class="bao loi">Báo giá đã hết hạn. Giá có thể thay đổi, bấm để nhận bản mới.</div>' : '')
      + (don ? `<ol class="bdq">${['Đồng ý', 'Đặt cọc', 'Đang làm', 'Giao lắp'].map((t, i) => `<li class="${i < (R.tt === 'lam' ? 2 : 1) ? 'xong' : i === (R.tt === 'lam' ? 2 : 1) ? 'nay' : ''}">${t}</li>`).join('')}</ol>` : '')
      + luoi(2, 1, `<div>${mon}</div><div class="tom"><b>Tổng 00.000.000 đ</b><p class="doan">Đã gồm giao, lắp đặt. Đặt cọc 30%, phần còn lại khi giao.</p><div class="hang">${R.tt === 'het' ? chinh('Xin báo giá mới', '=cho', 'Nhân viên được báo, gửi bản mới') : don ? (R.tt === 'xong' ? '<p class="doan">Chuyển khoản cọc theo thông tin nhân viên gửi, ghi mã đơn.</p>' : '') : chinh(R.tt === 'doi' ? 'Đồng ý bản này' : 'Đồng ý báo giá', '=xong', 'Ghi lại đúng bản đã đồng ý, kèm ngày giờ')}${phu('Cần sửa, hỏi thêm', 'p11', 'Mở chat, nhân viên biết ngay là báo giá nào')}</div>${lk('Tải PDF', '#', 'Tải bản in có logo')}<p class="ghi">${lk('Điều khoản, bảo hành', 'c18', 'Mở chính sách mua hàng')}</p></div>`, 'cot-rong'));
  }]
];

// ---------- LỚP NỔI WEB CON ----------
const P = [
  ['p01', 'Menu sản phẩm sổ xuống', 'Thấy hết hai cấp danh mục trong một lần mở.', [], 'c01', 'tren', () =>
    luoi(4, 1, W().dm.map(([t, ds]) => `<div>${nut('Danh mục cấp 1', 'c04', 'Mở danh mục cấp 1', { c: 'lk dam', h: t })}<div class="hoi">${ds.map(d => nut('Danh mục cấp 2', 'c05', 'Mở danh sách loại hàng đó', { c: 'dong', h: d })).join('')}</div></div>`).join('')) + `<div class="hang">${chinh('Tất cả sản phẩm', 'c03', 'Mở danh sách đầy đủ')}${phu('Theo bộ sưu tập', 'c07', 'Mở danh sách bộ sưu tập')}${phu(W().chuDe, 'c21', 'Mở trang chủ đề')}</div>`],
  ['p02', 'Menu điện thoại', 'Danh mục mở từng tầng, có sẵn đường về web tổng.', [], 'c01', 'phai', () =>
    `<p class="nhan">Sản phẩm</p><div class="hoi">${W().dm.map(([t]) => nut('Nhóm hàng', 'c04', 'Mở danh mục cấp 1; bấm + để sổ cấp 2', { c: 'dong', h: `<span>${t}</span><span>+</span>` })).join('')}${nut('Tất cả sản phẩm', 'c03', 'Mở danh sách đầy đủ', { c: 'dong' })}</div><p class="nhan">Khám phá</p><div class="hoi">${[['Bộ sưu tập', 'c07'], ['Công trình', 'c10'], ['Dịch vụ', 'c20'], ['Tư vấn', 'c12'], ['Đánh giá', 'c19'], ['Giới thiệu', 'c02'], ['Liên hệ', 'c17']].map(([t, d]) => nut(t, d, 'Mở trang ' + t, { c: 'dong' })).join('')}</div><div class="hang">${phu('Về web tổng ↗', 't01', 'Sang trang chủ web tổng, cùng tab')}${phu('Gọi', 'x', 'Mở cuộc gọi')}</div>`],
  ['p03', 'Dải chuyển web', 'Đường về web tổng và sang web con khác, có ở mọi trang.', [], 'c01', 'tren', () =>
    `<p class="doan">Bạn đang ở <b>${W().ten}</b>. Giỏ ở đây (${gio[R.w].length} món) vẫn được giữ khi bạn sang web khác.</p>` + luoi(3, 1, `<div class="ba" style="--w:${WEB.t.mau}">${the('Web tổng', 't01', 'Về trang chủ web tổng, cùng tab', 'Ảnh', 'Web tổng ↗', 'Dịch vụ, công trình', '16/9')}</div>` + CON.filter(x => x !== R.w).map(x => `<div class="ba" style="--w:${WEB[x].mau}">${the(WEB[x].ten, x + '-c01', `Sang trang chủ ${WEB[x].ten}, cùng tab`, 'Ảnh', WEB[x].ten + ' ↗', WEB[x].loai, '16/9')}</div>`).join(''))],
  ['p04', 'Bộ lọc trên điện thoại', 'Chọn nhiều điều kiện rồi mới xem, biết trước còn bao nhiêu món.', [], 'c05', 'duoi', () =>
    `<p class="h2">Bộ lọc</p>${boLoc()}<div class="hang">${chinh('Xem 12 món', 'c05', 'Đóng bảng lọc, hiện kết quả')}${phu('Xóa hết', '#', 'Bỏ mọi điều kiện')}</div>`],
  ['p05', 'Xem ảnh phóng to', 'Soi được vân gỗ, mối ghép, đường may.', [], 'c06', 'giua-m', () =>
    `${anh('Ảnh lớn, chụm hai ngón để phóng', '4/3')}<div class="hang giua">${phu('Ảnh trước', '#', 'Lùi một ảnh, vuốt cũng được')}<span>2 / 8</span>${phu('Ảnh sau', '#', 'Tới ảnh tiếp theo')}</div><div class="hang giua">${chip('Ảnh sản phẩm', '#', 'Chỉ xem ảnh chụp mẫu', 1)}${chip('Ảnh nhà khách', '#', 'Chỉ xem ảnh khách gửi')}</div>`],
  ['p06', 'Bảng màu và chất liệu', 'Xem đủ màu trên mẫu thật, không chỉ ô vuông nhỏ.', [], 'c06', 'giua-m', () =>
    `<p class="h2">Màu và chất liệu</p><p class="nhan">Màu sơn</p>${luoi(4, 2, W().mau4.map(m => nut('Ô mẫu màu', 'c06', 'Chọn màu này rồi quay lại món', { c: 'the', h: anh('Mẫu', '16/9') + `<b>${m}</b>` })).join(''))}${W().boc ? `<p class="nhan">Chất liệu bọc</p>${luoi(4, 2, W().boc.map(m => nut('Ô mẫu vải, da', 'c06', 'Chọn chất liệu này rồi quay lại món', { c: 'the', h: anh('Mẫu', '16/9') + `<b>${m}</b>` })).join(''))}` : ''}<p class="ghi">Màu trên màn hình có thể lệch nhẹ so với thật.</p>${phu('Xin xem mẫu thật', 'p10', 'Mở form, ghi sẵn “xin mẫu”')}`],
  ['p07', 'Bảng kích thước', 'Chọn cỡ theo phòng, không phải đoán.', [], 'c06', 'giua-m', () =>
    `<p class="h2">Bảng kích thước</p><div class="bang"><div><b>Cỡ</b><b>Ngang × sâu × cao</b><b>Hợp với</b>${R.w === 'b' ? '<b>Lỗ Ban</b>' : ''}</div>${W().bang.map(r => `<div>${r.map(x => `<span>${x}</span>`).join('')}${R.w === 'b' ? '<span>Cung …</span>' : ''}</div>`).join('')}</div>${R.w === 'b' ? doan('Lỗ Ban do bên A xác nhận cho từng cỡ') : ''}<div class="hang">${chinh('Chọn cỡ này', 'c06', 'Chọn cỡ rồi quay lại món')}${phu('Cần kích thước riêng', 'p08', 'Mở ô ghi số đo riêng')}</div>`],
  ['p08', 'Yêu cầu kích thước riêng', 'Ghi số đo một lần, đi kèm món tới tận tay nhân viên.', [], 'c06', 'giua-m', () =>
    `<p class="h2">Kích thước riêng</p>${luoi(3, 3, o('Ngang (mm)', 'n') + o('Sâu (mm)', 's') + o('Cao (mm)', 'c'))}${oDai('Ghi chú thêm', 'gcr')}<div class="hang">${phu('Gửi ảnh phòng', '#', 'Chọn ảnh từ máy')}</div>${chinh('Lưu vào giỏ', 'p09', 'Thêm món kèm số đo riêng vào giỏ')}<p class="ghi">Không biết đo? Để trống, nhân viên sẽ hỏi khi gọi lại.</p>`],
  ['p09', 'Đã thêm vào giỏ', 'Báo đã thêm mà không kéo khách ra khỏi trang đang xem.', [], 'c06', 'goc', () => {
    const m = gio[R.w][gio[R.w].length - 1] || [W().sp[0], 'Màu và cỡ đang chọn', 1];
    return `<p class="h2">Đã thêm vào giỏ</p><div class="ngang">${anh('Ảnh', '1')}<span><b>${m[0]}</b><small>${m[1]}</small></span></div><div class="hang">${chinh('Tới giỏ', 'c14', 'Mở giỏ báo giá')}${phu('Xem tiếp', 'dong', 'Đóng, ở lại trang đang xem')}</div><p class="nhan">Cùng bộ</p>${luoi(2, 2, sanPham(2, 1))}`
  }],
  ['p10', 'Nhận báo giá nhanh', 'Hai ô là gửi được, tự ghi món và web đang xem.', [['thuong', 'Bình thường'], ['loi', 'Nhập sai']], 'c06', 'giua-m', () =>
    `<p class="h2">Nhận báo giá</p><p class="doan">Đang hỏi: <b>${W().sp[0]}</b></p>${o('Họ tên', 'ten', 'Khách xem thử')}${o('Số điện thoại', 'sdt', '0900 000 000', 1)}${oDai('Muốn hỏi thêm gì?', 'gc')}<div class="hang">${phu('Gửi kèm ảnh phòng', '#', 'Chọn ảnh từ máy')}</div>${dongY('c18')}${guiNut('Gửi', 'c16', 'Kiểm số điện thoại rồi gửi, không qua giỏ')}`],
  ['p11', 'Khung chat', 'Biết khách đang xem món nào, giữ lịch sử, đồng ý đơn ngay trong chat.', [['trong', 'Trong giờ'], ['ngoai', 'Ngoài giờ'], ['cu', 'Có lịch sử cũ'], ['don', 'Nhận đơn để xác nhận'], ['xong', 'Đã xác nhận đơn']], 'c06', 'goc', () => {
    const the = `<div class="tin the-tin"><b>Đơn DH-${R.w.toUpperCase()}-0012</b>${W().sp[0]} và 1 món nữa<br>Tổng 00.000.000 đ, cọc 30%</div>`;
    const than = {
      ngoai: () => `<div class="tin">Chúng tôi trả lời từ … giờ sáng. Để lại số, nhân viên sẽ gọi bạn trước.</div>${chinh('Để lại số điện thoại', 'p10', 'Mở form nhanh, sáng mai có trong danh sách yêu cầu')}`,
      cu: () => `<p class="ghi giua">20/12</p><div class="tin toi-n">Cho tôi giá mẫu nâu trầm</div><div class="tin the-tin"><small>Nhân viên 1, 15:42</small>${W().sp[0]} nâu trầm, đã gồm giao lắp: 00.000.000 đ</div><p class="ghi giua">Hôm nay</p><div class="tin toi-n">Hôm trước bên mình báo tôi bao nhiêu nhỉ?</div><div class="tin the-tin"><small>Trích tin ngày 20/12, 15:42</small>Đã gồm giao lắp: 00.000.000 đ</div>`,
      don: () => `<div class="tin toi-n">Tôi lấy mẫu này</div>${the}<div class="hang">${chinh('Xác nhận đơn', '=xong', 'Đồng ý đúng bản này, ghi lại ngày giờ')}${phu('Xem chi tiết', 'c23', 'Mở trang báo giá riêng')}${phu('Cần sửa', '#', 'Nhắn chỗ cần sửa, nhân viên gửi bản mới')}</div>`,
      xong: () => `${the}<div class="tin toi-n">Đã xác nhận đơn, 14:20</div><div class="tin">Cảm ơn bạn. Thông tin đặt cọc ở trang đơn ạ.</div>${phu('Xem đơn của tôi', 'c23@xong', 'Mở trang theo dõi đơn')}`
    }[R.tt] || (() => `<div class="tin">Chào bạn, bạn cần tư vấn màu hay kích thước?</div><div class="tin toi-n">Phòng 18 m² thì chọn cỡ nào?</div>`);
    return `<p class="h2">Chat với ${W().ten}</p><p class="ghi">${R.tt === 'ngoai' ? 'Ngoài giờ làm việc' : 'Đang có người trực'}</p><div class="tin">Đang xem: ${W().sp[0]}</div>${than()}<div class="tim">${o('Tin nhắn', 'tn')}${phu('Gửi tin', '#', 'Gửi tin, giữ cuộc chat khi đổi trang')}</div>${lk('Chuyển sang Zalo', 'x', 'Mở Zalo để nói tiếp')}${R.tt === 'cu' ? '<p class="ghi">Đổi máy khác: mở lại từ link trong tin nhắn của bạn. Chỉ gõ số điện thoại thì không xem được chat cũ.</p>' : ''}`;
  }],
  ['p12', 'Cụm nút liên hệ', 'Một nút nổi ở mọi trang, mở ra đủ cách liên hệ.', [], 'c06', 'goc', () =>
    `<div class="hoi">${nut('Gọi hotline', 'x', 'Mở cuộc gọi', { c: 'dong' })}${nut('Zalo', 'x', 'Mở Zalo, điền sẵn tên món và tên web', { c: 'dong' })}${nut('Messenger', 'x', 'Mở Messenger kèm mã món', { c: 'dong' })}${nut('Chat trên web', 'p11', 'Mở khung chat', { c: 'dong' })}${nut('Để lại số', 'p10', 'Mở form báo giá nhanh', { c: 'dong' })}</div>`],
  ['p13', 'Giỏ mở nhanh', 'Ngó giỏ mà không rời trang đang xem.', [], 'c01', 'phai', () =>
    `<p class="h2">Giỏ báo giá (${gio[R.w].length})</p>` + (gio[R.w].length ? hangGio() + `<div class="hang">${chinh('Gửi yêu cầu báo giá', 'c15', 'Mở form gửi luôn')}${phu('Xem giỏ', 'c14', 'Mở trang giỏ đầy đủ')}</div>` : gioTrong())],
  ['p14', 'Gửi đánh giá', 'Khách đã mua gửi sao, lời và ảnh; nhân viên duyệt rồi mới hiện.', [], 'c19', 'giua-m', () =>
    `<p class="h2">Đánh giá của bạn</p><div class="hang">${[1, 2, 3, 4, 5].map(i => nut('Chọn số sao', '#', 'Chấm từ 1 tới 5 sao', { c: 'chip bat', h: '★' })).join('')}</div>${o('Họ tên', 'ten', 'Khách xem thử')}${o('Số điện thoại khi mua', 'sdt', '0900 000 000')}${oDai('Cảm nhận', 'cn')}<div class="hang">${phu('Thêm ảnh', '#', 'Chọn ảnh từ máy')}</div>${chinh('Gửi đánh giá', 'dong', 'Đóng form, báo “chờ duyệt”')}`]
];

// ---------- DANH MỤC MÀN HÌNH ----------
const MH = {}, THU_TU = [];
const them = m => { MH[m.id] = m; THU_TU.push(m.id); };
const NGOAI = { t01: 'Google, mạng xã hội, gõ địa chỉ', t15: 'Link cũ, gõ sai địa chỉ', c22: 'Link cũ, gõ sai địa chỉ', c06: 'Google, TikTok, link chia sẻ', c01: 'Google, gõ địa chỉ', c13: 'Google', c21: 'Google', c23: 'Link riêng gửi qua Zalo, email', t07: 'Google' };
const GOI_K = { c23: 'don', tp6: 'chat', t13: 'tim', c12: 'bai', c13: 'bai', c19: 'dg', p14: 'dg', c20: 'cd', c21: 'cd' }; // màn hình phía khách nằm trong phần chọn thêm
T.forEach(([id, ten, muc, tt, ve]) => them({ id, w: 't', goi: GOI_K[id], ma: id.toUpperCase(), ten, muc, tt, ve, ngoai: NGOAI[id] }));
TP.forEach(([id, ten, muc, tt, nen, kieu, ve]) => them({ id, w: 't', goi: GOI_K[id], ma: id.toUpperCase(), ten, muc, tt, nen, kieu, ve, lop: true }));
CON.forEach(w => {
  C.forEach(([id, ten, muc, tt, ve]) => them({ id: w + '-' + id, w, goi: GOI_K[id], ma: w.toUpperCase() + '·' + id.toUpperCase(), ten, muc, tt, ve, ngoai: NGOAI[id] }));
  P.forEach(([id, ten, muc, tt, nen, kieu, ve]) => them({ id: w + '-' + id, w, goi: GOI_K[id], ma: w.toUpperCase() + '·' + id.toUpperCase(), ten, muc, tt, nen: w + '-' + nen, kieu, ve, lop: true }));
});
// Đánh số theo thứ tự nhìn thấy; nút tính ra mà không vẽ (của trạng thái khác) thì đánh dấu an
function danhSo(html, noi = '') {
  let k = 0; const thay = new Set();
  html = html.replace(/(<button[^>]*data-i="(\d+)"[^>]*>)(<i class="so"><\/i>)?/g, (m, b, i, so) => {
    const moi = !thay.has(i); thay.add(i);
    return so && moi ? `${b}<i class="so">${R.nuts[i].so = ++k}</i>` : b;
  });
  for (const [, i] of noi.matchAll(/data-i="(\d+)"/g)) thay.add(i);
  R.nuts.forEach((n, i) => n.an = !thay.has(String(i)));
  return { html, noi, nuts: R.nuts };
}
// Vẽ một màn hình: trả về {html, noi, nuts}
function veMan(id, tt, dt, nen) { // nen: màn đang nằm dưới lớp nổi, {id, tt}
  const m = MH[id];
  R = { id, nen, w: m.w, tt: tt || (m.tt[0] || [''])[0], dt, nuts: [], chung: false };
  if (m.lop) {
    const h = m.ve();
    const dong = chung(() => nut('Đóng ×', 'dong', 'Đóng lại, về đúng chỗ đang xem', { c: 'dong-x' }));
    return danhSo(dong + h);
  }
  if (m.w === 'q') return danhSo(khungQT(m));
  const than = m.ve(), d = dau(), c = chan(), n = noi();
  return danhSo(d + than + c, n);
}

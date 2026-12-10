/* Kantin Sudut Rasa POLK SRI - demo. Data di LocalStorage. */
const $ = s => document.querySelector(s),
    rp = n => 'Rp' + Number(n).toLocaleString('id-ID');
const L = (k, d) => JSON.parse(localStorage.getItem(k) || 'null') ?? d,
    S = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const ST = ['Menunggu pembayaran', 'Pembayaran berhasil', 'Pesanan diterima', 'Sedang diproses tenant', 'Siap diambil', 'Selesai'];
const FEE = 2000,
    METODE = ['QRIS', 'DANA', 'GoPay', 'OVO', 'Transfer Bank'];
const NASI = ['Nasi|4000'],
    SAMBAL = ['Sambal|2000'];

function mk(id, name, emoji, items, add) {
    return {
        id,
        name,
        emoji,
        menu: items.split(';').map((s, i) => {
            const [n, p, d, sp] = s.split('|');
            return {
                id: id + 'm' + i,
                name: n,
                price: +p,
                stock: 50,
                desc: d,
                spicy: !!sp
            }
        }),
        addons: add.split(',').map(a => a.split(':')).map(a => [a[0], +a[1]])
    }
}

function seed() {
    if (L('tn')) return;
    S('tn', [
        mk('t1', 'Ayam Geprek Bu Ala', '🍗', 'Nasi + Ayam Geprek|18000|Ayam crispy diulek dengan sambal|1;Ayam Geprek Tanpa Nasi|15000|Ayam geprek saja|1;Nasi + Ayam Geprek Keju|22000|Geprek dengan lelehan keju|1;Nasi + Ayam Geprek Sambal Matah|20000|Sambal matah segar|1;Tambahan Nasi|4000|Satu porsi nasi putih;Tambahan Sambal|2000|Sambal ekstra|1', 'Nasi:4000,Sambal:2000,Keju:4000'),
        mk('t2', 'Dimsum Naeawi', '🥟', 'Dimsum Ayam|15000|Isi 4 pcs, kukus;Dimsum Udang|18000|Isi 4 pcs, udang segar;Dimsum Mentai|20000|Disiram saus mentai;Dimsum Goreng|16000|Isi 4 pcs, renyah', 'Saus Mentai:3000,Chili Oil:2000'),
        mk('t3', 'Minuman Segar', '🧋', 'Es Teh|5000|Teh manis dingin;Es Jeruk|7000|Jeruk peras segar;Lemon Tea|8000|Teh lemon dingin;Cappuccino|12000|Kopi susu berbusa;Es Kopi Susu|13000|Kopi susu gula aren;Jus Alpukat|14000|Alpukat kental', 'Boba:3000,Extra Es:0,Less Sugar:0'),
        mk('t4', 'Ricebowl Dina', '🍚', 'Ricebowl Ayam Teriyaki|20000|Ayam saus teriyaki;Ricebowl Ayam Sambal Matah|21000|Pedas segar|1;Ricebowl Ayam Lada Hitam|21000|Saus lada hitam;Ricebowl Ayam Saus Mentai|23000|Mentai gurih', 'Telur:3000,Extra Ayam:8000'),
        mk('t5', 'Soto Tangkar', '🍲', 'Soto Tangkar|20000|Kuah santan iga sapi;Soto Tangkar Nasi|24000|Dengan nasi putih;Soto Tangkar Tanpa Nasi|20000|Kuah dan daging saja', 'Nasi:4000,Emping:3000,Sambal:2000'),
        mk('t6', 'Cilok Ayu', '🍡', 'Cilok Kuah|10000|Kuah kaldu gurih;Cilok Bumbu Kacang|10000|Saus kacang;Cilok Pedas|11000|Bumbu pedas|1;Cilok Goreng|10000|Cilok goreng garing', 'Pangsit:2000,Sambal:1000'),
        mk('t7', 'Pecel Lele Dina', '🐟', 'Nasi + Pecel Lele|20000|Lele goreng, lalap, sambal|1;Pecel Lele Tanpa Nasi|16000|Lele goreng saja|1;Nasi + Ayam Goreng|19000|Ayam goreng kremes;Tambahan Lalapan & Sambal|3000|Lalapan segar|1', 'Nasi:4000,Tempe:2000,Sambal:2000'),
        mk('t8', 'Takoyaki', '🐙', 'Takoyaki Gurita|18000|Isi 6 pcs;Takoyaki Sosis|15000|Isi 6 pcs;Takoyaki Keju|16000|Isi 6 pcs;Takoyaki Campur|20000|Gurita, sosis, keju', 'Mayo:1000,Katsuobushi:2000'),
        mk('t9', 'Nasi Rames', '🍛', 'Nasi Rames Ayam|17000|Ayam, sayur, sambal|1;Nasi Rames Telur|14000|Telur balado;Nasi Rames Ikan|16000|Ikan goreng bumbu;Nasi Rames Komplit|22000|Ayam, telur, ikan, sayur|1', 'Kerupuk:1000,Tempe:2000'),
        mk('t10', 'Kwetiau', '🍜', 'Kwetiau Goreng|16000|Wok harum, sayur|1;Kwetiau Kuah|16000|Kuah kaldu hangat;Kwetiau Ayam|18000|Dengan potongan ayam|1;Kwetiau Seafood|22000|Udang dan cumi|1', 'Telur:3000,Pangsit:2000')
    ]);
    S('orders', []);
    S('q', 0)
}
seed();
const TN = () => L('tn', []),
    OR = () => L('orders', []),
    CT = () => L('cart', []),
    tn = id => TN().find(t => t.id == id);
const role = () => L('role', null);
const ov = o => o.paid ? Math.min(...Object.values(o.ts)) : 0;
const tot = o => o.items.reduce((a, i) => a + i.price * i.qty, 0) + o.fee;

function go(h) {
    location.hash = h
}

function badge() {
    $('#cb').textContent = CT().reduce((a, i) => a + i.qty, 0);
    const r = role();
    $('#lg').textContent = r ? 'Keluar' : 'Login';
    $('#lg').href = r ? '#/logout' : '#/login'
}

function tl(s) {
    return '<div class="tl">' + ST.map((x, i) => `<div class="${i<=s?'on':''}"><i></i>${x}</div>`).join('') + '</div>'
}

function cards() {
    return '<div class="row g-3">' + TN().map(t => `<div class="col-6 col-md-4 col-lg-3"><a class="tcard" href="#/tenant/${t.id}"><div class="ph">${t.emoji}</div><div class="p-3 fw-bold">${t.name}<div class="small text-muted fw-normal">${t.menu.length} menu</div></div></a></div>`).join('') + '</div>'
}

function home() {
    return `<div class="hero mb-5"><h1>Nikmati Beragam Rasa dalam Satu Tempat</h1><p class="lead my-3">10 tenant, satu keranjang, satu nomor antrean.</p><a href="#/tenants" class="btn btn-pink btn-lg">Mulai Pesan</a><div class="big">🍜</div></div><h3 class="mb-3">10 Tenant Kami</h3>${cards()}`
}

function tenants() {
    return `<h2 class="mb-3">Daftar Tenant</h2>${cards()}`
}

function info(k) {
    const d = {
        how: ['Cara Pemesanan', ['Pilih tenant dan menu favoritmu.', 'Pilih variasi, tambahan, jumlah, lalu masukkan ke keranjang.', 'Boleh pesan dari beberapa tenant sekaligus.', 'Checkout: pilih Dine In (nomor meja) atau Take Away (nama & telepon).', 'Bayar (simulasi), dapatkan nomor pesanan & antrean.', 'Pantau status di halaman Status Pesanan.']],
        about: ['Tentang Kami', ['Kantin Sudut Rasa POLK SRI adalah kantin dengan 10 tenant pilihan untuk mahasiswa dan pengunjung. Pesan tanpa antre, ambil saat siap.']],
        contact: ['Kontak', ['Lokasi: Kantin Sudut Rasa, Kampus POLK SRI', 'WhatsApp: 0812-0000-0000 (demo)', 'Jam buka: 07.00 - 17.00']]
    } [k];
    return `<div class="box"><h2>${d[0]}</h2>${d[1].map(x=>`<div class="stp">${x}</div>`).join('')}</div>`
}
/* MENU & PRODUK */
function menuPg(id) {
    const t = tn(id);
    if (!t) return '<p>Tenant tidak ditemukan.</p>';
    return `<a href="#/tenants">← Semua tenant</a><h2 class="my-2">${t.emoji} ${t.name}</h2><div class="row g-3">${t.menu.map(m=>`<div class="col-md-6 col-lg-4"><div class="tcard"><div class="ph" style="height:90px">${t.emoji}</div><div class="p-3"><div class="fw-bold">${m.name}</div><div class="small text-muted">${m.desc}</div><div class="d-flex justify-content-between align-items-center mt-2"><b class="text-danger">${rp(m.price)}</b>${m.stock>0?`<button class="btn btn-maroon btn-sm" onclick="openItem('${t.id}','${m.id}')">Pilih</button>`:'<span class="badge bg-secondary">Habis</span>'}</div></div></div></div>`).join('')}</div>`
}

function openItem(tid, mid) {
    const t = tn(tid),
        m = t.menu.find(x => x.id == mid);
    $('#mbody').innerHTML = `<div class="ph text-center" style="font-size:4rem;padding:1rem">${t.emoji}</div><div class="p-3"><h4>${m.name}</h4><p class="small">${m.desc}</p><b>${rp(m.price)}</b> <span class="small text-muted">Stok ${m.stock}</span>
${m.spicy?`<label class="form-label mt-3">Level pedas</label><select id="lv" class="form-select">${['Tidak pedas','Level 1','Level 2','Level 3','Level 4','Level 5'].map(x=>`<option>${x}</option>`).join('')}</select>`:''}
${t.addons.length?'<label class="form-label mt-3">Tambahan</label>'+t.addons.map((a,i)=>`<div class="form-check"><input class="form-check-input ad" type="checkbox" value="${i}" id="a${i}"><label class="form-check-label" for="a${i}">${a[0]} (+${rp(a[1])})</label></div>`).join(''):''}
<label class="form-label mt-3">Jumlah</label><input id="qt" type="number" min="1" max="${m.stock}" value="1" class="form-control w-25"><label class="form-label mt-3">Catatan untuk penjual</label><input id="nt" class="form-control" placeholder="mis. tanpa bawang">
<button class="btn btn-maroon w-100 mt-3" onclick="addCart('${tid}','${mid}')">Tambah ke Keranjang</button></div>`;
    bootstrap.Modal.getOrCreateInstance($('#modal')).show()
}

function addCart(tid, mid) {
    const t = tn(tid),
        m = t.menu.find(x => x.id == mid),
        q = Math.max(1, +$('#qt').value || 1),
        ad = [...document.querySelectorAll('.ad:checked')].map(c => t.addons[c.value]),
        o = [];
    if ($('#lv')) o.push($('#lv').value);
    ad.forEach(a => o.push(a[0]));
    const c = CT();
    c.push({
        tid,
        mid,
        name: m.name,
        tname: t.name,
        emoji: t.emoji,
        price: m.price + ad.reduce((a, b) => a + b[1], 0),
        qty: q,
        opts: o.join(', '),
        note: $('#nt').value
    });
    S('cart', c);
    bootstrap.Modal.getInstance($('#modal')).hide();
    badge()
}
/* KERANJANG */
function cart() {
    const c = CT();
    if (!c.length) return `<div class="box text-center"><h3>Keranjang kosong</h3><a href="#/tenants" class="btn btn-maroon">Pilih tenant</a></div>`;
    const g = {};
    c.forEach((i, x) => (g[i.tname] ??= []).push([i, x]));
    return `<h2 class="mb-3">Keranjang</h2>` + Object.entries(g).map(([n, a]) => `<div class="box mb-3"><h5>${n}</h5>${a.map(([i,x])=>`<div class="d-flex align-items-center gap-3 border-top py-2"><div class="ph rounded p-2 fs-3">${i.emoji}</div><div class="flex-grow-1"><b>${i.name}</b><div class="small text-muted">${i.opts||''} ${i.note?'• '+i.note:''}</div>${rp(i.price)}</div><div class="btn-group btn-group-sm"><button class="btn btn-outline-secondary" onclick="qty(${x},-1)">−</button><span class="btn disabled">${i.qty}</span><button class="btn btn-outline-secondary" onclick="qty(${x},1)">+</button></div><b>${rp(i.price*i.qty)}</b><button class="btn btn-sm btn-outline-danger" onclick="del(${x})">Hapus</button></div>`).join('')}<div class="text-end small">Subtotal ${rp(a.reduce((s,[i])=>s+i.price*i.qty,0))}</div></div>`).join('') + `<div class="box d-flex justify-content-between align-items-center"><h4 class="m-0">Total ${rp(c.reduce((s,i)=>s+i.price*i.qty,0))}</h4><a href="#/checkout" class="btn btn-maroon">Lanjut Checkout</a></div>`
}

function qty(x, d) {
    const c = CT();
    c[x].qty += d;
    if (c[x].qty < 1) c.splice(x, 1);
    S('cart', c);
    render()
}

function del(x) {
    const c = CT();
    c.splice(x, 1);
    S('cart', c);
    render()
}
/* CHECKOUT & BAYAR */
function checkout() {
    const c = CT();
    if (!c.length) return cart();
    const sub = c.reduce((s, i) => s + i.price * i.qty, 0);
    return `<h2 class="mb-3">Checkout</h2><div class="row g-3"><div class="col-md-7"><div class="box"><div class="form-check form-check-inline"><input class="form-check-input" type="radio" name="ty" id="d" value="Dine In" checked onchange="ty()"><label for="d">Dine In</label></div><div class="form-check form-check-inline"><input class="form-check-input" type="radio" name="ty" id="w" value="Take Away" onchange="ty()"><label for="w">Take Away</label></div>
<div id="fd" class="mt-3"><label>Nama Pemesan</label><input id="mj" class="form-control"></div><div id="fw" class="mt-3 d-none"><label>Nama</label><input id="nm" class="form-control mb-2"><label>Nomor telepon</label><input id="tp" class="form-control"></div></div></div>
<div class="col-md-5"><div class="box"><h5>Ringkasan</h5>${c.map(i=>`<div class="d-flex justify-content-between small"><span>${i.qty}× ${i.name} <i>(${i.tname})</i></span><span>${rp(i.price*i.qty)}</span></div>`).join('')}<hr><div class="d-flex justify-content-between"><span>Subtotal</span>${rp(sub)}</div><div class="d-flex justify-content-between"><span>Biaya layanan</span>${rp(FEE)}</div><div class="d-flex justify-content-between fw-bold fs-5"><span>Total</span>${rp(sub+FEE)}</div><button class="btn btn-maroon w-100 mt-3" onclick="place()">Buat Pesanan & Bayar</button></div></div></div>`
}

function ty() {
    const d = document.querySelector('[name=ty]:checked').value == 'Dine In';
    $('#fd').classList.toggle('d-none', !d);
    $('#fw').classList.toggle('d-none', d)
}

function place() {
    const t = document.querySelector('[name=ty]:checked').value,
        o = {
            type: t
        };
    if (t == 'Dine In') {
        o.table = $('#mj').value.trim();
        if (!o.table) return alert('Isi nama .')
    } else {
        o.name = $('#nm').value.trim();
        o.phone = $('#tp').value.trim();
        if (!o.name || !o.phone) return alert('Isi nama dan nomor telepon.')
    }
    const tns = TN(),
        c = CT();
    for (const i of c) {
        const m = tns.find(x => x.id == i.tid)?.menu.find(x => x.id == i.mid);
        if (!m || m.stock < i.qty) return alert(i.name + ' stok tidak cukup.')
    }
    c.forEach(i => tns.find(x => x.id == i.tid).menu.find(x => x.id == i.mid).stock -= i.qty);
    S('tn', tns);
    o.id = 'KSR-' + Date.now().toString().slice(-7);
    o.date = new Date().toLocaleString('id-ID');
    o.items = c;
    o.fee = FEE;
    o.paid = false;
    o.method = null;
    o.queue = null;
    o.ts = {};
    c.forEach(i => o.ts[i.tid] = 0);
    const r = OR();
    r.unshift(o);
    S('orders', r);
    S('cart', []);
    go('/pay/' + o.id)
}

function payPg(id) {
    const o = OR().find(x => x.id == id);
    if (!o) return '<p>Pesanan tidak ada.</p>';
    if (o.paid) return `<script>go('/status/${id}')<\/script>`;
    return `<div class="box mx-auto" style="max-width:520px">
    <h3>Pembayaran</h3>
    <p>Pesanan <b>${o.id}</b> — Total <b>${rp(tot(o))}</b></p>
    ${METODE.map((m,i)=>`
        <div class="form-check">
            <input class="form-check-input" type="radio" name="pm" id="p${i}" value="${m}" ${i?'':'checked'}>
            <label class="form-check-label" for="p${i}">${m}</label>
        </div>
    `).join('')}
    <div class="text-center mt-3">
        <button class="btn btn-maroon" onclick="pay('${id}')">Bayar Sekarang</button>
    </div>
</div>`
}

function pay(id) {
    const r = OR(),
        o = r.find(x => x.id == id),
        q = L('q', 0) + 1;
    S('q', q);
    o.paid = true;
    o.method = document.querySelector('[name=pm]:checked').value;
    o.queue = 'A' + String(q).padStart(3, '0');
    Object.keys(o.ts).forEach(k => o.ts[k] = 1);
    S('orders', r);
    go('/status/' + id)
}
/* STATUS & RIWAYAT */
function ordDetail(o) {
    const g = {};
    o.items.forEach(i => (g[i.tid] ??= []).push(i));
    return Object.entries(g).map(([k, a]) => `<div class="mb-3"><b>${a[0].tname}</b> <span class="badge" style="background:var(--p);color:var(--m)">${ST[o.ts[k]]}</span>${tl(o.ts[k])}${a.map(i=>`<div class="small">${i.qty}× ${i.name} ${i.opts?'('+i.opts+')':''} ${i.note?'— '+i.note:''}</div>`).join('')}</div>`).join('')
}

function statusPg(id) {
    const o = OR().find(x => x.id == id);
    if (!o) return '<p>Pesanan tidak ditemukan. <a href="#/history">Lihat riwayat</a></p>';
    return `<div class="box mb-3"><div class="d-flex justify-content-between flex-wrap"><div><h3 class="m-0">Pesanan ${o.id}</h3><span class="text-muted small">${o.date} • ${o.type} ${o.table?'• Meja '+o.table:'• '+o.name}</span></div><div class="text-end">${o.queue?`<div class="small">Nomor antrean</div><div class="display-5 fw-bold text-danger">${o.queue}</div>`:`<a class="btn btn-maroon" href="#/pay/${o.id}">Bayar sekarang</a>`}</div></div>${tl(ov(o))}</div><div class="box"><h5>Rincian per tenant</h5>${ordDetail(o)}<div class="text-end fw-bold">Total ${rp(tot(o))} • ${o.method||'Belum dibayar'}</div></div>`
}

function history() {
    const r = OR();
    return `<h2 class="mb-3">Riwayat Pesanan</h2>` + (r.length ? r.map(o => `<details class="box mb-2"><summary><b>${o.id}</b> • ${o.date} • ${rp(tot(o))} • <span class="badge bg-danger">${ST[ov(o)]}</span></summary><div class="small my-2">Tenant: ${[...new Set(o.items.map(i=>i.tname))].join(', ')} • ${o.method||'Belum bayar'}</div><div class="small">${o.items.map(i=>`${i.qty}× ${i.name}`).join(', ')}</div><a href="#/status/${o.id}" class="btn btn-sm btn-maroon mt-2">Detail & status</a></details>`).join('') : '<div class="box">Belum ada pesanan.</div>')
}
/* LOGIN */
function login() {
    return `<div class="box mx-auto" style="max-width:420px"><h3>Login</h3><select id="lr" class="form-select mb-2" onchange="$('#lt').classList.toggle('d-none',this.value!='tenant')"><option value="admin">Admin pusat</option><option value="tenant">Tenant</option></select><select id="lt" class="form-select mb-2 d-none">${TN().map(t=>`<option value="${t.id}">${t.name}</option>`).join('')}</select><input id="pw" type="password" class="form-control mb-2" placeholder="Kata sandi"><button class="btn btn-maroon w-100" onclick="doLogin()">Masuk</button><div class="small text-muted mt-2">Demo: admin / admin123 • tenant / tenant123</div></div>`
}

function doLogin() {
    const r = $('#lr').value,
        p = $('#pw').value;
    if (r == 'admin' && p == 'kelompok2gacor') {
        S('role', {
            r
        });
        go('/admin')
    } else if (r == 'tenant' && p == 'sehatrasa') {
        S('role', {
            r,
            t: $('#lt').value
        });
        go('/tdash')
    } else alert('Kata sandi salah.')
}
/* ORDER AKSI */
function setS(oid, tid, s) {
    const r = OR(),
        o = r.find(x => x.id == oid);
    if (tid == '*') Object.keys(o.ts).forEach(k => o.ts[k] = s);
    else o.ts[tid] = s;
    S('orders', r);
    render()
}
const NX = {
    1: ['Terima pesanan', 2],
    2: ['Mulai dimasak', 3],
    3: ['Siap diambil', 4],
    4: ['Selesaikan', 5]
};
/* MENU MANAGER */
function mm(tid) {
    const t = tn(tid);
    return `<h5>Menu ${t.name}</h5><table class="table table-sm align-middle"><tr><th>Menu</th><th>Harga</th><th>Stok</th><th></th></tr>${t.menu.map(m=>`<tr><td>${m.name}</td><td><input type="number" class="form-control form-control-sm" style="width:100px" value="${m.price}" onchange="upM('${tid}','${m.id}','price',this.value)"></td><td><input type="number" class="form-control form-control-sm" style="width:80px" value="${m.stock}" onchange="upM('${tid}','${m.id}','stock',this.value)"></td><td><button class="btn btn-sm btn-outline-danger" onclick="delM('${tid}','${m.id}')">Hapus</button></td></tr>`).join('')}</table><button class="btn btn-sm btn-pink" onclick="addM('${tid}')">+ Tambah menu</button>`
}

function upM(t, m, f, v) {
    const a = TN(),
        x = a.find(i => i.id == t).menu.find(i => i.id == m);
    x[f] = +v;
    S('tn', a)
}

function delM(t, m) {
    const a = TN(),
        x = a.find(i => i.id == t);
    x.menu = x.menu.filter(i => i.id != m);
    S('tn', a);
    render()
}

function addM(t) {
    const n = prompt('Nama menu:');
    if (!n) return;
    const p = +prompt('Harga:', '10000');
    const a = TN();
    a.find(i => i.id == t).menu.push({
        id: t + 'm' + Date.now(),
        name: n,
        price: p,
        stock: 30,
        desc: 'Menu baru',
        spicy: false
    });
    S('tn', a);
    render()
}
/* ADMIN */
let tab = 'orders',
    mt = 't1';

function admin() {
    if (role()?.r != 'admin') return login();
    const r = OR(),
        tabs = {
            orders: 'Pesanan',
            tenants: 'Tenant',
            menu: 'Menu & Stok',
            pay: 'Pembayaran',
            queue: 'Antrean'
        };
    let b = '';
    if (tab == 'orders') b = r.length ? r.map(o => `<div class="box mb-2"><b>${o.id}</b> • ${o.date} • ${o.type} ${o.table?'Meja '+o.table:o.name+' ('+o.phone+')'} • ${rp(tot(o))} • ${o.queue||'belum bayar'}${o.paid?` <button class="btn btn-sm btn-outline-secondary float-end" onclick="setS('${o.id}','*',5)">Selesaikan semua</button>`:''}<hr>${Object.keys(o.ts).map(k=>`<div class="small mb-1"><b>${tn(k)?.name||k}</b>: ${o.items.filter(i=>i.tid==k).map(i=>i.qty+'× '+i.name).join(', ')} <select class="form-select form-select-sm d-inline w-auto" ${o.paid?'':'disabled'} onchange="setS('${o.id}','${k}',+this.value)">${ST.map((s,i)=>`<option value="${i}" ${o.ts[k]==i?'selected':''}>${s}</option>`).join('')}</select></div>`).join('')}</div>`).join('') : '<p>Belum ada pesanan.</p>';
    if (tab == 'tenants') b = `<table class="table bg-white">${TN().map(t=>`<tr><td>${t.emoji} ${t.name}</td><td>${t.menu.length} menu</td><td><button class="btn btn-sm btn-outline-secondary" onclick="edT('${t.id}')">Edit</button> <button class="btn btn-sm btn-outline-danger" onclick="delT('${t.id}')">Hapus</button></td></tr>`).join('')}</table><button class="btn btn-maroon" onclick="addT()">+ Tambah tenant</button>`;
    if (tab == 'menu') b = `<select class="form-select w-auto mb-3" onchange="mt=this.value;render()">${TN().map(t=>`<option value="${t.id}" ${t.id==mt?'selected':''}>${t.name}</option>`).join('')}</select>` + (tn(mt) ? mm(mt) : '');
    if (tab == 'pay') b = `<table class="table bg-white"><tr><th>Pesanan</th><th>Metode</th><th>Total</th><th>Status</th></tr>${r.map(o=>`<tr><td>${o.id}</td><td>${o.method||'-'}</td><td>${rp(tot(o))}</td><td>${o.paid?'Lunas':'Belum bayar'}</td></tr>`).join('')}</table>`;
    if (tab == 'queue') b = `<p>Antrean terakhir: <b>A${String(L('q',0)).padStart(3,'0')}</b></p><table class="table bg-white"><tr><th>Antrean</th><th>Pesanan</th><th>Status</th></tr>${r.filter(o=>o.paid).reverse().map(o=>`<tr><td>${o.queue}</td><td>${o.id}</td><td>${ST[ov(o)]}</td></tr>`).join('')}</table><button class="btn btn-sm btn-outline-danger" onclick="if(confirm('Reset antrean?')){S('q',0);render()}">Reset nomor antrean</button> <button class="btn btn-sm btn-outline-danger" onclick="if(confirm('Hapus semua pesanan?')){S('orders',[]);S('q',0);render()}">Hapus semua pesanan</button>`;
    return `<h2>Dashboard Admin</h2><ul class="nav nav-pills my-3">${Object.entries(tabs).map(([k,v])=>`<li class="nav-item"><a href="#" class="nav-link ${k==tab?'active':''}" onclick="tab='${k}';render();return false">${v}</a></li>`).join('')}</ul>${b}`
}

function addT() {
    const n = prompt('Nama tenant:');
    if (!n) return;
    const a = TN();
    a.push({
        id: 't' + Date.now(),
        name: n,
        emoji: prompt('Emoji:', '🍽️') || '🍽️',
        menu: [],
        addons: []
    });
    S('tn', a);
    render()
}

function edT(id) {
    const a = TN(),
        t = a.find(x => x.id == id),
        n = prompt('Nama tenant:', t.name);
    if (n) {
        t.name = n;
        t.emoji = prompt('Emoji:', t.emoji) || t.emoji;
        S('tn', a);
        render()
    }
}

function delT(id) {
    if (confirm('Hapus tenant ini?')) {
        S('tn', TN().filter(x => x.id != id));
        render()
    }
}
/* TENANT */
function tdash() {
    const r = role();
    if (r?.r != 'tenant') return login();
    const t = tn(r.t);
    if (!t) return '<p>Tenant tidak ada.</p>';
    const os = OR().filter(o => o.paid && o.ts[t.id] !== undefined);
    return `<h2>Dashboard ${t.emoji} ${t.name}</h2><h5 class="mt-3">Pesanan Masuk</h5>${os.length?os.map(o=>{const s=o.ts[t.id],n=NX[s];return`<div class="box mb-2"><b>${o.queue}</b> • ${o.id} • ${o.type} ${o.table?'Meja '+o.table:o.name} <span class="badge bg-danger">${ST[s]}</span><div class="small my-2">${o.items.filter(i=>i.tid==t.id).map(i=>`${i.qty}× ${i.name} ${i.opts?'('+i.opts+')':''} ${i.note?'— '+i.note:''}`).join('<br>')}</div>${n?`<button class="btn btn-maroon btn-sm" onclick="setS('${o.id}','${t.id}',${n[1]})">${n[0]}</button>`:''}</div>`}).join(''):'<div class="box">Belum ada pesanan.</div>'}<div class="box mt-3">${mm(t.id)}</div>`
}
/* ROUTER */
function render() {
    const [p, a] = (location.hash.slice(2) || '').split('/');
    if (p == 'logout') {
        localStorage.removeItem('role');
        return go('/')
    }
    const v = {
        '': home,
        tenants,
        tenant: () => menuPg(a),
        cart,
        checkout,
        pay: () => payPg(a),
        status: () => statusPg(a),
        history,
        how: () => info('how'),
        about: () => info('about'),
        contact: () => info('contact'),
        login,
        admin,
        tdash
    } [p] || home;
    $('#app').innerHTML = v();
    badge();
    if (p != 'tenant') scrollTo(0, 0)
}
addEventListener('hashchange', render);
addEventListener('storage', () => {
    if (!document.activeElement?.matches('input,select')) render()
});
setInterval(() => {
    if (location.hash.startsWith('#/status') && !document.activeElement?.matches('input,select')) render()
}, 3000);
render();
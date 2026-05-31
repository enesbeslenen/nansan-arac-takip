const ORNEK_FILO_SURUM = 2;

const ORNEK_FILO_VERISI = [
    {
        id: 1710000000001,
        kategori: 'Kamyonet',
        marka: 'Ford Transit Custom 2.0 TDCi',
        plaka: '06 NNS 452',
        sigorta: '2026-06-18',
        muayene: '2026-09-12',
        kasko: '2026-07-05'
    },
    {
        id: 1710000000002,
        kategori: 'Kamyonet',
        marka: 'Renault Master L2H2 2.3 dCi',
        plaka: '34 NNS 789',
        sigorta: '2026-10-03',
        muayene: '2026-06-08',
        kasko: '2026-04-22'
    },
    {
        id: 1710000000003,
        kategori: 'Kamyonet',
        marka: 'Isuzu D-Max 4x4 AT',
        plaka: '35 NNS 127',
        sigorta: '2026-11-28',
        muayene: '2026-05-12',
        kasko: '2026-12-15'
    },
    {
        id: 1710000000004,
        kategori: 'Kamyonet',
        marka: 'Mercedes Sprinter 316 CDI',
        plaka: '42 NNS 634',
        sigorta: '2026-07-24',
        muayene: '2026-08-01',
        kasko: '2026-06-14'
    },
    {
        id: 1710000000005,
        kategori: 'Kamyonet',
        marka: 'Ford Ranger Wildtrak 2.0',
        plaka: '01 NNS 908',
        sigorta: '2026-02-28',
        muayene: '2026-10-20',
        kasko: '2026-09-05'
    },
    {
        id: 1710000000006,
        kategori: 'Kamyonet',
        marka: 'Fiat Doblo Maxi 1.6 Multijet',
        plaka: '07 NNS 331',
        sigorta: '2026-06-25',
        muayene: '2026-07-18',
        kasko: '2026-06-02'
    },
    {
        id: 1710000000007,
        kategori: 'Kamyonet',
        marka: 'Toyota Hilux Invincible 2.8',
        plaka: '16 NNS 556',
        sigorta: '2027-01-10',
        muayene: '2026-06-30',
        kasko: '2027-02-14'
    },
    {
        id: 1710000000008,
        kategori: 'Otomobil',
        marka: 'Volkswagen Passat 1.6 TDI',
        plaka: '06 NNS 102',
        sigorta: '2026-08-14',
        muayene: '2026-11-06',
        kasko: '2026-08-14'
    },
    {
        id: 1710000000009,
        kategori: 'Otomobil',
        marka: 'Toyota Corolla 1.8 Hybrid',
        plaka: '34 NNS 445',
        sigorta: '2026-05-15',
        muayene: '2026-07-09',
        kasko: '2026-05-20'
    },
    {
        id: 1710000000010,
        kategori: 'Kamyon',
        marka: 'Iveco Eurocargo 120E22',
        plaka: '26 NNS 880',
        sigorta: '2026-09-22',
        muayene: '2026-03-18',
        kasko: '2026-09-22'
    },
    {
        id: 1710000000011,
        kategori: 'Kamyon',
        marka: 'Mercedes Actros 1841 LS',
        plaka: '38 NNS 712',
        sigorta: '2026-07-02',
        muayene: '2026-12-04',
        kasko: '2026-07-02'
    },
    {
        id: 1710000000012,
        kategori: 'Minibüs',
        marka: 'Ford Tourneo Custom 320S',
        plaka: '58 NNS 219',
        sigorta: '2026-06-05',
        muayene: '2026-06-22',
        kasko: '2026-10-11'
    },
    {
        id: 1710000000013,
        kategori: 'Kamyonet',
        marka: 'Peugeot Boxer 335 L3H2',
        plaka: '31 NNS 403',
        sigorta: '2026-08-30',
        muayene: '2026-06-15',
        kasko: '2026-08-30'
    },
    {
        id: 1710000000014,
        kategori: 'Kamyonet',
        marka: 'Mitsubishi L200 4x4 GL',
        plaka: '48 NNS 615',
        sigorta: '2026-12-01',
        muayene: '2026-04-05',
        kasko: '2026-12-01'
    },
    {
        id: 1710000000015,
        kategori: 'Kamyonet',
        marka: 'Hyundai H350 2.5 CRDi',
        plaka: '27 NNS 274',
        sigorta: '2026-06-10',
        muayene: '2026-10-28',
        kasko: '2026-06-28'
    },
    {
        id: 1710000000016,
        kategori: 'Otomobil',
        marka: 'Renault Clio 1.0 TCe',
        plaka: '06 NNS 018',
        sigorta: '2027-03-08',
        muayene: '2026-07-22',
        kasko: '2027-03-08'
    },
    {
        id: 1710000000017,
        kategori: 'Kamyon',
        marka: 'BMC Pro 827 4x2',
        plaka: '63 NNS 541',
        sigorta: '2026-05-28',
        muayene: '2026-11-15',
        kasko: '2026-05-28'
    },
    {
        id: 1710000000018,
        kategori: 'Minibüs',
        marka: 'Mercedes Vito 114 CDI',
        plaka: '33 NNS 892',
        sigorta: '2026-07-15',
        muayene: '2026-05-25',
        kasko: '2026-07-15'
    }
];

const kayitliSurum = Number(localStorage.getItem('nansanFiloSurum'));
let araclar = JSON.parse(localStorage.getItem('nansanFiloVeri'));
if (!araclar || araclar.length === 0 || kayitliSurum !== ORNEK_FILO_SURUM) {
    araclar = ORNEK_FILO_VERISI;
    localStorage.setItem('nansanFiloVeri', JSON.stringify(araclar));
    localStorage.setItem('nansanFiloSurum', String(ORNEK_FILO_SURUM));
}
let duzenlenenAracId = null;

const tabloGövdesi = document.getElementById('tabloGövdesi');
const modal = document.getElementById('aracModal');
const modalBaslik = document.getElementById('modalBaslik');
const siralamaKriteri = document.getElementById('siralamaKriteri');

function verileriKaydet() {
    localStorage.setItem('nansanFiloVeri', JSON.stringify(araclar));
}

document.getElementById('yeniEkleBtn').addEventListener('click', () => {
    formuTemizle();
    duzenlenenAracId = null;
    modalBaslik.innerText = "Yeni Araç Kaydı";
    modal.style.display = 'flex';
});

document.getElementById('kapatBtn').addEventListener('click', () => modal.style.display = 'none');

function tekilDurumHesapla(tarih, tip) {
    if (!tarih) return { sinif: 'status-expired', mesaj: `${tip} Belirtilmedi` };
    
    const bugun = new Date(); bugun.setHours(0,0,0,0);
    const hedef = new Date(tarih);
    const kalanGun = Math.ceil((hedef - bugun) / (1000 * 60 * 60 * 24));

    if (kalanGun < 0) return { sinif: 'status-expired', mesaj: `${tip} Doldu ⚠️` };
    if (kalanGun <= 30) return { sinif: 'status-red', mesaj: `${tip} Kritik` };
    if (kalanGun <= 60) return { sinif: 'status-yellow', mesaj: `${tip} Yaklaştı` };
    return { sinif: 'status-safe', mesaj: `${tip} Tamam` };
}

function tarihFormatla(tarihStr) {
    if (!tarihStr) return "-";
    const p = tarihStr.split('-');
    return `${p[2]}.${p[1]}.${p[0]}`;
}

function araclariSirala(liste) {
    const kriter = siralamaKriteri.value;
    let siraliListe = [...liste]; 
    if (kriter === 'sigorta-yakin') siraliListe.sort((a, b) => new Date(a.sigorta) - new Date(b.sigorta));
    else if (kriter === 'muayene-yakin') siraliListe.sort((a, b) => new Date(a.muayene) - new Date(b.muayene));
    else if (kriter === 'kasko-yakin') siraliListe.sort((a, b) => new Date(a.kasko) - new Date(b.kasko));
    return siraliListe;
}

function tabloyuGuncelle(filtrelenmisAraclar = araclar) {
    tabloGövdesi.innerHTML = '';
    const gosterilecekListe = araclariSirala(filtrelenmisAraclar);

    gosterilecekListe.forEach(arac => {
        const sDurum = tekilDurumHesapla(arac.sigorta, 'Sigorta');
        const mDurum = tekilDurumHesapla(arac.muayene, 'Muayene');
        const kDurum = tekilDurumHesapla(arac.kasko, 'Kasko');

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td data-label="Araç Bilgisi">
                <div class="vehicle-info">
                    <span class="vehicle-brand">${arac.marka}</span>
                    <span class="vehicle-category">${arac.kategori}</span>
                </div>
            </td>
            <td class="plate" data-label="Plaka">${arac.plaka}</td>
            <td data-label="Sigorta">${tarihFormatla(arac.sigorta)}</td>
            <td data-label="Muayene">${tarihFormatla(arac.muayene)}</td>
            <td data-label="Kasko">${tarihFormatla(arac.kasko)}</td>
            <td data-label="Durum">
                <div class="status-stack">
                    <span class="status ${sDurum.sinif}">${sDurum.mesaj}</span>
                    <span class="status ${mDurum.sinif}">${mDurum.mesaj}</span>
                    <span class="status ${kDurum.sinif}">${kDurum.mesaj}</span>
                </div>
            </td>
            <td data-label="İşlem">
                <div class="action-buttons">
                    <button class="edit-btn" onclick="aracDuzenle(${arac.id})">Düzenle</button>
                    <button class="delete-btn" onclick="aracSil(${arac.id})">Sil</button>
                </div>
            </td>
        `;
        tabloGövdesi.appendChild(tr);
    });
}

document.getElementById('kaydetBtn').addEventListener('click', () => {
    const v = (id) => document.getElementById(id).value;
    const plaka = v('plaka').toUpperCase().trim();

    if(!v('marka') || !plaka || !v('sigorta') || !v('muayene') || !v('kasko')) {
        alert("Lütfen tüm tarihleri ve bilgileri eksiksiz girin!");
        return;
    }

    if (araclar.some(a => a.plaka === plaka && a.id !== duzenlenenAracId)) {
        alert("Bu plaka zaten kayıtlı!"); return;
    }

    const veri = { 
        id: duzenlenenAracId || Date.now(), 
        kategori: v('kategori'), marka: v('marka'), plaka, 
        sigorta: v('sigorta'), muayene: v('muayene'), kasko: v('kasko') 
    };

    if (duzenlenenAracId) {
        araclar[araclar.findIndex(a => a.id === duzenlenenAracId)] = veri;
    } else {
        araclar.push(veri);
    }
    
    verileriKaydet();
    tabloyuGuncelle();
    modal.style.display = 'none';
});

window.aracSil = function(id) {
    if(confirm("Seçili aracı silmek istiyor musunuz?")) {
        araclar = araclar.filter(a => a.id !== id);
        verileriKaydet(); tabloyuGuncelle();
    }
}

window.aracDuzenle = function(id) {
    const a = araclar.find(x => x.id === id);
    if(a) {
        document.getElementById('kategori').value = a.kategori;
        document.getElementById('marka').value = a.marka;
        document.getElementById('plaka').value = a.plaka;
        document.getElementById('sigorta').value = a.sigorta;
        document.getElementById('muayene').value = a.muayene;
        document.getElementById('kasko').value = a.kasko;
        duzenlenenAracId = id;
        modalBaslik.innerText = "Araç Güncelleme";
        modal.style.display = 'flex';
    }
}

function formuTemizle() {
    ['marka','plaka','sigorta','muayene','kasko'].forEach(id => document.getElementById(id).value = '');
}

document.getElementById('aramaKutusu').addEventListener('keyup', (e) => {
    const ara = e.target.value.toLowerCase();
    tabloyuGuncelle(araclar.filter(a => a.plaka.toLowerCase().includes(ara) || a.marka.toLowerCase().includes(ara)));
});

siralamaKriteri.addEventListener('change', () => tabloyuGuncelle());

function sidebarAc() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebarOverlay').classList.add('visible');
    document.body.classList.add('menu-open');
}

function sidebarKapat() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('visible');
    document.body.classList.remove('menu-open');
}

document.getElementById('menuToggle').addEventListener('click', sidebarAc);
document.getElementById('sidebarClose').addEventListener('click', sidebarKapat);
document.getElementById('sidebarOverlay').addEventListener('click', sidebarKapat);

window.addEventListener('resize', () => {
    if (window.innerWidth > 900) sidebarKapat();
});

tabloyuGuncelle();
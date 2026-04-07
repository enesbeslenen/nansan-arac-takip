let araclar = JSON.parse(localStorage.getItem('nansanFiloVeri')) || [];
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
            <td>
                <div class="vehicle-info">
                    <span class="vehicle-brand">${arac.marka}</span>
                    <span class="vehicle-category">${arac.kategori}</span>
                </div>
            </td>
            <td class="plate">${arac.plaka}</td>
            <td>${tarihFormatla(arac.sigorta)}</td>
            <td>${tarihFormatla(arac.muayene)}</td>
            <td>${tarihFormatla(arac.kasko)}</td>
            <td>
                <div style="display: flex; flex-direction: column; gap: 4px;">
                    <span class="status ${sDurum.sinif}">${sDurum.mesaj}</span>
                    <span class="status ${mDurum.sinif}">${mDurum.mesaj}</span>
                    <span class="status ${kDurum.sinif}">${kDurum.mesaj}</span>
                </div>
            </td>
            <td>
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

tabloyuGuncelle();
// 1. String - Metinsel veri tipi

const isim = "Buse Nur";
const sehir = 'Kayseri';
const mesaj = `JavaScript öğreniyorum`;

console.log(isim);
console.log(sehir);
console.log(mesaj);

// Veri tipini kontrol etme
console.log(typeof isim);
// 2. Number - Sayısal veri tipi

const yas = 25;
const fiyat = 149.99;
const sicaklik = -5;

console.log(yas);
console.log(fiyat);
console.log(sicaklik);

// Veri tipini kontrol etme
console.log(typeof yas);
console.log(typeof fiyat);
// 3. Boolean - Mantıksal veri tipi

const aktifMi = true;
const girisYapildiMi = false;

console.log(aktifMi);
console.log(girisYapildiMi);

// Karşılaştırma sonucu Boolean değer döndürür
console.log(10 > 5);
console.log(10 < 5);

// Veri tipini kontrol etme
console.log(typeof aktifMi);
// 4. Undefined - Tanımsız veri tipi

let adres;
let telefon;

console.log(adres);
console.log(telefon);

// Veri tipini kontrol etme
console.log(typeof adres);

// Değişkene sonradan değer atama
adres = "Kayseri";

console.log(adres);
console.log(typeof adres);
// 5. Null - Boş değer

let secilenUrun = null;
const profilFotografi = null;

console.log(secilenUrun);
console.log(profilFotografi);

// Veri tipini kontrol etme
console.log(typeof secilenUrun);

// Sonradan değer atama
secilenUrun = "Bilgisayar";

console.log(secilenUrun);
console.log(typeof secilenUrun);
// 6. Symbol - Benzersiz değer

const id1 = Symbol("id");
const id2 = Symbol("id");

console.log(id1);
console.log(id2);

// İki Symbol değerini karşılaştırma
console.log(id1 === id2);

// Veri tipini kontrol etme
console.log(typeof id1);
// 7. BigInt - Büyük tam sayı

const buyukSayi = 9007199254740993n;
const digerSayi = 10n;

console.log(buyukSayi);
console.log(digerSayi);

// Matematiksel işlem
console.log(buyukSayi + digerSayi);

// Veri tipini kontrol etme
console.log(typeof buyukSayi);

// Number veri tipinin güvenli tam sayı sınırı
console.log(Number.MAX_SAFE_INTEGER);
// 8. Object - Nesne veri tipi

const kullanici = {
    ad: "Buse Nur",
    yas: 25,
    meslek: "Yazılım",
    aktif: true
};

console.log(kullanici);

// Nesnenin özelliklerine erişme
console.log(kullanici.ad);
console.log(kullanici.yas);
console.log(kullanici.meslek);

// Nesnenin özelliğini değiştirme
kullanici.yas = 26;
console.log(kullanici.yas);

// Veri tipini kontrol etme
console.log(typeof kullanici);
// 9. Array - Dizi

const urunler = ["Bilgisayar", "Telefon", "Tablet"];

console.log(urunler);

// Dizi elemanlarına erişme
console.log(urunler[0]);
console.log(urunler[1]);
console.log(urunler[2]);

// Dizinin eleman sayısını öğrenme
console.log(urunler.length);

// Diziye yeni eleman ekleme
urunler.push("Klavye");
console.log(urunler);

// Veri tipini kontrol etme
console.log(typeof urunler);

// Dizi olup olmadığını kontrol etme
console.log(Array.isArray(urunler));
// 10. Function - Fonksiyon

function selamVer() {
    return "Merhaba JavaScript";
}

// Fonksiyonu çalıştırma
console.log(selamVer());

// Parametre alan fonksiyon
function topla(a, b) {
    return a + b;
}

console.log(topla(10, 5));
console.log(topla(20, 30));

// Veri tipini kontrol etme
console.log(typeof selamVer);
console.log(typeof topla);
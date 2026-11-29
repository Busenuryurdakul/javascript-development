// 1. Dizi destructuring - Elemanları ayrı değişkenlere alır

const renkler = ["kırmızı", "yeşil", "mavi"];
const [birinci, ikinci, ucuncu] = renkler;

console.log(birinci);
console.log(ikinci);
console.log(ucuncu);

// 2. Atlanan eleman ve varsayılan değer

const puanlar = [90];
const [yazili, sozlu = 70] = puanlar;

console.log(yazili);
console.log(sozlu);

// 3. Değişkenlerin yerini değiştirme

let a = 1;
let b = 2;

[a, b] = [b, a];

console.log(a, b);

// 4. Nesne destructuring - Özellik adıyla eşleşir

const kullanici = {
    ad: "Buse",
    yas: 25,
    sehir: "Kayseri"
};

const { ad, yas } = kullanici;

console.log(ad);
console.log(yas);

// 5. Farklı isim, varsayılan değer ve iç içe nesne

const siparis = {
    id: 7,
    urun: {
        ad: "Klavye",
        fiyat: 1500
    }
};

const {
    id: siparisNo,
    urun: { ad: urunAdi, fiyat },
    kargo = "standart"
} = siparis;

console.log(siparisNo);
console.log(urunAdi);
console.log(fiyat);
console.log(kargo);

// 6. Fonksiyon parametresinde destructuring

function ozet({ ad, sehir }) {
    return `${ad} / ${sehir}`;
}

console.log(ozet(kullanici));

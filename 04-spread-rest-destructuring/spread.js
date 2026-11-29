// 1. Spread (...) - Bir diziyi elemanlarına ayırır

const sayilar = [1, 2, 3];
const kopya = [...sayilar];

kopya.push(4);

console.log("Orijinal:", sayilar);
console.log("Kopya:", kopya);

// 2. Dizileri birleştirme

const baslangic = [0];
const devam = [4, 5];
const birlesik = [...baslangic, ...sayilar, ...devam];

console.log(birlesik);

// 3. Fonksiyona argüman olarak yayma

function topla(a, b, c) {
    return a + b + c;
}

console.log(topla(...sayilar));

// 4. Metni karakterlerine ayırma

const metin = "ES6";

console.log([...metin]);

// 5. Nesneyi kopyalama ve özellik ekleme
// Kopya, orijinali değiştirmez

const kullanici = {
    ad: "Buse",
    yas: 25
};

const guncel = {
    ...kullanici,
    sehir: "Kayseri",
    yas: 26
};

console.log(kullanici);
console.log(guncel);

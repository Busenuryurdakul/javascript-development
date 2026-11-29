// Gün 1-4 kısa tekrar
// let/const, karşılaştırma, if, for...of, ok fonksiyon, destructuring, spread

const kullanicilar = [
    { ad: "Buse", yas: 25, aktif: true },
    { ad: "Ali", yas: 17, aktif: true },
    { ad: "Meryem", yas: 30, aktif: false }
];

const aktifOzet = (liste) => {
    const sonuc = [];

    for (const { ad, yas, aktif } of liste) {
        if (!aktif) {
            continue;
        }

        const durum = yas >= 18 ? "yetişkin" : "genç";
        sonuc.push({ ad, durum });
    }

    return sonuc;
};

const ozet = aktifOzet(kullanicilar);

console.log(ozet);
console.log("Kopya ve ek kayıt:", [...ozet, { ad: "Can", durum: "yetişkin" }]);

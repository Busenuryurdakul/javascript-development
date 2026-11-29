// Görev: Çift sayıları ele, kalan tek sayıları ikiyle çarp, yeni dizi döndür
// filter çiftleri ayıklar, map kalan her elemanı dönüştürür

const tekleriIkiKatla = (sayilar) => {
    return sayilar
        .filter((sayi) => sayi % 2 !== 0)
        .map((sayi) => sayi * 2);
};

const girdi = [1, 2, 3, 4, 5, 6];
const sonuc = tekleriIkiKatla(girdi);

console.log("Girdi:", girdi);
console.log("Sonuç:", sonuc);

// 1. Rest (...) - Parametrelerde gelen argümanları diziye toplar
// Spread ayırır, rest toplar. İkisi de üç noktadır; yerleri farklıdır

function topla(...sayilar) {
    let sonuc = 0;

    for (const sayi of sayilar) {
        sonuc += sayi;
    }

    return sonuc;
}

console.log(topla(1, 2));
console.log(topla(1, 2, 3, 4));

// 2. İlk parametre ayrı, kalanlar rest ile toplanır
// Rest parametresi sonda olmalıdır

function tanit(ad, ...hobiler) {
    return `${ad}: ${hobiler.join(", ")}`;
}

console.log(tanit("Buse", "kitap", "kod", "yürüyüş"));

// 3. Dizi parçalamada rest - Kalan elemanlar

const [ilk, ikinci, ...kalan] = [10, 20, 30, 40];

console.log(ilk);
console.log(ikinci);
console.log(kalan);

// 4. Nesne parçalamada rest - Kalan özellikler

const kullanici = {
    ad: "Buse",
    yas: 25,
    sehir: "Kayseri"
};

const { ad, ...diger } = kullanici;

console.log(ad);
console.log(diger);

// 1. Parametre ve argüman
// Parametre, tanımda beklenen isimdir. Argüman, çağrıda verilen değerdir

function tanit(ad, sehir) {
    return `${ad} - ${sehir}`;
}

console.log(tanit("Buse", "Kayseri"));

// 2. Varsayılan parametre - Argüman verilmezse bu değer kullanılır

function selamla(isim = "misafir") {
    return `Merhaba, ${isim}`;
}

console.log(selamla());
console.log(selamla("Ali"));

// 3. return - Fonksiyonun ürettiği değer
// return çalışınca fonksiyon hemen biter

function mutlakDeger(sayi) {
    if (sayi < 0) {
        return -sayi;
    }

    return sayi;
}

console.log(mutlakDeger(-8));
console.log(mutlakDeger(8));

// 4. return yazılmazsa sonuç undefined olur

function sadeceYaz() {
    console.log("Bu fonksiyon değer döndürmez");
}

console.log(sadeceYaz());

// 5. Birden fazla değeri nesne olarak döndürme

function bolme(a, b) {
    return {
        bolum: Math.floor(a / b),
        kalan: a % b
    };
}

const sonuc = bolme(17, 5);

console.log(sonuc.bolum);
console.log(sonuc.kalan);

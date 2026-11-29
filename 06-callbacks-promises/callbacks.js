// Callback: Bir fonksiyona argüman olarak verilen fonksiyondur
// Asenkron iş bitince dış fonksiyon bu callback'i çağırır
// Node tarzı callback'lerde ilk argüman hata, ikincisi sonuçtur

function bol(a, b, callback) {
    setTimeout(() => {
        if (b === 0) {
            callback(new Error("Sıfıra bölünemez"));
            return;
        }

        callback(null, a / b);
    }, 50);
}

bol(10, 2, (hata, sonuc) => {
    if (hata) {
        console.log(hata.message);
        return;
    }

    console.log("10 / 2 =", sonuc);
});

bol(10, 0, (hata, sonuc) => {
    if (hata) {
        console.log(hata.message);
        return;
    }

    console.log(sonuc);
});

// new Promise bir executor fonksiyon alır
// resolve, durumu fulfilled yapar
// reject, durumu rejected yapar

function veriGetir(basarili) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (basarili) {
                resolve({ ad: "Buse", sehir: "Kayseri" });
                return;
            }

            reject(new Error("Veri alınamadı"));
        }, 50);
    });
}

veriGetir(true).then((kullanici) => {
    console.log(kullanici);
});

veriGetir(false).catch((hata) => {
    console.log(hata.message);
});

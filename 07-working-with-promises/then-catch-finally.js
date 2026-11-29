// then: başarılı sonucu alır ve zincir kurulabilir
// catch: reject edilen hatayı yakalar
// finally: sonuç başarılı da olsa hatalı da olsa bir kez çalışır

function bekle(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

function sayiGetir() {
    return bekle(40).then(() => 21);
}

console.log("Yükleniyor");

sayiGetir()
    .then((sayi) => {
        console.log("Gelen sayı:", sayi);
        return sayi * 2;
    })
    .then((ikiKati) => {
        console.log("İki katı:", ikiKati);
    })
    .catch((hata) => {
        console.log("Hata:", hata.message);
    })
    .finally(() => {
        console.log("Yükleme bitti");
    });

function sifiraBol() {
    return Promise.reject(new Error("Sıfıra bölünemez"));
}

sifiraBol()
    .then((sonuc) => {
        console.log(sonuc);
    })
    .catch((hata) => {
        console.log("Yakalanan hata:", hata.message);
    })
    .finally(() => {
        console.log("Hatalı işlem de temizlendi");
    });

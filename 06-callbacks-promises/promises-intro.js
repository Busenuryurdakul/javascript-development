// Promise, ileride tamamlanacak veya başarısız olacak bir işlemin yer tutucusudur
// Üç durumu vardır: pending (bekliyor), fulfilled (başardı), rejected (başarısız)
// Gün 7'de then, catch ve finally ayrıntılı işlenir

const basariliIs = new Promise((resolve) => {
    console.log("Başarılı iş pending");

    setTimeout(() => {
        resolve("Veri geldi");
    }, 50);
});

basariliIs.then((sonuc) => {
    console.log("fulfilled:", sonuc);
});

const basarisizIs = new Promise((resolve, reject) => {
    console.log("Başarısız iş pending");

    setTimeout(() => {
        reject(new Error("Sunucu yanıt vermedi"));
    }, 50);
});

basarisizIs.catch((hata) => {
    console.log("rejected:", hata.message);
});

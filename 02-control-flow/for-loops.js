// 1. Klasik for - Belirli sayıda tekrar

for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// 2. Dizi üzerinde indeks ile gezinme

const sehirler = ["Kayseri", "Ankara", "İstanbul"];

for (let i = 0; i < sehirler.length; i++) {
    console.log(i, sehirler[i]);
}

// 3. for...of - Dizinin her elemanı (ES6)

for (const sehir of sehirler) {
    console.log(sehir);
}

// 4. Koşulla döngüyü kesme ve atlama

const sayilar = [2, 5, 8, 11, 14];

for (const sayi of sayilar) {
    if (sayi % 2 === 0) {
        continue;
    }

    if (sayi > 10) {
        break;
    }

    console.log("Tek sayı:", sayi);
}

// 5. İç içe for - Basit çarpım tablosu (1-3)

for (let carpan = 1; carpan <= 3; carpan++) {
    for (let carpilan = 1; carpilan <= 3; carpilan++) {
        console.log(`${carpan} x ${carpilan} = ${carpan * carpilan}`);
    }
}

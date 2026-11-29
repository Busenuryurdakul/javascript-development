// 1. while - Koşul doğru kaldığı sürece tekrar eder
// Koşul döngünün başında kontrol edilir

let sayac = 1;

while (sayac <= 3) {
    console.log("while:", sayac);
    sayac++;
}

// 2. Koşul baştan yanlışsa gövde hiç çalışmaz

let bakiye = 0;

while (bakiye > 0) {
    console.log("Ödeme yapıldı");
    bakiye--;
}

console.log("while döngüsü çalışmadı, bakiye:", bakiye);

// 3. do-while - Gövde en az bir kez çalışır
// Koşul döngünün sonunda kontrol edilir

let deneme = 1;

do {
    console.log("Deneme:", deneme);
    deneme++;
} while (deneme <= 3);

// 4. do-while, koşul baştan yanlış olsa bile bir kez çalışır

let kalanHak = 0;

do {
    console.log("Son kontrol, kalan hak:", kalanHak);
} while (kalanHak > 0);

// 5. Koşul sağlanana kadar tekrar

let giris = 0;
let sifreDogru = false;

while (!sifreDogru) {
    giris++;
    console.log("Giriş denemesi:", giris);

    if (giris === 2) {
        sifreDogru = true;
    }
}

console.log("Giriş başarılı");

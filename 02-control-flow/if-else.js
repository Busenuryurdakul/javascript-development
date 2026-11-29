// 1. if - Koşul doğruysa blok çalışır

const sicaklik = 28;

if (sicaklik > 25) {
    console.log("Hava sıcak");
}

// 2. if / else - Koşul yanlışsa ikinci blok çalışır

const yas = 17;

if (yas >= 18) {
    console.log("Oy kullanabilir");
} else {
    console.log("Oy kullanamaz");
}

// 3. if / else if / else - Birden fazla koşul

const not = 85;
let harf;

if (not >= 90) {
    harf = "A";
} else if (not >= 80) {
    harf = "B";
} else if (not >= 70) {
    harf = "C";
} else if (not >= 60) {
    harf = "D";
} else {
    harf = "F";
}

console.log(harf);

// 4. İç içe if - Bir koşulun içinde başka bir koşul

const uye = true;
const bakiye = 120;

if (uye) {
    if (bakiye >= 100) {
        console.log("İndirim uygulandı");
    } else {
        console.log("Bakiye yetersiz");
    }
} else {
    console.log("Üyelik gerekli");
}

// 5. Mantıksal operatörlerle birleşik koşul

const saat = 14;
const haftaSonu = false;

if (saat >= 9 && saat < 18 && !haftaSonu) {
    console.log("Mesai saatleri içinde");
} else {
    console.log("Mesai dışında");
}

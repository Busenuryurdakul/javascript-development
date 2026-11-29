// 1. Senkron kod - Bir satır bitmeden sonraki satır başlamaz

console.log("Senkron başlangıç");

for (let i = 1; i <= 3; i++) {
    console.log("Adım", i);
}

console.log("Senkron bitti");

// 2. Asenkron kod - Uzun iş arka planda bekler, alttaki satır donmaz
// setTimeout, işi süre dolunca çalıştırmak üzere sıraya alır

console.log("Async başlangıç");

setTimeout(() => {
    console.log("Arka plan işi bitti");
}, 50);

console.log("Async devam etti, beklemedi");

// 1. Function declaration - İsimli, yeniden kullanılabilir blok
// Tanım, dosyada daha aşağıda olsa bile çağrılabilir (hoisting)

console.log(selamVer("Buse"));

function selamVer(isim) {
    return `Merhaba, ${isim}`;
}

// 2. Aynı fonksiyon farklı argümanlarla tekrar çağrılır

console.log(selamVer("Ali"));
console.log(selamVer("Meryem"));

// 3. Birden fazla işi tek yerde toplama

function dikdortgenAlani(en, boy) {
    return en * boy;
}

console.log(dikdortgenAlani(4, 5));
console.log(dikdortgenAlani(10, 3));

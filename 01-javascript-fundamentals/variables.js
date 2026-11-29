// var ile değişken tanımlama
var isim = "Buse";
console.log(isim);

// Değişkenin değerini değiştirme
isim = "Buse Nur";
console.log(isim);

// Aynı değişkeni yeniden tanımlama
var isim = "JavaScript";
console.log(isim);
// let ile değişken tanımlama
let yas = 25;
console.log(yas);

// Değişkenin değerini değiştirme
yas = 26;
console.log(yas);

// Aynı kapsamda yeniden tanımlama yapılamaz
// let yas = 30; // SyntaxError
// const ile değişken tanımlama
const pi = 3.14159;
console.log(pi);

// Değişkene yeniden değer atanamaz
// pi = 3.15; // TypeError

// Aynı kapsamda yeniden tanımlanamaz
// const pi = 3.15; // SyntaxError

// Kapsam farkı
// var fonksiyon kapsamındadır, süslü parantez onu durdurmaz
// let ve const blok kapsamındadır, süslü parantezin dışında görünmez

if (true) {
    var sehirVar = "Kayseri";
    let sehirLet = "Ankara";
    const sehirConst = "İstanbul";

    console.log(sehirLet);
    console.log(sehirConst);
}

console.log(sehirVar);
// console.log(sehirLet); // ReferenceError
// console.log(sehirConst); // ReferenceError

for (var i = 0; i < 3; i++) {
    console.log("var döngü:", i);
}

console.log("Döngü bitti, i hâlâ duruyor:", i);

for (let j = 0; j < 3; j++) {
    console.log("let döngü:", j);
}

// console.log(j); // ReferenceError

function kursBilgisi() {
    var kurs = "JavaScript";
    let gun = 1;

    console.log(kurs, gun);
}

kursBilgisi();
// console.log(kurs); // ReferenceError
// console.log(gun); // ReferenceError

// Günlük kullanım: önce const, değer değişecekse let. var kullanma.
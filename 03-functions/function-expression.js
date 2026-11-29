// 1. Function expression - Fonksiyon bir değişkene atanır
// const ile tanımlandığı için, satırdan önce çağrılamaz

const carp = function (a, b) {
    return a * b;
};

console.log(carp(4, 5));
console.log(carp(2, 8));

// 2. İsimli function expression
// İç isim, fonksiyonun kendi içinden kendini çağırması için kullanılır

const faktoriyel = function hesapla(n) {
    if (n <= 1) {
        return 1;
    }

    return n * hesapla(n - 1);
};

console.log(faktoriyel(5));

// 3. Fonksiyon da bir değerdir, başka bir değişkene kopyalanabilir

const carpKopya = carp;

console.log(carpKopya(3, 3));
console.log(typeof carp);

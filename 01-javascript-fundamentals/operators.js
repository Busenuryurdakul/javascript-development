// 1. Arithmetic Operators - Aritmetik Operatörler

const a = 10;
const b = 3;

// Toplama
console.log(a + b);

// Çıkarma
console.log(a - b);

// Çarpma
console.log(a * b);

// Bölme
console.log(a / b);

// Mod alma (Bölümden kalan)
console.log(a % b);

// Üs alma
console.log(a ** b);

// Bir artırma
let sayac = 5;
sayac++;
console.log(sayac);

// Bir azaltma
sayac--;
console.log(sayac);
// 2. Assignment Operators - Atama Operatörleri

let sayi = 10;
console.log(sayi);

// Toplayarak atama
sayi += 5;
console.log(sayi);

// Çıkararak atama
sayi -= 3;
console.log(sayi);

// Çarparak atama
sayi *= 2;
console.log(sayi);

// Bölerek atama
sayi /= 4;
console.log(sayi);

// Kalanı atama
sayi %= 4;
console.log(sayi);

// Üs alarak atama
sayi **= 3;
console.log(sayi);
// 3. Comparison Operators - Karşılaştırma Operatörleri

const x = 10;
const y = 5;
const z = "10";

// Eşitlik
console.log(x == z);

// Katı eşitlik
console.log(x === z);

// Eşit değil
console.log(x != z);

// Katı eşitsizlik
console.log(x !== z);

// Büyüktür
console.log(x > y);

// Küçüktür
console.log(x < y);

// Büyük veya eşittir
console.log(x >= y);

// Küçük veya eşittir
console.log(x <= y);
// 4. Logical Operators - Mantıksal Operatörler

const kullaniciYasi = 25;
const hesapAktif = true;

// AND - Ve
console.log(kullaniciYasi >= 18 && hesapAktif);
console.log(kullaniciYasi < 18 && hesapAktif);

// OR - Veya
console.log(kullaniciYasi >= 18 || hesapAktif);
console.log(kullaniciYasi < 18 || hesapAktif);

// NOT - Değil
console.log(!hesapAktif);
console.log(!false);
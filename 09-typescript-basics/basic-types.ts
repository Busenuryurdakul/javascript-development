// TypeScript, JavaScript'e derleme sırasında kontrol edilen tipler ekler
// Bu dosya .ts uzantılıdır. Önce derlenir, sonra JavaScript olarak çalışır:
// npm install
// npx tsc
// node dist/09-typescript-basics/basic-types.js

const yas: number = 25;
const fiyat: number = 149.99;

const ad: string = "Buse Nur";
const sehir: string = "Kayseri";

const aktif: boolean = true;
const girisYapildi: boolean = false;

console.log(yas, fiyat);
console.log(ad, sehir);
console.log(aktif, girisYapildi);

// Yanlış tip ataması derlemede hata verir. Bu satır bu yüzden kapalı:
// const not: number = "A";

// Dosyayı modül yapar; isimler diğer ders dosyalarıyla karışmaz.
export {};

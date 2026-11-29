// Dizi tipi: elemanların tipi yazılır
// number[] ile Array<string> aynı işi görür, yazımları farklıdır

const puanlar: number[] = [90, 85, 70];
const sehirler: Array<string> = ["Kayseri", "Ankara"];

console.log(puanlar[0]);
console.log(sehirler.length);

// Nesne tipi: her özelliğin adı ve tipi yazılır

const kullanici: { ad: string; yas: number; aktif: boolean } = {
    ad: "Buse",
    yas: 25,
    aktif: true
};

console.log(kullanici.ad);
console.log(kullanici.yas);
console.log(kullanici.aktif);

// Dosyayı modül yapar; isimler diğer ders dosyalarıyla karışmaz.
export {};

// some: en az bir eleman koşulu sağlıyorsa true
// every: bütün elemanlar koşulu sağlıyorsa true

const puanlar = [70, 85, 40, 90];

const kalanVar = puanlar.some((puan) => puan < 50);
const hepsiGecti = puanlar.every((puan) => puan >= 50);

console.log(kalanVar);
console.log(hepsiGecti);

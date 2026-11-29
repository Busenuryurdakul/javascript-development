// Zincir: önce tekleri seç, sonra ikiye katla, en sonda topla
// [1, 2, 3, 4, 5, 6] -> [1, 3, 5] -> [2, 6, 10] -> 18

const sayilar = [1, 2, 3, 4, 5, 6];

const sonuc = sayilar
    .filter((sayi) => sayi % 2 !== 0)
    .map((sayi) => sayi * 2)
    .reduce((birikim, sayi) => birikim + sayi, 0);

console.log(sonuc);
console.log(sayilar);
